import { NextResponse } from "next/server";
import type { ContactApiResponse, ContactFormValues } from "@/types/contact";
import { sendContactEmail } from "@/lib/email";

// Simple in-memory rate limit per IP (5 requests per 10 minutes)
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const ipRequests = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

function validatePayload(body: Partial<ContactFormValues>): {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormValues, string>>;
} {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};

  const fullName = String(body.fullName || "").trim();
  const email = String(body.email || "").trim();
  const mobile = String(body.mobile || "").trim();
  const subject = String(body.subject || "").trim();
  const message = String(body.message || "").trim();

  if (fullName.length < 2 || fullName.length > 100) {
    errors.fullName = "Please provide a valid full name.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Please provide a valid email address.";
  }

  if (!/^[+]?[\d\s\-()]{10,16}$/.test(mobile)) {
    errors.mobile = "Please provide a valid mobile number.";
  }

  if (subject.length < 3 || subject.length > 150) {
    errors.subject = "Please provide a valid subject.";
  }

  if (message.length < 15 || message.length > 2500) {
    errors.message = "Message must be between 15 and 2500 characters.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export async function POST(request: Request) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for") || "unknown";
    const clientIp = forwardedFor.split(",")[0].trim();

    if (isRateLimited(clientIp)) {
      return NextResponse.json<ContactApiResponse>(
        {
          success: false,
          message:
            "Too many enquiries submitted recently. Please wait a few minutes before trying again.",
        },
        { status: 429 }
      );
    }

    const body = (await request.json()) as Partial<ContactFormValues>;

    // Honeypot spam trap: silently acknowledge without sending email
    if (body.website && String(body.website).trim().length > 0) {
      return NextResponse.json<ContactApiResponse>(
        {
          success: true,
          message: "Thank you. Your enquiry has been received.",
        },
        { status: 200 }
      );
    }

    const { valid, errors } = validatePayload(body);

    if (!valid) {
      return NextResponse.json<ContactApiResponse>(
        {
          success: false,
          message: "Please review the highlighted fields and try again.",
          errors,
        },
        { status: 400 }
      );
    }

    const cleanPayload: ContactFormValues = {
      fullName: String(body.fullName).trim(),
      email: String(body.email).trim(),
      mobile: String(body.mobile).trim(),
      subject: String(body.subject).trim(),
      message: String(body.message).trim(),
    };

    const result = await sendContactEmail(cleanPayload);

    if (result.mode === "configured-pending") {
      return NextResponse.json<ContactApiResponse>(
        {
          success: true,
          message:
            "Your enquiry was validated and recorded. Note: SMTP mail delivery will activate automatically once SMTP environment variables are configured on the server.",
        },
        { status: 200 }
      );
    }

    return NextResponse.json<ContactApiResponse>(
      {
        success: true,
        message:
          "Thank you for contacting Raza ul Uloom Islamia Higher Secondary School. Our office will get back to you shortly.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[Contact API] Delivery failure:", error);
    return NextResponse.json<ContactApiResponse>(
      {
        success: false,
        message:
          "We could not process your enquiry at this moment. Please try again later or reach the school office directly.",
      },
      { status: 500 }
    );
  }
}

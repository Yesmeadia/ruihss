import nodemailer from "nodemailer";
import type { ContactFormValues } from "@/types/contact";

export interface MailDeliveryResult {
  delivered: boolean;
  mode: "smtp" | "configured-pending";
  messageId?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function sendContactEmail(
  payload: ContactFormValues
): Promise<MailDeliveryResult> {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASSWORD;
  const recipient = process.env.CONTACT_EMAIL;

  // If SMTP credentials are not configured yet in this environment, return a safe diagnostic result
  if (!host || !user || !pass || !recipient) {
    return {
      delivered: false,
      mode: "configured-pending",
    };
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: process.env.SMTP_SECURE === "true" || port === 465,
    auth: {
      user,
      pass,
    },
  });

  const safeName = escapeHtml(payload.fullName);
  const safeEmail = escapeHtml(payload.email);
  const safeMobile = escapeHtml(payload.mobile);
  const safeSubject = escapeHtml(payload.subject);
  const safeMessage = escapeHtml(payload.message).replace(/\n/g, "<br />");

  const info = await transporter.sendMail({
    from: `"Raza ul Uloom Website" <${user}>`,
    to: recipient,
    replyTo: payload.email,
    subject: `[School Website Enquiry] ${payload.subject}`,
    text: [
      `New enquiry from Raza ul Uloom Islamia Higher Secondary School website`,
      `------------------------------------------------------------`,
      `Full Name: ${payload.fullName}`,
      `Email: ${payload.email}`,
      `Mobile: ${payload.mobile}`,
      `Subject: ${payload.subject}`,
      ``,
      `Message:`,
      payload.message,
    ].join("\n"),
    html: `
      <div style="font-family: Georgia, serif; background-color: #F7F4EC; padding: 32px; color: #252925;">
        <div style="max-width: 600px; margin: 0 auto; background: #FFFFFF; border: 1px solid #E6E1D6; padding: 32px;">
          <p style="font-family: Arial, sans-serif; font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #D6B46C; margin: 0 0 8px;">
            Official Website Enquiry
          </p>
          <h2 style="margin: 0 0 24px; color: #2C3066; font-weight: 400;">
            Raza ul Uloom Islamia Higher Secondary School – Poonch
          </h2>
          <table style="width: 100%; border-collapse: collapse; font-family: Arial, sans-serif; font-size: 14px;">
            <tr><td style="padding: 8px 0; color: #777A73; width: 130px;">Full Name</td><td style="padding: 8px 0; color: #252925;"><strong>${safeName}</strong></td></tr>
            <tr><td style="padding: 8px 0; color: #777A73;">Email</td><td style="padding: 8px 0; color: #252925;">${safeEmail}</td></tr>
            <tr><td style="padding: 8px 0; color: #777A73;">Mobile</td><td style="padding: 8px 0; color: #252925;">${safeMobile}</td></tr>
            <tr><td style="padding: 8px 0; color: #777A73;">Subject</td><td style="padding: 8px 0; color: #252925;">${safeSubject}</td></tr>
          </table>
          <div style="margin-top: 24px; padding-top: 20px; border-top: 1px solid #E6E1D6; font-family: Arial, sans-serif; font-size: 14px; line-height: 1.7;">
            <p style="margin: 0 0 8px; color: #777A73; text-transform: uppercase; font-size: 11px; letter-spacing: 1px;">Message</p>
            <p style="margin: 0; color: #252925;">${safeMessage}</p>
          </div>
        </div>
      </div>
    `,
  });

  return {
    delivered: true,
    mode: "smtp",
    messageId: info.messageId,
  };
}

"use client";

import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { ScrollReveal } from "@/components/common/ScrollReveal/ScrollReveal";
import apiClient from "@/lib/axios";
import type { ContactApiResponse, ContactFormValues } from "@/types/contact";
import "./ContactForm.scss";

const subjectOptions = [
  "Admission Enquiry",
  "Higher Secondary Streams",
  "Campus Visit Request",
  "Academic & Examination Query",
  "General Office Enquiry",
];

const contactSchema = Yup.object({
  fullName: Yup.string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name is too long.")
    .required("Full name is required."),
  email: Yup.string()
    .trim()
    .email("Please enter a valid email address.")
    .required("Email address is required."),
  mobile: Yup.string()
    .trim()
    .matches(
      /^[+]?[\d\s\-()]{10,16}$/,
      "Please enter a valid mobile number (10–15 digits)."
    )
    .required("Mobile number is required."),
  subject: Yup.string()
    .trim()
    .min(3, "Please specify a subject.")
    .max(150, "Subject is too long.")
    .required("Subject is required."),
  message: Yup.string()
    .trim()
    .min(15, "Please share a brief message (at least 15 characters).")
    .max(2500, "Message must be under 2500 characters.")
    .required("Message is required."),
  website: Yup.string().max(0),
});

const initialValues: ContactFormValues = {
  fullName: "",
  email: "",
  mobile: "",
  subject: "Admission Enquiry",
  message: "",
  website: "",
};

export function ContactForm() {
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  return (
    <ScrollReveal id="contact-form" className="contact-form-card">
      <div className="contact-form-card__header">
        <span className="contact-form-card__eyebrow">Direct Enquiry</span>
        <h2 className="contact-form-card__title">Send a Message to the Office</h2>
        <p className="contact-form-card__subtitle">
          Complete the form below and our office will respond with the relevant
          details.
        </p>
      </div>

      {status && (
        <div
          className={`contact-form-card__alert contact-form-card__alert--${status.type}`}
          role={status.type === "error" ? "alert" : "status"}
        >
          {status.type === "success" ? (
            <CheckCircle2 size={20} aria-hidden="true" />
          ) : (
            <AlertCircle size={20} aria-hidden="true" />
          )}
          <p>{status.message}</p>
        </div>
      )}

      <Formik
        initialValues={initialValues}
        validationSchema={contactSchema}
        onSubmit={async (values, { setSubmitting, resetForm }) => {
          setStatus(null);
          try {
            const response = await apiClient.post<ContactApiResponse>(
              "/api/contact",
              values
            );
            setStatus({
              type: "success",
              message:
                response.data.message ||
                "Thank you. Your enquiry has been received by the school office.",
            });
            resetForm();
          } catch (err) {
            if (axios.isAxiosError<ContactApiResponse>(err)) {
              setStatus({
                type: "error",
                message:
                  err.response?.data?.message ||
                  "Unable to send your message right now. Please try again shortly.",
              });
            } else {
              setStatus({
                type: "error",
                message:
                  "An unexpected error occurred. Please try again shortly.",
              });
            }
          } finally {
            setSubmitting(false);
          }
        }}
      >
        {({ isSubmitting, errors, touched }) => (
          <Form className="contact-form" noValidate>
            {/* Honeypot field — hidden from human visitors */}
            <div className="contact-form__honeypot" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <Field
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div className="contact-form__row">
              <div className="contact-form__field">
                <label htmlFor="fullName">
                  Full Name <span aria-hidden="true">*</span>
                </label>
                <Field
                  id="fullName"
                  name="fullName"
                  type="text"
                  placeholder="Enter your full name"
                  aria-invalid={Boolean(touched.fullName && errors.fullName)}
                  className={
                    touched.fullName && errors.fullName ? "has-error" : ""
                  }
                />
                <ErrorMessage
                  name="fullName"
                  component="span"
                  className="contact-form__error"
                />
              </div>

              <div className="contact-form__field">
                <label htmlFor="mobile">
                  Mobile Number <span aria-hidden="true">*</span>
                </label>
                <Field
                  id="mobile"
                  name="mobile"
                  type="tel"
                  placeholder="+91 XXXXX XXXXX"
                  aria-invalid={Boolean(touched.mobile && errors.mobile)}
                  className={touched.mobile && errors.mobile ? "has-error" : ""}
                />
                <ErrorMessage
                  name="mobile"
                  component="span"
                  className="contact-form__error"
                />
              </div>
            </div>

            <div className="contact-form__row">
              <div className="contact-form__field">
                <label htmlFor="email">
                  Email Address <span aria-hidden="true">*</span>
                </label>
                <Field
                  id="email"
                  name="email"
                  type="email"
                  placeholder="name@example.com"
                  aria-invalid={Boolean(touched.email && errors.email)}
                  className={touched.email && errors.email ? "has-error" : ""}
                />
                <ErrorMessage
                  name="email"
                  component="span"
                  className="contact-form__error"
                />
              </div>

              <div className="contact-form__field">
                <label htmlFor="subject">
                  Subject <span aria-hidden="true">*</span>
                </label>
                <Field
                  as="select"
                  id="subject"
                  name="subject"
                  aria-invalid={Boolean(touched.subject && errors.subject)}
                  className={
                    touched.subject && errors.subject ? "has-error" : ""
                  }
                >
                  {subjectOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </Field>
                <ErrorMessage
                  name="subject"
                  component="span"
                  className="contact-form__error"
                />
              </div>
            </div>

            <div className="contact-form__field">
              <label htmlFor="message">
                Message <span aria-hidden="true">*</span>
              </label>
              <Field
                as="textarea"
                id="message"
                name="message"
                rows={5}
                placeholder="Share details of your enquiry, preferred academic wing or questions for the school office..."
                aria-invalid={Boolean(touched.message && errors.message)}
                className={touched.message && errors.message ? "has-error" : ""}
              />
              <ErrorMessage
                name="message"
                component="span"
                className="contact-form__error"
              />
            </div>

            <div className="contact-form__submit-row">
              <button
                type="submit"
                className="contact-form__submit"
                disabled={isSubmitting}
              >
                <span>{isSubmitting ? "Sending Enquiry..." : "Submit Enquiry"}</span>
              </button>
              <p className="contact-form__privacy">
                Your details are used solely to respond to your institutional
                enquiry.
              </p>
            </div>
          </Form>
        )}
      </Formik>
    </ScrollReveal>
  );
}

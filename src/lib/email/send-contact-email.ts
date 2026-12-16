import nodemailer from "nodemailer";
import { Resend } from "resend";
import { SITE_CONFIG } from "@/data/site";

export interface ContactEmailInput {
  inquiryType: "contact" | "getstart" | "consult" | "careers";
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  roleInterest?: string;
  portfolioUrl?: string;
  message: string;
}

export class MailConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "MailConfigError";
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildSubjectsAndText(input: ContactEmailInput) {
  const fullName = [input.firstName, input.lastName].filter(Boolean).join(" ") || "Website Visitor";
  const labelMap: Record<ContactEmailInput["inquiryType"], string> = {
    contact: "Contact Form Submission",
    getstart: "Get Started Project Inquiry",
    consult: "Quick Consultation Request",
    careers: "Careers / Resume Submission",
  };

  const subject = `[PJN Technologies] ${labelMap[input.inquiryType]} — ${fullName}`;

  const lines = [
    `Type: ${labelMap[input.inquiryType]}`,
    `Name: ${fullName}`,
    `Email: ${input.email}`,
    input.phone ? `Phone: ${input.phone}` : null,
    input.roleInterest ? `Area of Interest: ${input.roleInterest}` : null,
    input.portfolioUrl ? `Profile / Resume Link: ${input.portfolioUrl}` : null,
    input.message ? `\nMessage:\n${input.message}` : null,
  ].filter(Boolean);

  const text = lines.join("\n");

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #0f172a; max-width: 600px;">
      <h2 style="margin-bottom: 12px;">${escapeHtml(labelMap[input.inquiryType])}</h2>
      <table style="border-collapse: collapse; width: 100%; font-size: 14px;">
        <tr><td style="padding: 6px 0; color: #475569; width: 140px;"><strong>Name</strong></td><td>${escapeHtml(fullName)}</td></tr>
        <tr><td style="padding: 6px 0; color: #475569;"><strong>Email</strong></td><td>${escapeHtml(input.email)}</td></tr>
        ${input.phone ? `<tr><td style="padding: 6px 0; color: #475569;"><strong>Phone</strong></td><td>${escapeHtml(input.phone)}</td></tr>` : ""}
        ${input.roleInterest ? `<tr><td style="padding: 6px 0; color: #475569;"><strong>Interest</strong></td><td>${escapeHtml(input.roleInterest)}</td></tr>` : ""}
        ${input.portfolioUrl ? `<tr><td style="padding: 6px 0; color: #475569;"><strong>Link</strong></td><td>${escapeHtml(input.portfolioUrl)}</td></tr>` : ""}
      </table>
      ${
        input.message
          ? `<div style="margin-top: 16px; padding: 12px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; white-space: pre-wrap; font-size: 14px;">${escapeHtml(input.message)}</div>`
          : ""
      }
    </div>
  `;

  const autoReplySubject = "Thank you for contacting PJN Technologies";
  const autoReplyText = [
    `Hi ${input.firstName || "there"},`,
    "",
    "Thank you for reaching out to PJN Technologies.",
    "We have received your submission and a member of our team will respond within 24 hours during business hours.",
    "",
    "Best regards,",
    SITE_CONFIG.name,
    `Email: ${SITE_CONFIG.email}`,
    "Website: https://pjntech.com",
  ].join("\n");

  return { subject, text, html, autoReplySubject, autoReplyText };
}

export async function sendContactEmail(input: ContactEmailInput): Promise<void> {
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || `PJN Technologies <${SITE_CONFIG.email}>`;
  const toEmail = process.env.CONTACT_TO_EMAIL || SITE_CONFIG.email;
  const { subject, text, html, autoReplySubject, autoReplyText } =
    buildSubjectsAndText(input);

  const resendApiKey = process.env.RESEND_API_KEY;
  if (resendApiKey) {
    const resend = new Resend(resendApiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: input.email,
      subject,
      text,
      html,
    });

    if (error) {
      throw new Error(`Resend delivery error: ${error.message}`);
    }

    // Best-effort confirmation auto-reply (do not fail main notification if auto-reply is rejected)
    try {
      await resend.emails.send({
        from: fromEmail,
        to: [input.email],
        subject: autoReplySubject,
        text: autoReplyText,
      });
    } catch (replyErr) {
      console.warn("Confirmation auto-reply failed:", replyErr);
    }
    return;
  }

  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
  const smtpPort = Number(process.env.SMTP_PORT || "465");
  const smtpSecure = process.env.SMTP_SECURE !== "false";

  if (smtpUser && smtpPass) {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: fromEmail,
      to: toEmail,
      replyTo: input.email,
      subject,
      text,
      html,
    });

    try {
      await transporter.sendMail({
        from: fromEmail,
        to: input.email,
        subject: autoReplySubject,
        text: autoReplyText,
      });
    } catch (replyErr) {
      console.warn("Confirmation auto-reply failed:", replyErr);
    }
    return;
  }

  throw new MailConfigError(
    "Email delivery is not configured on the server yet. Please email contact@pjntech.com directly."
  );
}

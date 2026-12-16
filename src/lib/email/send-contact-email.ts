import { after } from "next/server";
import nodemailer, { type Transporter } from "nodemailer";
import { SITE_CONFIG } from "@/data/site";
import {
  normalizeSafeHttpUrl,
  type InquiryType,
  type LeadRecord,
} from "@/lib/validation/contact";

let cachedTransporterKey = "";
let cachedTransporter: Transporter | null = null;

function getPooledTransporter(config: {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
}): Transporter {
  const key = `${config.host}:${config.port}:${config.secure}:${config.user}:${config.pass}`;
  if (cachedTransporter && cachedTransporterKey === key) {
    return cachedTransporter;
  }

  cachedTransporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    pool: true,
    maxConnections: 3,
    maxMessages: 100,
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 10000,
    auth: {
      user: config.user,
      pass: config.pass,
    },
  });
  cachedTransporterKey = key;
  return cachedTransporter;
}

function runAfterResponse(task: () => Promise<void>) {
  try {
    after(task);
  } catch {
    void task();
  }
}

export type ContactEmailInput = Omit<LeadRecord, "timestamp"> & {
  timestamp?: string;
};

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

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export function resolveRecipientEmail(
  inquiryType: InquiryType,
  fallbackSmtpUser?: string
): string {
  const defaultRecipient =
    process.env.CONTACT_TO_EMAIL?.trim() ||
    fallbackSmtpUser?.trim() ||
    SITE_CONFIG.email;

  if (inquiryType === "careers") {
    return process.env.CAREERS_TO_EMAIL?.trim() || defaultRecipient;
  }

  return defaultRecipient;
}

function buildEmailContent(input: ContactEmailInput) {
  const fullName =
    stripHeaderBreaks([input.firstName, input.lastName].filter(Boolean).join(" ")) ||
    "Website Visitor";
  const timestamp = input.timestamp || new Date().toISOString();
  const safePortfolioUrl = input.portfolioUrl
    ? normalizeSafeHttpUrl(input.portfolioUrl)
    : "";

  const labelMap: Record<InquiryType, string> = {
    contact: "Contact Form Enquiry",
    getstart: "Get Started Project Request",
    consult: "Homepage Consultation Request",
    careers: "Careers & Resume Application",
  };

  const safePosition = input.position ? stripHeaderBreaks(input.position) : "";
  const label = labelMap[input.inquiryType];
  const subject =
    input.inquiryType === "careers" && safePosition
      ? `[PJN Technologies] Careers Application (${safePosition}) — ${fullName}`
      : `[PJN Technologies] ${label} — ${fullName}`;

  const lines = [
    `Timestamp: ${timestamp}`,
    `Inquiry Type: ${label} (${input.inquiryType})`,
    safePosition ? `Position Applying For: ${safePosition}` : null,
    `Name: ${fullName}`,
    `Email: ${input.email}`,
    input.phone ? `Phone: ${input.phone}` : null,
    input.roleInterest ? `Role Interest: ${input.roleInterest}` : null,
    safePortfolioUrl ? `Portfolio / Resume URL: ${safePortfolioUrl}` : null,
    input.message ? `\nMessage:\n${input.message}` : null,
  ].filter(Boolean);

  const text = lines.join("\n");

  const rows: Array<{ label: string; htmlValue: string }> = [
    { label: "Submitted", htmlValue: escapeHtml(timestamp) },
    { label: "Inquiry Type", htmlValue: escapeHtml(label) },
    { label: "Name", htmlValue: escapeHtml(fullName) },
    {
      label: "Email",
      htmlValue: `<a href="mailto:${escapeHtml(input.email)}" style="color:#2563eb;text-decoration:none;">${escapeHtml(input.email)}</a>`,
    },
  ];

  if (safePosition) {
    rows.push({
      label: "Position Applied For",
      htmlValue: escapeHtml(safePosition),
    });
  }
  if (input.phone) {
    rows.push({ label: "Phone", htmlValue: escapeHtml(input.phone) });
  }
  if (input.roleInterest) {
    rows.push({
      label: "Role Interest",
      htmlValue: escapeHtml(input.roleInterest),
    });
  }
  if (safePortfolioUrl) {
    rows.push({
      label: "Portfolio / Resume",
      htmlValue: `<a href="${escapeHtml(safePortfolioUrl)}" target="_blank" rel="noopener noreferrer" style="color:#2563eb;text-decoration:underline;">${escapeHtml(safePortfolioUrl)}</a>`,
    });
  }

  const tableRowsHtml = rows
    .map(
      (row) => `
      <tr>
        <td style="padding:8px 12px 8px 0;color:#475569;font-weight:600;width:150px;vertical-align:top;border-bottom:1px solid #e2e8f0;">${row.label}</td>
        <td style="padding:8px 0;color:#0f172a;border-bottom:1px solid #e2e8f0;">${row.htmlValue}</td>
      </tr>`
    )
    .join("");

  const html = `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;background:#f8fafc;padding:24px;color:#0f172a;">
      <div style="max-width:620px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;overflow:hidden;">
        <div style="background:linear-gradient(90deg,#2563eb,#4f46e5);padding:18px 24px;color:#ffffff;">
          <p style="margin:0;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;opacity:0.88;">PJN Technologies Lead Notification</p>
          <h2 style="margin:6px 0 0;font-size:20px;font-weight:600;">${escapeHtml(label)}</h2>
        </div>
        <div style="padding:22px 24px;">
          <table style="border-collapse:collapse;width:100%;font-size:14px;line-height:1.5;">
            ${tableRowsHtml}
          </table>
          ${
            input.message
              ? `<div style="margin-top:18px;">
                  <p style="margin:0 0 6px;font-size:12px;font-weight:600;color:#475569;text-transform:uppercase;letter-spacing:0.05em;">Message</p>
                  <div style="padding:14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;white-space:pre-wrap;font-size:14px;line-height:1.6;color:#0f172a;">${escapeHtml(input.message)}</div>
                </div>`
              : ""
          }
        </div>
      </div>
    </div>
  `;

  const autoReplySubject = "Thank you for contacting PJN Technologies";
  const autoReplyText = [
    `Hi ${stripHeaderBreaks(input.firstName) || "there"},`,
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
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const smtpHost = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
  const smtpPort = Number(process.env.SMTP_PORT || "465");
  const smtpSecure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE !== "false"
      : smtpPort === 465;

  if (!smtpUser || !smtpPass) {
    throw new MailConfigError(
      "Gmail SMTP is not configured on the server yet. Please configure SMTP_USER and SMTP_PASS."
    );
  }

  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    `PJN Technologies <${smtpUser}>`;
  const toEmail = resolveRecipientEmail(input.inquiryType, smtpUser);
  const safeReplyTo = stripHeaderBreaks(input.email);

  const { subject, text, html, autoReplySubject, autoReplyText } =
    buildEmailContent(input);

  const transporter = getPooledTransporter({
    host: smtpHost,
    port: smtpPort,
    secure: smtpSecure,
    user: smtpUser,
    pass: smtpPass,
  });

  await transporter.sendMail({
    from: fromEmail,
    to: toEmail,
    replyTo: safeReplyTo,
    subject,
    text,
    html,
  });

  // Send best-effort confirmation auto-reply after HTTP response so user never waits for 2nd SMTP send
  runAfterResponse(async () => {
    try {
      await transporter.sendMail({
        from: fromEmail,
        to: safeReplyTo,
        subject: autoReplySubject,
        text: autoReplyText,
      });
    } catch (replyErr) {
      console.warn("Confirmation auto-reply failed:", replyErr);
    }
  });
}

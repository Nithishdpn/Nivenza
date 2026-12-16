import { z } from "zod";

const PHONE_REGEX = /^[+\d\s().-]{7,25}$/;

export function normalizeSafeHttpUrl(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return "";

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function isValidPhoneNumber(rawPhone: string): boolean {
  const trimmed = rawPhone.trim();
  if (!PHONE_REGEX.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

export const contactPayloadSchema = z
  .object({
    inquiryType: z
      .enum(["contact", "getstart", "consult", "careers"])
      .default("contact"),
    firstName: z
      .string()
      .trim()
      .min(1, "First name is required")
      .max(80, "First name is too long"),
    lastName: z
      .string()
      .trim()
      .max(80, "Last name is too long")
      .optional()
      .default(""),
    email: z
      .string()
      .trim()
      .email("Please enter a valid email address")
      .max(160, "Email is too long"),
    phone: z
      .string()
      .trim()
      .max(40, "Phone number is too long")
      .optional()
      .default(""),
    message: z
      .string()
      .trim()
      .max(4000, "Message must be under 4000 characters")
      .optional()
      .default(""),
    portfolioUrl: z
      .string()
      .trim()
      .max(500, "URL is too long")
      .optional()
      .default(""),
    roleInterest: z
      .string()
      .trim()
      .max(120, "Role interest is too long")
      .optional()
      .default(""),
    position: z
      .string()
      .trim()
      .max(120, "Position title is too long")
      .optional()
      .default(""),
    // Honeypot anti-spam field (must remain empty for humans)
    website: z.string().max(200).optional().default(""),
  })
  .superRefine((data, ctx) => {
    if (data.inquiryType === "contact" || data.inquiryType === "getstart") {
      if (!data.phone.trim()) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["phone"],
          message: "Phone number is required.",
        });
      } else if (!isValidPhoneNumber(data.phone)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["phone"],
          message: "Please enter a valid phone number.",
        });
      }
    } else if (data.phone.trim() && !isValidPhoneNumber(data.phone)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["phone"],
        message: "Please enter a valid phone number.",
      });
    }

    if (data.portfolioUrl.trim()) {
      const safeUrl = normalizeSafeHttpUrl(data.portfolioUrl);
      if (!safeUrl) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["portfolioUrl"],
          message: "Please enter a valid http:// or https:// URL.",
        });
      }
    }
  });

export type ContactPayload = z.infer<typeof contactPayloadSchema>;

export const consultPayloadSchema = z.object({
  inquiryType: z.literal("consult"),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .max(160, "Email is too long"),
  website: z.string().max(200).optional().default(""),
});

export type InquiryType = ContactPayload["inquiryType"];

export interface LeadRecord {
  timestamp: string;
  inquiryType: InquiryType;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  position: string;
  roleInterest: string;
  portfolioUrl: string;
  message: string;
}

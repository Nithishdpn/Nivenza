import { z } from "zod";

const NAME_ALLOWED_CHARS_REGEX = /^[\p{L}\s'’-]+$/u;
const HAS_LETTER_REGEX = /\p{L}/u;
const PHONE_ALLOWED_CHARS_REGEX = /^[+\d\s()-]+$/;
const INDIAN_MOBILE_10_DIGIT_REGEX = /^[6-9]\d{9}$/;

export function isValidPersonName(rawName: string): boolean {
  const trimmed = rawName.trim();
  if (!trimmed) return false;
  return NAME_ALLOWED_CHARS_REGEX.test(trimmed) && HAS_LETTER_REGEX.test(trimmed);
}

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

export function hasAllowedPhoneCharacters(rawPhone: string): boolean {
  const trimmed = rawPhone.trim();
  if (!trimmed) return false;
  if (!PHONE_ALLOWED_CHARS_REGEX.test(trimmed)) return false;
  const plusCount = (trimmed.match(/\+/g) ?? []).length;
  return plusCount <= 1;
}

export function isValidPhoneNumber(rawPhone: string): boolean {
  const trimmed = rawPhone.trim();
  if (!hasAllowedPhoneCharacters(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, "");
  if (trimmed.includes("+")) {
    return (
      digits.length === 12 &&
      digits.startsWith("91") &&
      INDIAN_MOBILE_10_DIGIT_REGEX.test(digits.slice(2))
    );
  }
  return INDIAN_MOBILE_10_DIGIT_REGEX.test(digits);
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
      .max(80, "First name is too long")
      .refine(
        isValidPersonName,
        "First name can only contain letters, spaces, apostrophes, and hyphens."
      ),
    lastName: z
      .string()
      .trim()
      .max(80, "Last name is too long")
      .optional()
      .default("")
      .refine(
        (val) => !val || isValidPersonName(val),
        "Last name can only contain letters, spaces, apostrophes, and hyphens."
      ),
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
    idempotencyKey: z.string().trim().max(128).optional().default(""),
  })
  .superRefine((data, ctx) => {
    const phoneMessage =
      "Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.";
    const phoneCharsMessage =
      "Phone number can only contain digits, +, parentheses, hyphens, and spaces.";

    if (data.inquiryType === "contact" || data.inquiryType === "getstart") {
      if (!data.phone.trim()) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["phone"],
          message: "Phone number is required.",
        });
      } else if (!hasAllowedPhoneCharacters(data.phone)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["phone"],
          message: phoneCharsMessage,
        });
      } else if (!isValidPhoneNumber(data.phone)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["phone"],
          message: phoneMessage,
        });
      }
    } else if (data.phone.trim()) {
      if (!hasAllowedPhoneCharacters(data.phone)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["phone"],
          message: phoneCharsMessage,
        });
      } else if (!isValidPhoneNumber(data.phone)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["phone"],
          message: phoneMessage,
        });
      }
    }

    if (data.inquiryType === "careers" && !data.position.trim()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["position"],
        message: "Please select a position.",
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

export type ValidationFieldErrors = Record<string, string>;

export function extractZodFieldErrors(
  error: z.ZodError
): ValidationFieldErrors {
  const fieldErrors: ValidationFieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !fieldErrors[key]) {
      fieldErrors[key] = issue.message;
    }
  }
  return fieldErrors;
}

export type ContactPayload = z.infer<typeof contactPayloadSchema>;

export const consultPayloadSchema = z.object({
  inquiryType: z.literal("consult"),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .max(160, "Email is too long"),
  website: z.string().max(200).optional().default(""),
  idempotencyKey: z.string().trim().max(128).optional().default(""),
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

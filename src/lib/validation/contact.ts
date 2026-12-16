import { z } from "zod";

export const contactPayloadSchema = z.object({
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
  // Honeypot anti-spam field (must remain empty for humans)
  website: z.string().max(200).optional().default(""),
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

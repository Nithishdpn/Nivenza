import type { LeadRecord } from "@/lib/validation/contact";

const SHEET_TIMEOUT_MS = 8000;

export class SheetConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SheetConfigError";
  }
}

export class SheetDeliveryError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SheetDeliveryError";
  }
}

interface AppsScriptResponse {
  ok?: boolean;
  error?: string;
}

export async function logLeadToSheet(lead: LeadRecord): Promise<void> {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();
  const webhookSecret = process.env.GOOGLE_SHEETS_WEBHOOK_SECRET?.trim();

  if (!webhookUrl || !webhookSecret) {
    throw new SheetConfigError(
      "Google Sheets webhook is not configured on the server yet."
    );
  }

  let parsedWebhookUrl: URL;
  try {
    parsedWebhookUrl = new URL(webhookUrl);
    if (parsedWebhookUrl.protocol !== "https:") {
      throw new Error("Webhook URL must use HTTPS");
    }
  } catch {
    throw new SheetConfigError("Invalid GOOGLE_SHEETS_WEBHOOK_URL configuration.");
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), SHEET_TIMEOUT_MS);

  try {
    const response = await fetch(parsedWebhookUrl.toString(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        secret: webhookSecret,
        timestamp: lead.timestamp,
        inquiryType: lead.inquiryType,
        firstName: lead.firstName,
        lastName: lead.lastName,
        email: lead.email,
        phone: lead.phone,
        position: lead.position,
        roleInterest: lead.roleInterest,
        portfolioUrl: lead.portfolioUrl,
        message: lead.message,
      }),
      redirect: "follow",
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new SheetDeliveryError(
        `Google Sheets webhook returned HTTP ${response.status}`
      );
    }

    const rawText = await response.text();
    let parsed: AppsScriptResponse;
    try {
      parsed = JSON.parse(rawText) as AppsScriptResponse;
    } catch {
      throw new SheetDeliveryError(
        "Google Sheets webhook returned an invalid non-JSON response."
      );
    }

    if (!parsed.ok) {
      throw new SheetDeliveryError(
        parsed.error || "Google Sheets webhook rejected the submission."
      );
    }
  } catch (error) {
    if (error instanceof SheetConfigError || error instanceof SheetDeliveryError) {
      throw error;
    }
    if (error instanceof Error && error.name === "AbortError") {
      throw new SheetDeliveryError("Google Sheets webhook request timed out.");
    }
    throw new SheetDeliveryError("Failed to connect to Google Sheets webhook.");
  } finally {
    clearTimeout(timeout);
  }
}

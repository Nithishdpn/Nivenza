/**
 * Google Apps Script Webhook for PJN Technologies Lead Management
 * ----------------------------------------------------------------
 * Saves website form submissions into a worksheet named "Leads".
 *
 * STEP-BY-STEP DEPLOYMENT INSTRUCTIONS:
 * 1. Create a Google Sheet at https://sheets.new (e.g., "PJN Technologies Leads").
 * 2. Open Extensions -> Apps Script from the top menu.
 * 3. Delete the placeholder code in Code.gs and paste this entire script.
 * 4. Replace REPLACE_WITH_YOUR_RANDOM_SECRET below with a strong random phrase
 *    (use the exact same value for GOOGLE_SHEETS_WEBHOOK_SECRET in .env.local).
 * 5. Save the project (Ctrl+S).
 * 6. Click Deploy -> New deployment -> click the gear icon -> select "Web app".
 * 7. Set "Execute as" to: Me.
 * 8. Set "Who has access" to: Anyone.
 * 9. Click Deploy, authorize access (Advanced -> Go to project -> Allow),
 *    copy the Web App URL ending in /exec, and paste it into
 *    GOOGLE_SHEETS_WEBHOOK_URL in .env.local.
 */

var SECRET = "REPLACE_WITH_YOUR_RANDOM_SECRET";
var SHEET_NAME = "Leads";
var HEADERS = [
  "Timestamp",
  "Inquiry Type",
  "First Name",
  "Last Name",
  "Email",
  "Phone",
  "Role Interest",
  "Portfolio URL",
  "Message",
  "Position",
];

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

// Neutralize spreadsheet formula prefixes (=, +, -, @, tab, CR) on untrusted input
function sanitizeCell(value) {
  if (value === null || value === undefined) return "";
  var str = String(value).trim();
  if (/^[=+\-@\t\r]/.test(str)) {
    return "'" + str;
  }
  return str;
}

function getOrInitLeadsSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
  } else if (sheet.getLastColumn() < HEADERS.length) {
    sheet
      .getRange(1, HEADERS.length)
      .setValue(HEADERS[HEADERS.length - 1])
      .setFontWeight("bold");
  }
  return sheet;
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
  } catch (lockErr) {
    return jsonResponse({ ok: false, error: "Server busy, please retry." });
  }

  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, error: "Missing request body." });
    }

    var data;
    try {
      data = JSON.parse(e.postData.contents);
    } catch (parseErr) {
      return jsonResponse({ ok: false, error: "Invalid JSON payload." });
    }

    if (!SECRET || SECRET === "REPLACE_WITH_YOUR_RANDOM_SECRET") {
      return jsonResponse({ ok: false, error: "Webhook secret not configured." });
    }

    if (!data || data.secret !== SECRET) {
      return jsonResponse({ ok: false, error: "Unauthorized." });
    }

    var inquiryType = sanitizeCell(data.inquiryType);
    var email = sanitizeCell(data.email);
    var firstName = sanitizeCell(data.firstName);

    if (!inquiryType || !email) {
      return jsonResponse({
        ok: false,
        error: "Missing required inquiryType or email.",
      });
    }

    if (inquiryType !== "consult" && !firstName) {
      return jsonResponse({
        ok: false,
        error: "Missing required firstName.",
      });
    }

    var timestamp = data.timestamp
      ? String(data.timestamp).trim()
      : new Date().toISOString();

    var sheet = getOrInitLeadsSheet();
    sheet.appendRow([
      timestamp,
      inquiryType,
      firstName || "Consultation Lead",
      sanitizeCell(data.lastName),
      email,
      sanitizeCell(data.phone),
      sanitizeCell(data.roleInterest),
      sanitizeCell(data.portfolioUrl),
      sanitizeCell(data.message),
      sanitizeCell(data.position),
    ]);

    return jsonResponse({ ok: true });
  } catch (err) {
    return jsonResponse({ ok: false, error: "Failed to save lead record." });
  } finally {
    lock.releaseLock();
  }
}

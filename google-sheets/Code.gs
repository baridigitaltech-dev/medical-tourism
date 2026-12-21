const SHEET_ID = "1M2DHtHVYHWC7ph7_Ris31Q9sTNKawcqmvkc9rZECJfo";
const HEADERS = [
  "Submitted at",
  "Reference",
  "Full name",
  "Country",
  "Email",
  "WhatsApp",
  "Speciality",
  "Preferred contact",
  "Preferred time",
  "Enquiry",
  "Privacy consent",
  "Communication consent",
  "UTM source",
  "UTM campaign",
];

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const secret = PropertiesService.getScriptProperties().getProperty("WEBHOOK_SECRET");
    if (!secret || data.secret !== secret) {
      return json({ ok: false, message: "Unauthorized" });
    }

    const sheet = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
    } else if (sheet.getRange(1, 1).getValue() !== HEADERS[0]) {
      sheet.insertRowBefore(1);
      sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    }

    sheet.appendRow([
      data.createdAt || "",
      data.id || "",
      data.fullName || "",
      data.country || "",
      data.email || "",
      data.whatsapp || "",
      data.specialty || "",
      data.contactMethod || "",
      data.preferredTime || "",
      data.enquiry || "",
      data.privacyAccepted ? "Yes" : "No",
      data.communicationConsent ? "Yes" : "No",
      data.utmSource || "",
      data.utmCampaign || "",
    ]);

    return json({ ok: true });
  } catch (error) {
    return json({ ok: false, message: String(error) });
  }
}

function json(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(ContentService.MimeType.JSON);
}

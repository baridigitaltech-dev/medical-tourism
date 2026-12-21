import type { StoredEnquiry } from "./enquiry-store";

export async function appendEnquiryToSheet(enquiry: StoredEnquiry) {
  const url = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();
  const secret = process.env.GOOGLE_SHEETS_WEBHOOK_SECRET?.trim();
  if (!url || !secret) return { sheet: "not-configured" as const };

  const response = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    redirect: "follow",
    body: JSON.stringify({
      secret,
      id: enquiry.id,
      createdAt: enquiry.createdAt,
      fullName: enquiry.fullName,
      country: enquiry.country,
      email: enquiry.email,
      whatsapp: enquiry.whatsapp,
      specialty: enquiry.specialty,
      contactMethod: enquiry.contactMethod,
      preferredTime: enquiry.preferredTime,
      enquiry: enquiry.enquiry,
      privacyAccepted: enquiry.privacyAccepted,
      communicationConsent: enquiry.communicationConsent,
      utmSource: enquiry.attribution.utm_source ?? "",
      utmCampaign: enquiry.attribution.utm_campaign ?? "",
    }),
  });

  const text = await response.text();
  let payload: { ok?: boolean } = {};
  try {
    payload = JSON.parse(text) as { ok?: boolean };
  } catch {
    payload = {};
  }

  if (!response.ok || payload.ok !== true) return { sheet: "failed" as const };
  return { sheet: "delivered" as const };
}

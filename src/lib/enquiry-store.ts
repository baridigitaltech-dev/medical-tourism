import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import type { EnquiryInput } from "./enquiry";
import { appendEnquiryToSheet } from "./sheet";

export type StoredEnquiry = EnquiryInput & {
  id: string;
  createdAt: string;
  status: "request_received";
  bookingConfirmed: false;
};

export async function storeEnquiry(enquiry: StoredEnquiry) {
  try {
    const dir = path.join(process.cwd(), "data", "enquiries");
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, `${enquiry.id}.json`), JSON.stringify(enquiry, null, 2), "utf8");
  } catch (error) {
    // Cloudflare Workers cannot keep a local enquiry folder. The spreadsheet is the durable copy.
    if (process.env.NODE_ENV !== "production") throw error;
    console.error("Local enquiry copy was not written");
  }

  const sheet = await appendEnquiryToSheet(enquiry);
  if (sheet.sheet === "failed" || (sheet.sheet === "not-configured" && process.env.NODE_ENV === "production")) {
    throw new Error("The enquiry could not be added to the spreadsheet.");
  }

  const webhook = process.env.LEAD_WEBHOOK_URL?.trim();
  if (!webhook) return { webhook: "not-configured" as const };

  const response = await fetch(webhook, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      id: enquiry.id,
      createdAt: enquiry.createdAt,
      status: enquiry.status,
      bookingConfirmed: false,
      funnel: "medical-tourism",
      fullName: enquiry.fullName,
      email: enquiry.email,
      country: enquiry.country,
      whatsapp: enquiry.whatsapp,
      specialty: enquiry.specialty,
      contactMethod: enquiry.contactMethod,
      preferredTime: enquiry.preferredTime,
      enquiry: enquiry.enquiry,
      communicationConsent: enquiry.communicationConsent,
      attribution: enquiry.attribution,
    }),
  });

  if (!response.ok) return { webhook: "failed" as const, sheet: sheet.sheet };
  return { webhook: "delivered" as const, sheet: sheet.sheet };
}

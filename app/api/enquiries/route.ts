import { storeEnquiry } from "@/lib/enquiry-store";
import { validateEnquiry, type EnquiryInput } from "@/lib/enquiry";
import { sendEnquiryEmails, type EmailDelivery } from "@/lib/send-email";

const hits = new Map<string, number[]>();

function allowRequest(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < 10 * 60 * 1000);
  if (recent.length >= 8) return false;
  recent.push(now);
  hits.set(ip, recent);
  return true;
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host) {
    return Response.json({ ok: false, message: "Missing origin." }, { status: 403 });
  }
  try {
    if (new URL(origin).host !== host) {
      return Response.json({ ok: false, message: "Cross-origin submissions are not accepted." }, { status: 403 });
    }
  } catch {
    return Response.json({ ok: false, message: "Invalid origin." }, { status: 403 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!allowRequest(ip)) {
    return Response.json({ ok: false, message: "Too many requests. Please wait a few minutes." }, { status: 429 });
  }

  if (!request.headers.get("content-type")?.includes("application/json")) {
    return Response.json({ ok: false, message: "Send JSON." }, { status: 415 });
  }

  let body: EnquiryInput;
  try {
    body = (await request.json()) as EnquiryInput;
  } catch {
    return Response.json({ ok: false, message: "The form could not be read." }, { status: 400 });
  }

  if (body.honeypot) {
    return Response.json({ ok: true, stored: false, status: "request_received", bookingConfirmed: false });
  }

  const result = validateEnquiry(body);
  if (!result.ok) {
    return Response.json({ ok: false, errors: result.errors }, { status: 422 });
  }

  const enquiry = {
    ...result.data,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    status: "request_received" as const,
    bookingConfirmed: false as const,
  };

  try {
    await storeEnquiry(enquiry);
  } catch {
    return Response.json(
      { ok: false, message: "The enquiry could not be saved. Please try again, or use WhatsApp." },
      { status: 500 },
    );
  }

  let email: { confirmation: EmailDelivery; team: EmailDelivery } = { confirmation: "failed", team: "failed" };
  try {
    email = await sendEnquiryEmails(enquiry);
  } catch {
    email = { confirmation: "failed", team: "failed" };
  }

  return Response.json({
    ok: true,
    stored: true,
    id: enquiry.id,
    status: enquiry.status,
    bookingConfirmed: false,
    confirmationEmail: email.confirmation,
    teamEmail: email.team,
  });
}

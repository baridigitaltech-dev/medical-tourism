import { publishedEmail } from "./site";

export const teamInbox = "bari.digitaltech@gmail.com";

export type ConfirmationEnquiry = {
  id: string;
  fullName: string;
  email: string;
  country: string;
  whatsapp: string;
  specialty: string;
  contactMethod: string;
  preferredTime: string;
  enquiry: string;
};

export type ConfirmationMessage = {
  to: string;
  from: { email: string; name: string };
  replyTo: { email: string; name: string };
  subject: string;
  text: string;
  html: string;
};

export function confirmationEmail(enquiry: ConfirmationEnquiry): ConfirmationMessage {
  const name = enquiry.fullName.trim();
  const text = [
    `Hello ${name},`,
    "",
    "Thank you for contacting Bari Digital. We have received your initial coordination enquiry.",
    "",
    `Reference: ${enquiry.id}`,
    `Country: ${enquiry.country}`,
    `Speciality: ${enquiry.specialty}`,
    `Preferred contact: ${enquiry.contactMethod}`,
    `Preferred time: ${enquiry.preferredTime}`,
    "",
    "Our coordination team will reply using the contact details you provided.",
    "This email confirms that the enquiry was received. It is not a booking with a doctor and it is not a medical appointment.",
    "",
    "You can also reach us on WhatsApp: https://wa.me/918100452294",
    "Or book a coordination meeting: https://calendly.com/bari-digitaltech/30min",
    "",
    "If you did not send this enquiry, you can ignore this email.",
    "",
    "Bari Digital",
    publishedEmail,
    "Kolkata, India",
  ].join("\n");

  const rows = [
    ["Reference", enquiry.id],
    ["Country", enquiry.country],
    ["Speciality", enquiry.specialty],
    ["Preferred contact", enquiry.contactMethod],
    ["Preferred time", enquiry.preferredTime],
  ];

  const html = layout({
    eyebrow: "Enquiry received",
    title: `Hello ${escapeHtml(name)},`,
    intro:
      "Thank you for contacting Bari Digital. We have received your initial coordination enquiry and a member of the team will reply using the contact details you provided.",
    rows,
    note: "This email confirms that the enquiry was received. It is not a booking with a doctor and it is not a medical appointment.",
    footer: `Bari Digital<br>${escapeHtml(publishedEmail)}<br>Kolkata, India`,
  });

  return {
    to: enquiry.email,
    from: { email: publishedEmail, name: "Bari Digital" },
    replyTo: { email: publishedEmail, name: "Bari Digital" },
    subject: "We received your Bari Digital enquiry",
    text,
    html,
  };
}

export function teamNotificationEmail(enquiry: ConfirmationEnquiry): ConfirmationMessage {
  const rows = [
    ["Reference", enquiry.id],
    ["Name", enquiry.fullName],
    ["Email", enquiry.email],
    ["Country", enquiry.country],
    ["WhatsApp", enquiry.whatsapp],
    ["Speciality", enquiry.specialty],
    ["Preferred contact", enquiry.contactMethod],
    ["Preferred time", enquiry.preferredTime],
    ["Note", enquiry.enquiry || "None"],
  ];
  const text = ["A new medical coordination enquiry was submitted.", "", ...rows.map(([label, value]) => `${label}: ${value}`)].join("\n");
  const html = layout({
    eyebrow: "New enquiry",
    title: "A patient sent a coordination enquiry",
    intro: "The details below were submitted through the medical coordination form. Reply to this email to reach the patient directly.",
    rows,
    note: "Do not treat this message as a medical record. The form asks patients not to send diagnoses or reports.",
    footer: "Bari Digital website",
  });

  return {
    to: teamInbox,
    from: { email: publishedEmail, name: "Bari Digital website" },
    replyTo: { email: enquiry.email, name: enquiry.fullName },
    subject: `New enquiry from ${enquiry.fullName}`,
    text,
    html,
  };
}

function layout(input: { eyebrow: string; title: string; intro: string; rows: string[][]; note: string; footer: string }) {
  const rows = input.rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:10px 12px;border-bottom:1px solid #f5c2d6;color:#7a455c;font-size:13px;width:42%;">${escapeHtml(label)}</td><td style="padding:10px 12px;border-bottom:1px solid #f5c2d6;color:#4a1830;font-size:14px;">${escapeHtml(value)}</td></tr>`,
    )
    .join("");

  return `<!doctype html>
<html>
  <body style="margin:0;padding:24px;background:#fff7fb;color:#4a1830;font-family:Arial,Helvetica,sans-serif;">
    <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #f5c2d6;border-radius:18px;overflow:hidden;">
      <div style="padding:22px 24px;background:#be185d;color:#ffffff;">
        <p style="margin:0;font-size:12px;letter-spacing:0.14em;text-transform:uppercase;">Bari Digital</p>
        <p style="margin:8px 0 0;font-size:22px;line-height:1.3;">${escapeHtml(input.eyebrow)}</p>
      </div>
      <div style="padding:24px;">
        <p style="margin:0 0 12px;font-size:18px;line-height:1.4;">${input.title}</p>
        <p style="margin:0 0 18px;font-size:15px;line-height:1.6;">${input.intro}</p>
        <table style="width:100%;border-collapse:collapse;background:#fff7fb;border-radius:12px;">${rows}</table>
        <p style="margin:18px 0 0;font-size:14px;line-height:1.6;">${escapeHtml(input.note)}</p>
        <p style="margin:18px 0 0;font-size:14px;line-height:1.6;">WhatsApp: <a href="https://wa.me/918100452294" style="color:#be185d;">+91 81004 52294</a><br>Meeting: <a href="https://calendly.com/bari-digitaltech/30min" style="color:#be185d;">Book a coordination meeting</a></p>
        <p style="margin:20px 0 0;font-size:13px;line-height:1.6;color:#7a455c;">${input.footer}</p>
      </div>
    </div>
  </body>
</html>`;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

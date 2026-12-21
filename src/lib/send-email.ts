import { spawn } from "node:child_process";
import path from "node:path";
import { confirmationEmail, teamNotificationEmail, type ConfirmationEnquiry } from "./confirmation-email";

export type EmailDelivery = "sent" | "not-configured" | "failed";

type EmailBinding = {
  send: (message: {
    to: string;
    from: { email: string; name: string };
    replyTo?: { email: string; name: string };
    subject: string;
    text: string;
    html: string;
  }) => Promise<{ messageId: string }>;
};

type OutboundMessage = ReturnType<typeof confirmationEmail>;

export async function sendEnquiryEmails(enquiry: ConfirmationEnquiry): Promise<{
  confirmation: EmailDelivery;
  team: EmailDelivery;
}> {
  const binding = await emailBinding();
  const confirmation = await deliver(binding, confirmationEmail(enquiry));
  const team = await deliver(binding, teamNotificationEmail(enquiry));
  return { confirmation, team };
}

async function deliver(binding: EmailBinding | null, message: OutboundMessage): Promise<EmailDelivery> {
  if (binding) {
    try {
      await binding.send(message);
      return "sent";
    } catch (error) {
      const code = error instanceof Error && "code" in error ? String(error.code) : "unknown";
      console.error("Enquiry email binding failed", code);
    }
  }
  if (process.env.NODE_ENV === "production") return binding ? "failed" : "not-configured";
  return sendWithWrangler(message);
}

async function sendWithWrangler(message: OutboundMessage): Promise<EmailDelivery> {
  const args = [
    "email",
    "sending",
    "send",
    "--from",
    message.from.email,
    "--from-name",
    message.from.name,
    "--to",
    message.to,
    "--reply-to",
    message.replyTo.email,
    "--reply-to-name",
    message.replyTo.name,
    "--subject",
    message.subject,
    "--text",
    message.text,
    "--html",
    message.html,
  ];

  const result = await run(args);
  if (result.code === 0 && /(Delivered to:|Queued for:)/i.test(result.output)) return "sent";
  console.error("Enquiry email was not delivered");
  return "failed";
}

function run(args: string[]) {
  return new Promise<{ code: number; output: string }>((resolve) => {
    const wrangler = path.join(process.cwd(), "node_modules", "wrangler", "bin", "wrangler.js");
    const child = spawn(process.execPath, [wrangler, ...args], {
      cwd: process.cwd(),
      shell: false,
      windowsHide: true,
    });
    let output = "";
    child.stdout.on("data", (chunk) => {
      output += String(chunk);
    });
    child.stderr.on("data", (chunk) => {
      output += String(chunk);
    });
    child.on("error", () => resolve({ code: 1, output }));
    child.on("close", (code) => resolve({ code: code ?? 1, output }));
  });
}

async function emailBinding(): Promise<EmailBinding | null> {
  try {
    const { getCloudflareContext } = await import("@opennextjs/cloudflare");
    const context = await getCloudflareContext({ async: true });
    const binding = (context.env as { EMAIL?: EmailBinding }).EMAIL;
    return binding ?? null;
  } catch {
    return null;
  }
}

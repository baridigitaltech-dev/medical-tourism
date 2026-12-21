import { isValidWhatsAppNumber } from "./site";

export function buildWhatsAppUrl(number: string | null, message: string) {
  if (!number || !isValidWhatsAppNumber(number)) return null;
  const text = message.trim();
  if (!text) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

export function withAttributionNote(message: string, utmSource?: string, funnel?: string, packageName?: string) {
  const lines = [message.trim()];
  if (packageName) lines.push(`Package: ${packageName}`);
  if (funnel) lines.push(`Page: ${funnel}`);
  if (utmSource) lines.push(`Source: ${utmSource}`);
  return lines.join("\n");
}

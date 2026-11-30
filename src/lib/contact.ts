/**
 * Contact details used by the residence pages.

 * WhatsApp: confirm this number is active on WhatsApp, or override it with VITE_WHATSAPP_NUMBER
 * (digits only, with country code, e.g. 919876543210).
 */
const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;

export const CONTACT = {
  phoneDisplay: "+919999012392",
  phoneTel: "tel:+919999012392",
  whatsappNumber: (env?.["VITE_WHATSAPP_NUMBER"] ?? "919999012392").replace(/\D/g, ""),
} as const;

export function whatsappLink(message: string) {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
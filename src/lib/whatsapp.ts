// WhatsApp "click to chat" links.

/**
 * A link that opens a WhatsApp chat with `tel` (any format, country code included), with `text`
 * already typed in. It opens the app on phones, and WhatsApp Web or the desktop app on computers.
 */
export function whatsAppHref(tel: string, text: string): string {
  return `https://wa.me/${tel.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}

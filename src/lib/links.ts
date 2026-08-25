export function buildWhatsAppLink(whatsappNumber: string, message?: string): string {
  const digitsOnly = whatsappNumber.replace(/[^0-9]/g, "");
  const base = `https://wa.me/${digitsOnly}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function buildTelLink(phoneNumber: string): string {
  return `tel:${phoneNumber.replace(/\s+/g, "")}`;
}

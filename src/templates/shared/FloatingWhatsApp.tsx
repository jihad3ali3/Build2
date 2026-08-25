import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "../../lib/links";

/**
 * A floating WhatsApp action button, shared across all templates.
 * Kept generic (only needs a number + optional message) so any future
 * template can reuse it without duplicating logic.
 */
export default function FloatingWhatsApp({
  whatsappNumber,
  message,
}: {
  whatsappNumber: string;
  message?: string;
}) {
  return (
    <motion.a
      href={buildWhatsAppLink(whatsappNumber, message)}
      target="_blank"
      rel="noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.5, type: "spring", stiffness: 200, damping: 15 }}
      whileHover={{ scale: 1.1 }}
      className="fixed bottom-6 left-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-2xl shadow-emerald-500/40"
      aria-label="تواصل عبر واتساب"
    >
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
      <MessageCircle className="relative h-7 w-7" />
    </motion.a>
  );
}

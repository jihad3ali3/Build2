import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, MessageCircle, ShieldCheck } from "lucide-react";
import type { CameraTemplateConfig } from "../../../types";
import { buildTelLink, buildWhatsAppLink } from "../../../lib/links";

const NAV_ITEMS = [
  { href: "#home", label: "الرئيسية" },
  { href: "#about", label: "من نحن" },
  { href: "#services", label: "خدماتنا" },
  { href: "#features", label: "مميزاتنا" },
  { href: "#gallery", label: "معرض الأعمال" },
  { href: "#contact", label: "تواصل معنا" },
];

export default function Header({ config }: { config: CameraTemplateConfig }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[var(--dark)]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-2 shrink-0">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--primary)]/15 text-[var(--accent)]">
            <ShieldCheck className="h-6 w-6" />
          </span>
          <span className="text-lg font-bold text-white sm:text-xl">{config.siteName}</span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-300 transition hover:text-[var(--accent)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={buildTelLink(config.phoneNumber)}
            className="flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <Phone className="h-4 w-4" />
            {config.phoneNumber}
          </a>
          <a
            href={buildWhatsAppLink(config.whatsappNumber, `مرحباً ${config.siteName}، أرغب بالاستفسار عن خدماتكم`)}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-full bg-[var(--primary)] px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-[var(--primary)]/30 transition hover:brightness-110"
          >
            <MessageCircle className="h-4 w-4" />
            واتساب
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white lg:hidden"
          aria-label="فتح القائمة"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/10 lg:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-white/5"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-2 flex flex-col gap-2 border-t border-white/10 pt-3">
                <a
                  href={buildTelLink(config.phoneNumber)}
                  className="flex items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <Phone className="h-4 w-4" />
                  {config.phoneNumber}
                </a>
                <a
                  href={buildWhatsAppLink(config.whatsappNumber, `مرحباً ${config.siteName}، أرغب بالاستفسار عن خدماتكم`)}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  تواصل واتساب
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

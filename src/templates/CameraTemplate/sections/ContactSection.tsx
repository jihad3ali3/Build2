import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Phone, MessageCircle, Send, CheckCircle2 } from "lucide-react";
import type { CameraTemplateConfig } from "../../../types";
import { buildTelLink, buildWhatsAppLink } from "../../../lib/links";

export default function ContactSection({ config }: { config: CameraTemplateConfig }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const text = `مرحباً ${config.siteName}،\nالاسم: ${name}\nرقم الجوال: ${phone}\nالرسالة: ${message}`;
    window.open(buildWhatsAppLink(config.whatsappNumber, text), "_blank");
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setName("");
    setPhone("");
    setMessage("");
  }

  return (
    <section id="contact" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-wider text-[var(--primary)]">
            {config.contact.subtitle}
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-[var(--secondary)] sm:text-4xl">{config.contact.title}</h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-4 lg:col-span-2"
          >
            <a
              href={buildTelLink(config.phoneNumber)}
              className="flex items-center gap-4 rounded-2xl border border-slate-200 p-5 transition hover:border-[var(--primary)] hover:shadow-md"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--primary)]/10 text-[var(--primary)]">
                <Phone className="h-6 w-6" />
              </span>
              <div>
                <div className="text-sm text-slate-500">اتصل بنا</div>
                <div className="font-bold text-[var(--secondary)]" dir="ltr">{config.phoneNumber}</div>
              </div>
            </a>

            <a
              href={buildWhatsAppLink(config.whatsappNumber, `مرحباً ${config.siteName}`)}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-slate-200 p-5 transition hover:border-[var(--primary)] hover:shadow-md"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                <MessageCircle className="h-6 w-6" />
              </span>
              <div>
                <div className="text-sm text-slate-500">واتساب</div>
                <div className="font-bold text-[var(--secondary)]" dir="ltr">{config.whatsappNumber}</div>
              </div>
            </a>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-200 p-7 shadow-sm lg:col-span-3"
          >
            <h3 className="text-lg font-bold text-[var(--secondary)]">{config.contact.formTitle}</h3>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="الاسم الكامل"
                className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[var(--primary)]"
              />
              <input
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="رقم الجوال"
                dir="ltr"
                className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[var(--primary)]"
              />
            </div>
            <textarea
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="اكتب رسالتك هنا..."
              rows={4}
              className="mt-4 w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[var(--primary)]"
            />
            <button
              type="submit"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-6 py-3.5 font-bold text-white transition hover:brightness-110"
            >
              <Send className="h-4.5 w-4.5" />
              إرسال عبر واتساب
            </button>
            {sent && (
              <div className="mt-3 flex items-center justify-center gap-2 text-sm font-medium text-emerald-600">
                <CheckCircle2 className="h-4 w-4" />
                تم فتح واتساب لإرسال رسالتك
              </div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}

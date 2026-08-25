import { motion } from "framer-motion";
import { Phone, MessageCircle, ShieldCheck } from "lucide-react";
import type { CameraTemplateConfig } from "../../../types";
import { buildTelLink, buildWhatsAppLink } from "../../../lib/links";

export default function Hero({ config }: { config: CameraTemplateConfig }) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[var(--dark)] pt-14 pb-24 sm:pt-20 sm:pb-32"
    >
      {/* Decorative glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[var(--primary)]/20 blur-3xl" />
        <div className="absolute top-1/2 -right-24 h-96 w-96 rounded-full bg-[var(--accent)]/10 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--primary)]/40 bg-[var(--primary)]/10 px-4 py-1.5 text-sm font-medium text-[var(--accent)]">
            <ShieldCheck className="h-4 w-4" />
            {config.hero.badge}
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
            {config.hero.title}{" "}
            <span className="bg-gradient-to-l from-[var(--accent)] to-[var(--primary)] bg-clip-text text-transparent">
              {config.hero.highlight}
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
            {config.hero.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={buildTelLink(config.phoneNumber)}
              className="flex items-center gap-2 rounded-full bg-[var(--primary)] px-6 py-3.5 font-bold text-white shadow-xl shadow-[var(--primary)]/30 transition hover:-translate-y-0.5 hover:brightness-110"
            >
              <Phone className="h-5 w-5" />
              {config.hero.ctaPrimary}
            </a>
            <a
              href={buildWhatsAppLink(config.whatsappNumber, `مرحباً، أرغب بمعرفة المزيد عن خدمات ${config.siteName}`)}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 font-bold text-white backdrop-blur transition hover:-translate-y-0.5 hover:border-[var(--accent)]"
            >
              <MessageCircle className="h-5 w-5" />
              {config.hero.ctaSecondary}
            </a>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {config.hero.stats.map((stat, i) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.08 }}
              >
                <div className="text-2xl font-extrabold text-[var(--accent)] sm:text-3xl">{stat.value}</div>
                <div className="mt-1 text-sm text-slate-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative"
        >
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-[var(--primary)]/30 to-[var(--accent)]/20 blur-2xl" />
          <img
            src={config.hero.image}
            alt={config.siteName}
            className="relative aspect-[4/3] w-full rounded-[1.75rem] border border-white/10 object-cover shadow-2xl"
          />
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -right-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-[var(--dark)]/90 px-4 py-3 shadow-xl backdrop-blur sm:-right-8"
          >
            <span className="relative flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500" />
            </span>
            <span className="text-sm font-semibold text-white">مراقبة مباشرة الآن</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

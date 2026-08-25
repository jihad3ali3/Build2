import { motion } from "framer-motion";
import type { CameraTemplateConfig } from "../../../types";
import { ICON_MAP } from "../../../lib/icons";

export default function Features({ config }: { config: CameraTemplateConfig }) {
  return (
    <section id="features" className="relative overflow-hidden bg-[var(--dark)] py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[var(--primary)]/15 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-wider text-[var(--accent)]">
            {config.features.subtitle}
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">{config.features.title}</h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {config.features.items.map((feature, i) => {
            const Icon = ICON_MAP[feature.icon];
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur transition hover:border-[var(--accent)]/50 hover:bg-white/10"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent)]/15 text-[var(--accent)]">
                  {Icon && <Icon className="h-7 w-7" />}
                </div>
                <h3 className="mt-4 text-base font-bold text-white">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

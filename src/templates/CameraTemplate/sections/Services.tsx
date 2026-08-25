import { motion } from "framer-motion";
import type { CameraTemplateConfig } from "../../../types";
import { ICON_MAP } from "../../../lib/icons";

export default function Services({ config }: { config: CameraTemplateConfig }) {
  return (
    <section id="services" className="bg-slate-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-wider text-[var(--primary)]">
            {config.services.subtitle}
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-[var(--secondary)] sm:text-4xl">
            {config.services.title}
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {config.services.items.map((service, i) => {
            const Icon = ICON_MAP[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                className="group rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition hover:-translate-y-1.5 hover:shadow-xl"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[var(--primary)]/10 text-[var(--primary)] transition group-hover:bg-[var(--primary)] group-hover:text-white">
                  {Icon && <Icon className="h-7 w-7" />}
                </div>
                <h3 className="mt-5 text-lg font-bold text-[var(--secondary)]">{service.title}</h3>
                <p className="mt-2.5 leading-relaxed text-slate-600">{service.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

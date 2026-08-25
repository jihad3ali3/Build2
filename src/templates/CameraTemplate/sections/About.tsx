import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import type { CameraTemplateConfig } from "../../../types";

export default function About({ config }: { config: CameraTemplateConfig }) {
  return (
    <section id="about" className="bg-white py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="relative order-2 lg:order-1"
        >
          <div
            className="absolute -inset-3 rounded-3xl opacity-30 blur-2xl"
            style={{ background: `linear-gradient(135deg, var(--primary), var(--accent))` }}
          />
          <img
            src={config.about.image}
            alt={config.about.title}
            className="relative aspect-[4/3] w-full rounded-3xl object-cover shadow-xl"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="order-1 lg:order-2"
        >
          <span className="text-sm font-bold uppercase tracking-wider text-[var(--primary)]">
            {config.about.subtitle}
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-[var(--secondary)] sm:text-4xl">
            {config.about.title}
          </h2>
          <p className="mt-5 leading-relaxed text-slate-600">{config.about.description}</p>

          <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {config.about.points.map((point) => (
              <li key={point.id} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--primary)]" />
                <span className="text-slate-700">{point.text}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

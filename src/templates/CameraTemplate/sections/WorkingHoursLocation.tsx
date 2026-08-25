import { motion } from "framer-motion";
import { Clock, MapPin } from "lucide-react";
import type { CameraTemplateConfig } from "../../../types";

export default function WorkingHoursLocation({ config }: { config: CameraTemplateConfig }) {
  return (
    <section className="bg-slate-50 py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          {config.location.mapEmbedUrl ? (
            <iframe
              title="الموقع على الخريطة"
              src={config.location.mapEmbedUrl}
              className="h-72 w-full sm:h-full"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : (
            <div className="flex h-72 items-center justify-center bg-slate-100 text-slate-400">
              لا توجد خريطة متاحة
            </div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col justify-center gap-8"
        >
          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--primary)]/10 text-[var(--primary)]">
                <MapPin className="h-6 w-6" />
              </span>
              <h3 className="text-lg font-bold text-[var(--secondary)]">موقعنا</h3>
            </div>
            <p className="mt-4 leading-relaxed text-slate-600">
              {config.location.address} - {config.location.city}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--primary)]/10 text-[var(--primary)]">
                <Clock className="h-6 w-6" />
              </span>
              <h3 className="text-lg font-bold text-[var(--secondary)]">ساعات العمل</h3>
            </div>
            <ul className="mt-4 divide-y divide-slate-100">
              {config.workingHours.map((wh) => (
                <li key={wh.id} className="flex items-center justify-between py-2.5 text-sm">
                  <span className="font-medium text-slate-700">{wh.day}</span>
                  <span className={wh.closed ? "font-semibold text-red-500" : "text-slate-500"}>{wh.hours}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

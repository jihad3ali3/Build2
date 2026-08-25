import { motion } from "framer-motion";
import { ZoomIn } from "lucide-react";
import type { CameraTemplateConfig } from "../../../types";

export default function Gallery({ config }: { config: CameraTemplateConfig }) {
  return (
    <section id="gallery" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-wider text-[var(--primary)]">
            {config.gallery.subtitle}
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-[var(--secondary)] sm:text-4xl">
            {config.gallery.title}
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {config.gallery.items.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl"
            >
              <img
                src={item.image}
                alt={item.caption || config.siteName}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/60 opacity-0 transition duration-300 group-hover:opacity-100">
                <ZoomIn className="h-7 w-7 text-white" />
                {item.caption && <p className="px-4 text-center font-semibold text-white">{item.caption}</p>}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

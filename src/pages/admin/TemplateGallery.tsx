import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Sparkles } from "lucide-react";
import AdminLayout from "../../components/admin/AdminLayout";
import { templateRegistry } from "../../templates/registry";

export default function TemplateGallery() {
  return (
    <AdminLayout wide>
      <div>
        <h1 className="text-2xl font-extrabold text-slate-800">اختر قالبًا</h1>
        <p className="mt-1 text-sm text-slate-500">
          اختر القالب المناسب لإنشاء صفحة تعريفية جديدة. يمكن استخدام كل قالب لعدد غير محدود من الصفحات.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {templateRegistry.map((template, i) => (
          <motion.div
            key={template.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: i * 0.06 }}
            className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-xl"
          >
            <div className="relative h-44 overflow-hidden bg-slate-900">
              <img
                src={template.thumbnail}
                alt={template.name}
                className="h-full w-full object-cover opacity-80 transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/85 via-slate-900/10 to-transparent" />
              <span className="absolute top-3 right-3 flex items-center gap-1.5 rounded-full bg-indigo-500/90 px-3 py-1 text-xs font-bold text-white">
                <Sparkles className="h-3.5 w-3.5" />
                {template.category}
              </span>
            </div>
            <div className="p-5">
              <h3 className="text-lg font-bold text-slate-800">{template.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">{template.description}</p>
              <Link
                to={`/admin/new/${template.id}`}
                className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-indigo-500"
              >
                استخدام هذا القالب
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        ))}

        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white/60 p-8 text-center text-slate-400">
          <Sparkles className="h-8 w-8" />
          <p className="mt-3 text-sm font-semibold">قوالب جديدة قريبًا</p>
          <p className="mt-1 text-xs">تمت هندسة النظام لدعم إضافة قوالب غير محدودة مستقبلًا.</p>
        </div>
      </div>
    </AdminLayout>
  );
}

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Copy,
  ExternalLink,
  Eye,
  LayoutTemplate,
  Pencil,
  Plus,
  Trash2,
  Link as LinkIcon,
} from "lucide-react";
import AdminLayout from "../../components/admin/AdminLayout";
import { pagesRepository } from "../../lib/storage/pagesRepository";
import { getTemplateById } from "../../templates/registry";
import type { SavedPage } from "../../types";

export default function Dashboard() {
  const [pages, setPages] = useState<SavedPage[]>([]);
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  async function refresh() {
    setLoading(true);
    const all = await pagesRepository.getAll();
    setPages(all);
    setLoading(false);
  }

  useEffect(() => {
    refresh();
  }, []);

  async function handleDelete(id: string) {
    if (!confirm("هل أنت متأكد من حذف هذه الصفحة؟ لا يمكن التراجع عن هذا الإجراء.")) return;
    await pagesRepository.remove(id);
    refresh();
  }

  async function handleDuplicate(id: string) {
    await pagesRepository.duplicate(id);
    refresh();
  }

  function copyLink(slug: string, id: string) {
    const url = `${window.location.origin}${window.location.pathname}#/pages/${slug}`;
    navigator.clipboard?.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  }

  return (
    <AdminLayout wide>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800">صفحاتي التعريفية</h1>
          <p className="mt-1 text-sm text-slate-500">
            {loading ? "جارٍ التحميل..." : `${pages.length} صفحة تم إنشاؤها`}
          </p>
        </div>
        <Link
          to="/admin/templates"
          className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-500"
        >
          <Plus className="h-4 w-4" />
          إنشاء صفحة جديدة
        </Link>
      </div>

      {!loading && pages.length === 0 && (
        <div className="mt-10 flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white py-20 text-center">
          <LayoutTemplate className="h-12 w-12 text-slate-300" />
          <p className="mt-4 text-lg font-bold text-slate-600">لا توجد صفحات بعد</p>
          <p className="mt-1 text-sm text-slate-400">ابدأ بإنشاء أول صفحة تعريفية لعميلك من أحد القوالب المتاحة.</p>
          <Link
            to="/admin/templates"
            className="mt-6 flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white"
          >
            <Plus className="h-4 w-4" />
            اختيار قالب
          </Link>
        </div>
      )}

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {pages.map((page, i) => {
          const template = getTemplateById(page.templateId);
          return (
            <motion.div
              key={page.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: i * 0.05 }}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg"
            >
              <div className="relative h-36 overflow-hidden bg-slate-900">
                {template && (
                  <img
                    src={template.thumbnail}
                    alt={template.name}
                    className="h-full w-full object-cover opacity-70 transition duration-500 group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
                <div className="absolute bottom-3 right-3 left-3 flex items-center justify-between">
                  <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                    {template?.name ?? page.templateId}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                      page.published ? "bg-emerald-500/90 text-white" : "bg-amber-500/90 text-white"
                    }`}
                  >
                    {page.published ? "منشورة" : "مسودة"}
                  </span>
                </div>
              </div>

              <div className="p-5">
                <h3 className="truncate text-lg font-bold text-slate-800">{page.pageName}</h3>
                <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
                  <LinkIcon className="h-3.5 w-3.5" />
                  <span dir="ltr" className="truncate">/pages/{page.slug}</span>
                </div>
                <p className="mt-2 text-xs text-slate-400">
                  آخر تحديث: {new Date(page.updatedAt).toLocaleDateString("ar-EG")}
                </p>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  <Link
                    to={`/admin/edit/${page.id}`}
                    className="flex items-center justify-center gap-1.5 rounded-lg bg-indigo-50 px-3 py-2 text-xs font-bold text-indigo-700 hover:bg-indigo-100"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    تعديل
                  </Link>
                  <a
                    href={`#/pages/${page.slug}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-lg bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    معاينة
                  </a>
                  <button
                    onClick={() => copyLink(page.slug, page.id)}
                    className="flex items-center justify-center gap-1.5 rounded-lg bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    {copiedId === page.id ? "تم النسخ!" : "نسخ الرابط"}
                  </button>
                  <button
                    onClick={() => handleDuplicate(page.id)}
                    className="flex items-center justify-center gap-1.5 rounded-lg bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    نسخ الصفحة
                  </button>
                </div>
                <button
                  onClick={() => handleDelete(page.id)}
                  className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold text-red-500 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  حذف الصفحة
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </AdminLayout>
  );
}

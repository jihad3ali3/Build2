import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { pagesRepository } from "../lib/storage/pagesRepository";
import { getTemplateById } from "../templates/registry";
import type { SavedPage } from "../types";
import NotFound from "./NotFound";

// تحديث عنوان الصفحة ووصفها
const updateMetaTags = (title: string, description: string) => {
  document.title = title;
  
  // تحديث الوصف
  let metaDesc = document.querySelector('meta[name="description"]');
  if (!metaDesc) {
    metaDesc = document.createElement('meta');
    metaDesc.setAttribute('name', 'description');
    document.head.appendChild(metaDesc);
  }
  metaDesc.setAttribute('content', description);
};

export default function PublicPage() {
  const { slug } = useParams();
  const [page, setPage] = useState<SavedPage | null | undefined>(undefined);

  useEffect(() => {
    let ignore = false;
    if (!slug) return;
    pagesRepository.getBySlug(slug).then((p) => {
      if (!ignore) setPage(p ?? null);
    });
    return () => {
      ignore = true;
    };
  }, [slug]);

  // تحديث الـ Meta Tags
  // ملاحظة: هذا الـ hook يجب أن يبقى قبل أي return مبكر، وإلا تغيّر عدد
  // الـ hooks بين الـ renders و React يرمي
  // "Rendered more hooks than during the previous render".
  useEffect(() => {
    if (!page) return;
    const cfg = (page.config ?? {}) as { title?: string; description?: string };
    updateMetaTags(cfg.title || "صفحة تعريفية", cfg.description || "صفحة تعريفية احترافية");
  }, [page]);

  if (page === undefined) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-blue-500"></div>
          <p className="text-slate-400 text-sm">جارٍ تحميل الصفحة...</p>
        </div>
      </div>
    );
  }

  if (page === null) {
    return <NotFound message="لم يتم العثور على هذه الصفحة، قد يكون الرابط غير صحيح أو تم حذف الصفحة." />;
  }

  const template = getTemplateById(page.templateId);
  if (!template) {
    return <NotFound message="القالب الخاص بهذه الصفحة لم يعد متوفرًا." />;
  }

  const Component = template.Component;

  return <Component config={page.config} />;
}

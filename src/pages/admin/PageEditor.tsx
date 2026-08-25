import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowRight, ExternalLink, Laptop, Save, Smartphone } from "lucide-react";
import AdminLayout from "../../components/admin/AdminLayout";
import IframePreview from "../../components/admin/IframePreview";
import { pagesRepository } from "../../lib/storage/pagesRepository";
import { cloneDefaultConfig, getTemplateById } from "../../templates/registry";
import type { SavedPage, TemplateId } from "../../types";
import { cn } from "../../utils/cn";

type Mode = { kind: "create"; templateId: TemplateId } | { kind: "edit"; pageId: string };

export default function PageEditor() {
  const params = useParams();
  const navigate = useNavigate();

  const mode: Mode | null = params.templateId
    ? { kind: "create", templateId: params.templateId as TemplateId }
    : params.pageId
      ? { kind: "edit", pageId: params.pageId }
      : null;

  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [templateId, setTemplateId] = useState<TemplateId | null>(null);
  const [existingPage, setExistingPage] = useState<SavedPage | null>(null);
  const [pageName, setPageName] = useState("صفحة جديدة");
  const [config, setConfig] = useState<any>(null);
  const [saving, setSaving] = useState(false);
  const [savedSlug, setSavedSlug] = useState<string | null>(null);
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");

  useEffect(() => {
    let ignore = false;
    async function load() {
      setLoading(true);
      if (!mode) {
        setNotFound(true);
        setLoading(false);
        return;
      }
      if (mode.kind === "create") {
        const template = getTemplateById(mode.templateId);
        if (!template) {
          setNotFound(true);
          setLoading(false);
          return;
        }
        if (!ignore) {
          setTemplateId(mode.templateId);
          setConfig(cloneDefaultConfig(mode.templateId));
          setPageName(`${template.name} - عميل جديد`);
        }
      } else {
        const page = await pagesRepository.getById(mode.pageId);
        if (!page) {
          setNotFound(true);
          setLoading(false);
          return;
        }
        if (!ignore) {
          setExistingPage(page);
          setTemplateId(page.templateId);
          setConfig(page.config);
          setPageName(page.pageName);
          setSavedSlug(page.slug);
        }
      }
      if (!ignore) setLoading(false);
    }
    load();
    return () => {
      ignore = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.templateId, params.pageId]);

  async function handleSave() {
    if (!templateId || !config) return;
    setSaving(true);
    try {
      if (mode?.kind === "edit" && existingPage) {
        const updated = await pagesRepository.update(existingPage.id, { pageName, config });
        if (updated) {
          setExistingPage(updated);
          setSavedSlug(updated.slug);
        }
      } else {
        const created = await pagesRepository.create({ templateId, pageName, config });
        setExistingPage(created);
        setSavedSlug(created.slug);
        navigate(`/admin/edit/${created.id}`, { replace: true });
      }
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <AdminLayout wide>
        <div className="flex h-64 items-center justify-center text-slate-400">جارٍ التحميل...</div>
      </AdminLayout>
    );
  }

  if (notFound || !templateId || !config) {
    return (
      <AdminLayout wide>
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white py-20 text-center">
          <p className="text-lg font-bold text-slate-600">لم يتم العثور على الصفحة أو القالب</p>
          <button
            onClick={() => navigate("/admin")}
            className="mt-4 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white"
          >
            العودة إلى لوحة التحكم
          </button>
        </div>
      </AdminLayout>
    );
  }

  const template = getTemplateById(templateId)!;
  const Editor = template.Editor;
  const Component = template.Component;

  return (
    <AdminLayout wide>
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/admin")}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
            <div>
              <input
                value={pageName}
                onChange={(e) => setPageName(e.target.value)}
                className="rounded-lg border border-transparent px-2 py-1 text-xl font-extrabold text-slate-800 outline-none transition hover:border-slate-200 focus:border-indigo-300"
              />
              <p className="px-2 text-xs text-slate-400">القالب: {template.name}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {savedSlug && (
              <a
                href={`#/pages/${savedSlug}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-100"
              >
                <ExternalLink className="h-4 w-4" />
                فتح الصفحة المنشورة
              </a>
            )}
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-500 disabled:opacity-60"
            >
              <Save className="h-4 w-4" />
              {saving ? "جارٍ الحفظ..." : "حفظ الصفحة"}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-[420px_1fr]">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 xl:max-h-[calc(100vh-160px)] xl:overflow-y-auto">
            <Editor config={config} onChange={setConfig} />
          </div>

          <div className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-bold text-slate-600">معاينة مباشرة</span>
              <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1">
                <button
                  onClick={() => setDevice("desktop")}
                  className={cn(
                    "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition",
                    device === "desktop" ? "bg-indigo-600 text-white" : "text-slate-500 hover:bg-slate-100"
                  )}
                >
                  <Laptop className="h-3.5 w-3.5" />
                  سطح المكتب
                </button>
                <button
                  onClick={() => setDevice("mobile")}
                  className={cn(
                    "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition",
                    device === "mobile" ? "bg-indigo-600 text-white" : "text-slate-500 hover:bg-slate-100"
                  )}
                >
                  <Smartphone className="h-3.5 w-3.5" />
                  جوال
                </button>
              </div>
            </div>

            <div className="flex flex-1 items-start justify-center overflow-auto rounded-xl bg-slate-200/60 p-4">
              <IframePreview
                width={device === "desktop" ? "100%" : 390}
                height="calc(100vh - 250px)"
                className="rounded-xl shadow-lg"
              >
                <Component config={config} />
              </IframePreview>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

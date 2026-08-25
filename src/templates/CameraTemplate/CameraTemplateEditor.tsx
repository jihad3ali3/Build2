import { useState } from "react";
import type { CameraTemplateConfig } from "../../types";
import {
  AddButton,
  CheckboxField,
  ColorField,
  FieldGroup,
  IconSelectField,
  RepeaterCard,
  TextAreaField,
  TextField,
} from "../../components/admin/FormFields";
import { createGalleryItem, createPoint, createRepeatableItem, createStat, createWorkingHour } from "./config";
import { cn } from "../../utils/cn";

type TabKey =
  | "general"
  | "colors"
  | "hero"
  | "about"
  | "services"
  | "features"
  | "gallery"
  | "hours-location"
  | "contact"
  | "social";

const TABS: { key: TabKey; label: string }[] = [
  { key: "general", label: "بيانات عامة" },
  { key: "colors", label: "الألوان" },
  { key: "hero", label: "الواجهة الرئيسية" },
  { key: "about", label: "من نحن" },
  { key: "services", label: "الخدمات" },
  { key: "features", label: "المميزات" },
  { key: "gallery", label: "معرض الأعمال" },
  { key: "hours-location", label: "الموقع والدوام" },
  { key: "contact", label: "التواصل" },
  { key: "social", label: "التواصل الاجتماعي" },
];

interface Props {
  config: CameraTemplateConfig;
  onChange: (config: CameraTemplateConfig) => void;
}

export default function CameraTemplateEditor({ config, onChange }: Props) {
  const [tab, setTab] = useState<TabKey>("general");

  function set<K extends keyof CameraTemplateConfig>(key: K, value: CameraTemplateConfig[K]) {
    onChange({ ...config, [key]: value });
  }

  function setNested<K extends keyof CameraTemplateConfig>(key: K, patch: Partial<CameraTemplateConfig[K]>) {
    onChange({ ...config, [key]: { ...(config[key] as object), ...patch } });
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-wrap gap-1.5 border-b border-slate-200 pb-3">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-xs font-semibold transition",
              tab === t.key ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-4 flex-1 overflow-y-auto pb-10">
        {tab === "general" && (
          <FieldGroup title="بيانات الموقع الأساسية">
            <TextField label="اسم الموقع" value={config.siteName} onChange={(v) => set("siteName", v)} />
            <TextField label="الشعار / الوصف القصير" value={config.tagline} onChange={(v) => set("tagline", v)} />
            <TextField
              label="رقم الهاتف"
              dir="ltr"
              value={config.phoneNumber}
              onChange={(v) => set("phoneNumber", v)}
            />
            <TextField
              label="رقم واتساب (بصيغة دولية بدون +)"
              dir="ltr"
              value={config.whatsappNumber}
              onChange={(v) => set("whatsappNumber", v)}
            />
          </FieldGroup>
        )}

        {tab === "colors" && (
          <FieldGroup title="الألوان الرئيسية" description="تنعكس هذه الألوان مباشرة على كل عناصر الصفحة.">
            <div className="grid grid-cols-2 gap-4">
              <ColorField label="اللون الأساسي" value={config.primaryColor} onChange={(v) => set("primaryColor", v)} />
              <ColorField label="اللون الثانوي" value={config.secondaryColor} onChange={(v) => set("secondaryColor", v)} />
              <ColorField label="لون التمييز" value={config.accentColor} onChange={(v) => set("accentColor", v)} />
              <ColorField label="اللون الداكن (الخلفيات)" value={config.darkColor} onChange={(v) => set("darkColor", v)} />
            </div>
          </FieldGroup>
        )}

        {tab === "hero" && (
          <FieldGroup title="قسم الواجهة الرئيسية">
            <TextField label="الشارة العلوية" value={config.hero.badge} onChange={(v) => setNested("hero", { badge: v })} />
            <TextField label="العنوان الرئيسي" value={config.hero.title} onChange={(v) => setNested("hero", { title: v })} />
            <TextField label="الجزء المميز من العنوان" value={config.hero.highlight} onChange={(v) => setNested("hero", { highlight: v })} />
            <TextAreaField label="الوصف" value={config.hero.description} onChange={(v) => setNested("hero", { description: v })} />
            <TextField label="رابط صورة الواجهة" value={config.hero.image} onChange={(v) => setNested("hero", { image: v })} />
            <div className="grid grid-cols-2 gap-4">
              <TextField label="نص زر الاتصال" value={config.hero.ctaPrimary} onChange={(v) => setNested("hero", { ctaPrimary: v })} />
              <TextField label="نص زر واتساب" value={config.hero.ctaSecondary} onChange={(v) => setNested("hero", { ctaSecondary: v })} />
            </div>

            <div className="grid gap-3">
              <span className="text-sm font-semibold text-slate-700">الإحصائيات</span>
              {config.hero.stats.map((stat) => (
                <RepeaterCard
                  key={stat.id}
                  title="إحصائية"
                  onRemove={() =>
                    setNested("hero", { stats: config.hero.stats.filter((s) => s.id !== stat.id) })
                  }
                >
                  <div className="grid grid-cols-2 gap-3">
                    <TextField
                      label="القيمة"
                      value={stat.value}
                      onChange={(v) =>
                        setNested("hero", {
                          stats: config.hero.stats.map((s) => (s.id === stat.id ? { ...s, value: v } : s)),
                        })
                      }
                    />
                    <TextField
                      label="التسمية"
                      value={stat.label}
                      onChange={(v) =>
                        setNested("hero", {
                          stats: config.hero.stats.map((s) => (s.id === stat.id ? { ...s, label: v } : s)),
                        })
                      }
                    />
                  </div>
                </RepeaterCard>
              ))}
              <AddButton
                label="إضافة إحصائية"
                onClick={() => setNested("hero", { stats: [...config.hero.stats, createStat()] })}
              />
            </div>
          </FieldGroup>
        )}

        {tab === "about" && (
          <FieldGroup title="قسم من نحن">
            <TextField label="العنوان" value={config.about.title} onChange={(v) => setNested("about", { title: v })} />
            <TextField label="العنوان الفرعي" value={config.about.subtitle} onChange={(v) => setNested("about", { subtitle: v })} />
            <TextAreaField label="الوصف" value={config.about.description} onChange={(v) => setNested("about", { description: v })} />
            <TextField label="رابط الصورة" value={config.about.image} onChange={(v) => setNested("about", { image: v })} />

            <div className="grid gap-3">
              <span className="text-sm font-semibold text-slate-700">نقاط القوة</span>
              {config.about.points.map((point) => (
                <div key={point.id} className="flex items-center gap-2">
                  <input
                    value={point.text}
                    onChange={(e) =>
                      setNested("about", {
                        points: config.about.points.map((p) =>
                          p.id === point.id ? { ...p, text: e.target.value } : p
                        ),
                      })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-400"
                  />
                  <button
                    onClick={() => setNested("about", { points: config.about.points.filter((p) => p.id !== point.id) })}
                    className="rounded-lg px-2.5 py-2 text-xs font-semibold text-red-500 hover:bg-red-50"
                  >
                    حذف
                  </button>
                </div>
              ))}
              <AddButton
                label="إضافة نقطة"
                onClick={() => setNested("about", { points: [...config.about.points, createPoint()] })}
              />
            </div>
          </FieldGroup>
        )}

        {tab === "services" && (
          <FieldGroup title="الخدمات المقدمة">
            <TextField label="عنوان القسم" value={config.services.title} onChange={(v) => setNested("services", { title: v })} />
            <TextField label="الوصف الفرعي" value={config.services.subtitle} onChange={(v) => setNested("services", { subtitle: v })} />
            <div className="grid gap-3">
              {config.services.items.map((item) => (
                <RepeaterCard
                  key={item.id}
                  title="خدمة"
                  onRemove={() =>
                    setNested("services", { items: config.services.items.filter((i) => i.id !== item.id) })
                  }
                >
                  <IconSelectField
                    label="الأيقونة"
                    value={item.icon}
                    onChange={(v) =>
                      setNested("services", {
                        items: config.services.items.map((i) => (i.id === item.id ? { ...i, icon: v } : i)),
                      })
                    }
                  />
                  <TextField
                    label="العنوان"
                    value={item.title}
                    onChange={(v) =>
                      setNested("services", {
                        items: config.services.items.map((i) => (i.id === item.id ? { ...i, title: v } : i)),
                      })
                    }
                  />
                  <TextAreaField
                    label="الوصف"
                    rows={2}
                    value={item.description}
                    onChange={(v) =>
                      setNested("services", {
                        items: config.services.items.map((i) => (i.id === item.id ? { ...i, description: v } : i)),
                      })
                    }
                  />
                </RepeaterCard>
              ))}
              <AddButton
                label="إضافة خدمة"
                onClick={() => setNested("services", { items: [...config.services.items, createRepeatableItem()] })}
              />
            </div>
          </FieldGroup>
        )}

        {tab === "features" && (
          <FieldGroup title="لماذا تختارنا">
            <TextField label="عنوان القسم" value={config.features.title} onChange={(v) => setNested("features", { title: v })} />
            <TextField label="الوصف الفرعي" value={config.features.subtitle} onChange={(v) => setNested("features", { subtitle: v })} />
            <div className="grid gap-3">
              {config.features.items.map((item) => (
                <RepeaterCard
                  key={item.id}
                  title="ميزة"
                  onRemove={() =>
                    setNested("features", { items: config.features.items.filter((i) => i.id !== item.id) })
                  }
                >
                  <IconSelectField
                    label="الأيقونة"
                    value={item.icon}
                    onChange={(v) =>
                      setNested("features", {
                        items: config.features.items.map((i) => (i.id === item.id ? { ...i, icon: v } : i)),
                      })
                    }
                  />
                  <TextField
                    label="العنوان"
                    value={item.title}
                    onChange={(v) =>
                      setNested("features", {
                        items: config.features.items.map((i) => (i.id === item.id ? { ...i, title: v } : i)),
                      })
                    }
                  />
                  <TextAreaField
                    label="الوصف"
                    rows={2}
                    value={item.description}
                    onChange={(v) =>
                      setNested("features", {
                        items: config.features.items.map((i) => (i.id === item.id ? { ...i, description: v } : i)),
                      })
                    }
                  />
                </RepeaterCard>
              ))}
              <AddButton
                label="إضافة ميزة"
                onClick={() => setNested("features", { items: [...config.features.items, createRepeatableItem()] })}
              />
            </div>
          </FieldGroup>
        )}

        {tab === "gallery" && (
          <FieldGroup title="معرض الأعمال">
            <TextField label="عنوان القسم" value={config.gallery.title} onChange={(v) => setNested("gallery", { title: v })} />
            <TextField label="الوصف الفرعي" value={config.gallery.subtitle} onChange={(v) => setNested("gallery", { subtitle: v })} />
            <div className="grid gap-3">
              {config.gallery.items.map((item) => (
                <RepeaterCard
                  key={item.id}
                  title="صورة"
                  onRemove={() => setNested("gallery", { items: config.gallery.items.filter((i) => i.id !== item.id) })}
                >
                  <TextField
                    label="رابط الصورة"
                    value={item.image}
                    onChange={(v) =>
                      setNested("gallery", {
                        items: config.gallery.items.map((i) => (i.id === item.id ? { ...i, image: v } : i)),
                      })
                    }
                  />
                  <TextField
                    label="وصف الصورة"
                    value={item.caption ?? ""}
                    onChange={(v) =>
                      setNested("gallery", {
                        items: config.gallery.items.map((i) => (i.id === item.id ? { ...i, caption: v } : i)),
                      })
                    }
                  />
                </RepeaterCard>
              ))}
              <AddButton
                label="إضافة صورة"
                onClick={() => setNested("gallery", { items: [...config.gallery.items, createGalleryItem()] })}
              />
            </div>
          </FieldGroup>
        )}

        {tab === "hours-location" && (
          <div className="grid gap-4">
            <FieldGroup title="الموقع">
              <TextField label="العنوان التفصيلي" value={config.location.address} onChange={(v) => setNested("location", { address: v })} />
              <TextField label="المدينة" value={config.location.city} onChange={(v) => setNested("location", { city: v })} />
              <TextField
                label="رابط خرائط جوجل (Embed)"
                value={config.location.mapEmbedUrl ?? ""}
                onChange={(v) => setNested("location", { mapEmbedUrl: v })}
              />
            </FieldGroup>

            <FieldGroup title="ساعات العمل">
              <div className="grid gap-3">
                {config.workingHours.map((wh) => (
                  <RepeaterCard
                    key={wh.id}
                    title="يوم"
                    onRemove={() => set("workingHours", config.workingHours.filter((w) => w.id !== wh.id))}
                  >
                    <TextField
                      label="اليوم / الأيام"
                      value={wh.day}
                      onChange={(v) => set("workingHours", config.workingHours.map((w) => (w.id === wh.id ? { ...w, day: v } : w)))}
                    />
                    <TextField
                      label="الأوقات"
                      value={wh.hours}
                      onChange={(v) => set("workingHours", config.workingHours.map((w) => (w.id === wh.id ? { ...w, hours: v } : w)))}
                    />
                    <CheckboxField
                      label="مغلق هذا اليوم"
                      checked={!!wh.closed}
                      onChange={(v) => set("workingHours", config.workingHours.map((w) => (w.id === wh.id ? { ...w, closed: v } : w)))}
                    />
                  </RepeaterCard>
                ))}
                <AddButton label="إضافة يوم" onClick={() => set("workingHours", [...config.workingHours, createWorkingHour()])} />
              </div>
            </FieldGroup>
          </div>
        )}

        {tab === "contact" && (
          <FieldGroup title="قسم التواصل">
            <TextField label="العنوان" value={config.contact.title} onChange={(v) => setNested("contact", { title: v })} />
            <TextField label="الوصف الفرعي" value={config.contact.subtitle} onChange={(v) => setNested("contact", { subtitle: v })} />
            <TextField label="عنوان النموذج" value={config.contact.formTitle} onChange={(v) => setNested("contact", { formTitle: v })} />
            <TextAreaField label="نص التذييل (About)" value={config.footer.about} onChange={(v) => setNested("footer", { about: v })} />
            <TextField label="نص حقوق النشر" value={config.footer.copyright} onChange={(v) => setNested("footer", { copyright: v })} />
          </FieldGroup>
        )}

        {tab === "social" && (
          <FieldGroup title="روابط التواصل الاجتماعي" description="اتركها فارغة لإخفاء الأيقونة من الفوتر.">
            <TextField label="فيسبوك" dir="ltr" value={config.social.facebook ?? ""} onChange={(v) => setNested("social", { facebook: v })} />
            <TextField label="انستغرام" dir="ltr" value={config.social.instagram ?? ""} onChange={(v) => setNested("social", { instagram: v })} />
            <TextField label="تويتر / X" dir="ltr" value={config.social.twitter ?? ""} onChange={(v) => setNested("social", { twitter: v })} />
            <TextField label="سناب شات" dir="ltr" value={config.social.snapchat ?? ""} onChange={(v) => setNested("social", { snapchat: v })} />
            <TextField label="تيك توك" dir="ltr" value={config.social.tiktok ?? ""} onChange={(v) => setNested("social", { tiktok: v })} />
            <TextField label="يوتيوب" dir="ltr" value={config.social.youtube ?? ""} onChange={(v) => setNested("social", { youtube: v })} />
          </FieldGroup>
        )}
      </div>
    </div>
  );
}

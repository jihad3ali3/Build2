import { ShieldCheck } from "lucide-react";
import type { CameraTemplateConfig } from "../../../types";
import { buildTelLink, buildWhatsAppLink } from "../../../lib/links";
import { FacebookIcon, InstagramIcon, TwitterIcon, YoutubeIcon } from "../../../lib/socialIcons";

const SOCIAL_ICONS = [
  { key: "facebook" as const, Icon: FacebookIcon },
  { key: "instagram" as const, Icon: InstagramIcon },
  { key: "twitter" as const, Icon: TwitterIcon },
  { key: "youtube" as const, Icon: YoutubeIcon },
];

export default function Footer({ config }: { config: CameraTemplateConfig }) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[var(--dark)] pt-16 pb-8 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--primary)]/15 text-[var(--accent)]">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <span className="text-lg font-bold text-white">{config.siteName}</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed">{config.footer.about}</p>
            <div className="mt-5 flex gap-3">
              {SOCIAL_ICONS.filter((s) => config.social[s.key]).map(({ key, Icon }) => (
                <a
                  key={key}
                  href={config.social[key]}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wide text-white">روابط سريعة</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><a href="#home" className="hover:text-[var(--accent)]">الرئيسية</a></li>
              <li><a href="#about" className="hover:text-[var(--accent)]">من نحن</a></li>
              <li><a href="#services" className="hover:text-[var(--accent)]">خدماتنا</a></li>
              <li><a href="#gallery" className="hover:text-[var(--accent)]">معرض الأعمال</a></li>
              <li><a href="#contact" className="hover:text-[var(--accent)]">تواصل معنا</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wide text-white">خدماتنا</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {config.services.items.slice(0, 5).map((s) => (
                <li key={s.id}>{s.title}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wide text-white">تواصل معنا</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href={buildTelLink(config.phoneNumber)} className="hover:text-[var(--accent)]" dir="ltr">
                  {config.phoneNumber}
                </a>
              </li>
              <li>
                <a href={buildWhatsAppLink(config.whatsappNumber)} target="_blank" rel="noreferrer" className="hover:text-[var(--accent)]" dir="ltr">
                  {config.whatsappNumber}
                </a>
              </li>
              <li>{config.location.address}</li>
              <li>{config.location.city}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-sm">
          © {year} {config.siteName} - {config.footer.copyright}
        </div>
      </div>
    </footer>
  );
}

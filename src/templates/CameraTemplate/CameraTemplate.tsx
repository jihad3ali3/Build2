import type { CSSProperties } from "react";
import type { CameraTemplateConfig } from "../../types";
import Header from "./sections/Header";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Services from "./sections/Services";
import Features from "./sections/Features";
import Gallery from "./sections/Gallery";
import WorkingHoursLocation from "./sections/WorkingHoursLocation";
import ContactSection from "./sections/ContactSection";
import Footer from "./sections/Footer";
import FloatingWhatsApp from "../shared/FloatingWhatsApp";

export interface CameraTemplateProps {
  config: CameraTemplateConfig;
  /** When true, disables outbound navigation/anchors side effects that don't make sense inside an editor preview iframe (kept simple for now). */
  isPreview?: boolean;
}

/**
 * CameraTemplate — "قالب كاميرات المراقبة"
 * ---------------------------------------------------------------------------
 * A fully self-contained, reusable landing-page template. It receives ALL of
 * its content and branding through the `config` prop and never contains any
 * client-specific data itself. This is what makes it possible to spin up an
 * unlimited number of independent pages from the very same template.
 */
export default function CameraTemplate({ config }: CameraTemplateProps) {
  const themeStyle: CSSProperties & Record<string, string> = {
    "--primary": config.primaryColor,
    "--secondary": config.secondaryColor,
    "--accent": config.accentColor,
    "--dark": config.darkColor,
  };

  return (
    <div dir="rtl" lang="ar" style={themeStyle} className="font-[Tajawal,sans-serif] text-slate-800 antialiased">
      <Header config={config} />
      <main>
        <Hero config={config} />
        <About config={config} />
        <Services config={config} />
        <Features config={config} />
        <Gallery config={config} />
        <WorkingHoursLocation config={config} />
        <ContactSection config={config} />
      </main>
      <Footer config={config} />
      <FloatingWhatsApp
        whatsappNumber={config.whatsappNumber}
        message={`مرحباً ${config.siteName}، أرغب بالاستفسار عن خدماتكم`}
      />
    </div>
  );
}

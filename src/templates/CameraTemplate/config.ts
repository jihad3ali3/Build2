import type { CameraTemplateConfig } from "../../types";

function id(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
}

/**
 * The default configuration used whenever a new page is created from the
 * Camera template. Admins can override every single field from the editor;
 * changing this object only affects *newly created* pages, never existing
 * ones (each saved page owns a fully independent copy of this shape).
 */
export const cameraTemplateDefaultConfig: CameraTemplateConfig = {
  siteName: "شركة الحماية الذكية",
  tagline: "أنظمة مراقبة وحماية متكاملة",
  phoneNumber: "0500000000",
  whatsappNumber: "966500000000",

  primaryColor: "#0ea5e9",
  secondaryColor: "#0f172a",
  accentColor: "#22d3ee",
  darkColor: "#020617",

  hero: {
    badge: "الرواد في مجال المراقبة الأمنية",
    title: "حماية غير محدودة، براحة بال",
    highlight: "على مدار الساعة",
    description:
      "نقدم أحدث أنظمة كاميرات المراقبة والحماية الذكية لمنزلك أو منشأتك، بجودة عالية الدقة ومتابعة مستمرة من أي مكان وفي أي وقت.",
    image: "/images/camera-hero.jpg",
    ctaPrimary: "اطلب معاينة مجانية",
    ctaSecondary: "تواصل واتساب",
    stats: [
      { id: id("stat"), value: "+500", label: "عميل راضٍ" },
      { id: id("stat"), value: "+1200", label: "كاميرا تم تركيبها" },
      { id: id("stat"), value: "24/7", label: "دعم فني متواصل" },
      { id: id("stat"), value: "10+", label: "سنوات خبرة" },
    ],
  },

  about: {
    title: "من نحن",
    subtitle: "خبرة تمتد لأكثر من عشر سنوات",
    description:
      "نحن فريق متخصص في توريد وتركيب وصيانة أنظمة المراقبة الأمنية الحديثة، نخدم المنازل، المحلات التجارية، والمنشآت الكبرى بأعلى معايير الجودة والاحترافية، مع فريق فني مدرب على أحدث التقنيات العالمية.",
    image: "/images/camera-about.jpg",
    points: [
      { id: id("pt"), text: "فريق فني معتمد ومدرب" },
      { id: id("pt"), text: "أجهزة أصلية بضمان معتمد" },
      { id: id("pt"), text: "تركيب احترافي وسريع" },
      { id: id("pt"), text: "متابعة ودعم فني دائم" },
    ],
  },

  services: {
    title: "خدماتنا",
    subtitle: "حلول أمنية متكاملة تناسب جميع الاحتياجات",
    items: [
      {
        id: id("srv"),
        icon: "camera",
        title: "تركيب كاميرات المراقبة",
        description: "توريد وتركيب أحدث كاميرات المراقبة الداخلية والخارجية عالية الدقة.",
      },
      {
        id: id("srv"),
        icon: "cloud",
        title: "التخزين السحابي",
        description: "حفظ التسجيلات على السحابة والوصول إليها من أي جهاز وفي أي وقت.",
      },
      {
        id: id("srv"),
        icon: "smartphone",
        title: "مراقبة عن بعد",
        description: "متابعة كاميراتك مباشرة من تطبيق الجوال أينما كنت.",
      },
      {
        id: id("srv"),
        icon: "shield-check",
        title: "أنظمة الإنذار",
        description: "تركيب أنظمة إنذار ضد السرقة والحريق مرتبطة بنظام المراقبة.",
      },
      {
        id: id("srv"),
        icon: "server",
        title: "صيانة الأنظمة",
        description: "عقود صيانة دورية لضمان عمل جميع الأجهزة بأعلى كفاءة.",
      },
      {
        id: id("srv"),
        icon: "headphones",
        title: "دعم فني 24 ساعة",
        description: "فريق دعم فني جاهز لحل أي مشكلة على مدار الساعة.",
      },
    ],
  },

  features: {
    title: "لماذا تختارنا؟",
    subtitle: "مميزات تجعلنا الخيار الأول لعملائنا",
    items: [
      {
        id: id("ft"),
        icon: "eye",
        title: "رؤية ليلية واضحة",
        description: "كاميرات بتقنية الأشعة تحت الحمراء لرؤية ليلية عالية الوضوح.",
      },
      {
        id: id("ft"),
        icon: "zap",
        title: "استجابة سريعة",
        description: "تنبيهات فورية عند رصد أي حركة مشبوهة داخل النطاق المراقب.",
      },
      {
        id: id("ft"),
        icon: "lock",
        title: "حماية موثوقة",
        description: "تشفير كامل للبيانات والتسجيلات لضمان خصوصيتك التامة.",
      },
      {
        id: id("ft"),
        icon: "users",
        title: "فريق محترف",
        description: "فنيون معتمدون بخبرة طويلة في التركيب والصيانة.",
      },
    ],
  },

  gallery: {
    title: "معرض أعمالنا",
    subtitle: "لمحة من مشاريعنا وتركيباتنا السابقة",
    items: [
      { id: id("g"), image: "/images/camera-gallery-1.jpg", caption: "تركيب كاميرات داخلية" },
      { id: id("g"), image: "/images/camera-gallery-2.jpg", caption: "كاميرا خارجية بتقنية الرؤية الليلية" },
      { id: id("g"), image: "/images/camera-gallery-3.jpg", caption: "مراقبة عن طريق تطبيق الجوال" },
    ],
  },

  workingHours: [
    { id: id("wh"), day: "السبت - الأربعاء", hours: "9:00 صباحًا - 10:00 مساءً" },
    { id: id("wh"), day: "الخميس", hours: "9:00 صباحًا - 6:00 مساءً" },
    { id: id("wh"), day: "الجمعة", hours: "مغلق", closed: true },
  ],

  location: {
    address: "شارع الملك فهد، حي العليا",
    city: "الرياض، المملكة العربية السعودية",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3624.9!2d46.6753!3d24.7136!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDQyJzQ5LjAiTiA0NsKwNDAnNTEuMSJF!5e0!3m2!1sar!2ssa!4v1600000000000",
  },

  social: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    twitter: "https://twitter.com",
    snapchat: "https://snapchat.com",
    tiktok: "https://tiktok.com",
  },

  contact: {
    title: "تواصل معنا",
    subtitle: "نحن هنا للإجابة على جميع استفساراتك",
    formTitle: "أرسل لنا رسالة",
  },

  footer: {
    about: "شركة رائدة في مجال توريد وتركيب أنظمة المراقبة الأمنية الحديثة.",
    copyright: "جميع الحقوق محفوظة",
  },
};

export function createRepeatableItem(overrides?: Partial<CameraTemplateConfig["services"]["items"][number]>) {
  return {
    id: id("item"),
    icon: "camera" as const,
    title: "عنصر جديد",
    description: "وصف العنصر الجديد",
    ...overrides,
  };
}

export function createGalleryItem() {
  return { id: id("g"), image: "/images/camera-gallery-1.jpg", caption: "" };
}

export function createWorkingHour() {
  return { id: id("wh"), day: "يوم جديد", hours: "9:00 صباحًا - 5:00 مساءً" };
}

export function createStat() {
  return { id: id("stat"), value: "0", label: "إحصائية جديدة" };
}

export function createPoint() {
  return { id: id("pt"), text: "نقطة جديدة" };
}

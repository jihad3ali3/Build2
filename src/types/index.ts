// ============================================================================
// Core domain types
// ----------------------------------------------------------------------------
// These types describe the shape of the data used across the platform.
// They are intentionally storage-agnostic: whether the data comes from
// localStorage (current implementation) or a future REST/GraphQL API,
// the rest of the app (templates, editor, public renderer) never needs
// to change.
// ============================================================================

export type IconName =
  | "camera"
  | "shield"
  | "shield-check"
  | "video"
  | "eye"
  | "lock"
  | "wifi"
  | "bell"
  | "cloud"
  | "smartphone"
  | "moon"
  | "clock"
  | "map-pin"
  | "phone"
  | "check-circle"
  | "zap"
  | "server"
  | "users"
  | "star"
  | "headphones";

export interface RepeatableItem {
  id: string;
  icon: IconName;
  title: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  caption?: string;
}

export interface WorkingHourItem {
  id: string;
  day: string;
  hours: string;
  closed?: boolean;
}

export interface SocialLinks {
  facebook?: string;
  instagram?: string;
  twitter?: string;
  snapchat?: string;
  tiktok?: string;
  youtube?: string;
}

/** The full data structure needed by the Camera (CCTV) template. */
export interface CameraTemplateConfig {
  siteName: string;
  tagline: string;
  phoneNumber: string;
  whatsappNumber: string;

  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  darkColor: string;

  hero: {
    badge: string;
    title: string;
    highlight: string;
    description: string;
    image: string;
    ctaPrimary: string;
    ctaSecondary: string;
    stats: { id: string; value: string; label: string }[];
  };

  about: {
    title: string;
    subtitle: string;
    description: string;
    image: string;
    points: { id: string; text: string }[];
  };

  services: {
    title: string;
    subtitle: string;
    items: RepeatableItem[];
  };

  features: {
    title: string;
    subtitle: string;
    items: RepeatableItem[];
  };

  gallery: {
    title: string;
    subtitle: string;
    items: GalleryItem[];
  };

  workingHours: WorkingHourItem[];

  location: {
    address: string;
    city: string;
    mapEmbedUrl?: string;
  };

  social: SocialLinks;

  contact: {
    title: string;
    subtitle: string;
    formTitle: string;
  };

  footer: {
    about: string;
    copyright: string;
  };
}

/** Generic wrapper — every template's config type extends this pattern. */
export type TemplateConfigMap = {
  "camera-template": CameraTemplateConfig;
};

export type TemplateId = keyof TemplateConfigMap;

/** A saved, independent page instance created from a template. */
export interface SavedPage<T = unknown> {
  id: string;
  slug: string;
  templateId: TemplateId;
  pageName: string;
  createdAt: number;
  updatedAt: number;
  published: boolean;
  config: T;
}

export interface AdminSession {
  username: string;
  loggedInAt: number;
}

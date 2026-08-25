import type { ComponentType } from "react";
import type { CameraTemplateConfig, TemplateId } from "../types";
import CameraTemplate from "./CameraTemplate/CameraTemplate";
import { cameraTemplateDefaultConfig } from "./CameraTemplate/config";
import CameraTemplateEditor from "./CameraTemplate/CameraTemplateEditor";

/**
 * Generic template definition.
 * ---------------------------------------------------------------------------
 * Every template registered here plugs into the whole platform (template
 * gallery, "create new page" flow, live preview, editor, public renderer)
 * automatically. To add a brand-new template in the future:
 *
 *   1. Create `src/templates/<NewTemplate>/<NewTemplate>.tsx` (the design)
 *   2. Create `src/templates/<NewTemplate>/config.ts` (default config)
 *   3. Create `src/templates/<NewTemplate>/<NewTemplate>Editor.tsx` (admin form)
 *   4. Add one entry to the `templateRegistry` array below.
 *
 * No other file in the project needs to change.
 */
export interface TemplateDefinition<T = unknown> {
  id: TemplateId;
  name: string;
  description: string;
  category: string;
  thumbnail: string;
  defaultConfig: T;
  Component: ComponentType<{ config: T }>;
  Editor: ComponentType<{ config: T; onChange: (config: T) => void }>;
}

export const templateRegistry: TemplateDefinition<any>[] = [
  {
    id: "camera-template",
    name: "قالب كاميرات المراقبة",
    description: "صفحة تعريفية احترافية لشركات ومحلات كاميرات المراقبة والأنظمة الأمنية.",
    category: "أمن وحماية",
    thumbnail: "/images/camera-hero.jpg",
    defaultConfig: cameraTemplateDefaultConfig,
    Component: CameraTemplate,
    Editor: CameraTemplateEditor,
  },
];

export function getTemplateById(id: string): TemplateDefinition | undefined {
  return templateRegistry.find((t) => t.id === id);
}

export function cloneDefaultConfig<T>(templateId: string): T {
  const template = getTemplateById(templateId);
  if (!template) throw new Error(`Template not found: ${templateId}`);
  return JSON.parse(JSON.stringify(template.defaultConfig)) as T;
}

export type { CameraTemplateConfig };

// ============================================================================
// Pages repository
// ----------------------------------------------------------------------------
// Abstraction over "where saved pages live". Today it is backed by
// localStorage, but every method is async so that switching this file's
// internals to `fetch()` calls against a real backend later requires **no**
// changes anywhere else in the app (editor, dashboard, public renderer, etc.)
// ============================================================================

import type { SavedPage, TemplateId } from "../../types";
import { localStorageClient } from "./localStorageClient";

const PAGES_KEY = "pages";

function slugify(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[\u0600-\u06FF]/g, "") // strip Arabic (kept separately if needed)
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function readAll(): SavedPage[] {
  return localStorageClient.get<SavedPage[]>(PAGES_KEY, []);
}

function writeAll(pages: SavedPage[]): void {
  localStorageClient.set(PAGES_KEY, pages);
}

function generateId(): string {
  return `pg_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36)}`;
}

export const pagesRepository = {
  async getAll(): Promise<SavedPage[]> {
    return readAll().sort((a, b) => b.updatedAt - a.updatedAt);
  },

  async getById(id: string): Promise<SavedPage | undefined> {
    return readAll().find((p) => p.id === id);
  },

  async getBySlug(slug: string): Promise<SavedPage | undefined> {
    return readAll().find((p) => p.slug === slug);
  },

  async isSlugTaken(slug: string, excludeId?: string): Promise<boolean> {
    return readAll().some((p) => p.slug === slug && p.id !== excludeId);
  },

  async buildUniqueSlug(pageName: string, excludeId?: string): Promise<string> {
    const base = slugify(pageName) || "page";
    let candidate = base;
    let counter = 2;
    while (await this.isSlugTaken(candidate, excludeId)) {
      candidate = `${base}-${counter}`;
      counter += 1;
    }
    return candidate;
  },

  async create<T>(input: {
    templateId: TemplateId;
    pageName: string;
    config: T;
    slug?: string;
  }): Promise<SavedPage<T>> {
    const pages = readAll();
    const slug = input.slug ?? (await this.buildUniqueSlug(input.pageName));
    const now = Date.now();
    const newPage: SavedPage<T> = {
      id: generateId(),
      slug,
      templateId: input.templateId,
      pageName: input.pageName,
      createdAt: now,
      updatedAt: now,
      published: true,
      config: input.config,
    };
    pages.push(newPage as unknown as SavedPage);
    writeAll(pages);
    return newPage;
  },

  async update<T>(id: string, patch: Partial<Omit<SavedPage<T>, "id" | "createdAt">>): Promise<SavedPage<T> | undefined> {
    const pages = readAll();
    const idx = pages.findIndex((p) => p.id === id);
    if (idx === -1) return undefined;
    const updated = {
      ...pages[idx],
      ...patch,
      updatedAt: Date.now(),
    } as SavedPage;
    pages[idx] = updated;
    writeAll(pages);
    return updated as unknown as SavedPage<T>;
  },

  async remove(id: string): Promise<void> {
    writeAll(readAll().filter((p) => p.id !== id));
  },

  async duplicate(id: string): Promise<SavedPage | undefined> {
    const page = readAll().find((p) => p.id === id);
    if (!page) return undefined;
    const pageName = `${page.pageName} - نسخة`;
    return this.create({
      templateId: page.templateId,
      pageName,
      config: JSON.parse(JSON.stringify(page.config)),
    });
  },
};

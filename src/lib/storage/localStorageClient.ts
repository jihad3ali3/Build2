// ============================================================================
// Low level localStorage helper.
// Centralising get/set/remove here means that IF the project later moves to
// IndexedDB or a real backend API, only this file (and the repositories that
// use it) need to change — templates & UI components stay untouched.
// ============================================================================

const NAMESPACE = "landing_platform";

function key(name: string) {
  return `${NAMESPACE}:${name}`;
}

export const localStorageClient = {
  get<T>(name: string, fallback: T): T {
    try {
      const raw = window.localStorage.getItem(key(name));
      if (!raw) return fallback;
      return JSON.parse(raw) as T;
    } catch {
      return fallback;
    }
  },
  set<T>(name: string, value: T): void {
    try {
      window.localStorage.setItem(key(name), JSON.stringify(value));
    } catch {
      // Storage might be unavailable (private mode, quota, etc.) — fail silently.
    }
  },
  remove(name: string): void {
    window.localStorage.removeItem(key(name));
  },
};

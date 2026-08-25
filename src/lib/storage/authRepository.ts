// ============================================================================
// Auth repository (demo-grade, frontend only)
// ----------------------------------------------------------------------------
// NOTE: This is a client-side only authentication flow meant for the current
// "no backend" phase of the project. It is NOT secure (credentials live in
// localStorage) and must be replaced with a real authentication service
// (JWT / sessions / OAuth, etc.) before handling real users or sensitive
// data. The `authRepository` API surface below is written so that swapping
// the implementation for real network calls later needs no changes in the
// UI layer (LoginPage, AuthContext, ProtectedRoute).
// ============================================================================

import type { AdminSession } from "../../types";
import { localStorageClient } from "./localStorageClient";

const CREDENTIALS_KEY = "admin_credentials";
const SESSION_KEY = "admin_session";

const DEFAULT_CREDENTIALS = { username: "admin", password: "admin123" };

function readCredentials() {
  return localStorageClient.get(CREDENTIALS_KEY, DEFAULT_CREDENTIALS);
}

export const authRepository = {
  async login(username: string, password: string): Promise<AdminSession | null> {
    const creds = readCredentials();
    if (username.trim() === creds.username && password === creds.password) {
      const session: AdminSession = { username, loggedInAt: Date.now() };
      localStorageClient.set(SESSION_KEY, session);
      return session;
    }
    return null;
  },

  async logout(): Promise<void> {
    localStorageClient.remove(SESSION_KEY);
  },

  async getSession(): Promise<AdminSession | null> {
    return localStorageClient.get<AdminSession | null>(SESSION_KEY, null);
  },

  async updateCredentials(username: string, password: string): Promise<void> {
    localStorageClient.set(CREDENTIALS_KEY, { username, password });
  },

  getDefaultCredentials() {
    return DEFAULT_CREDENTIALS;
  },
};

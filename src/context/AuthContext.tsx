import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { AdminSession } from "../types";
import { authRepository } from "../lib/storage/authRepository";

interface AuthContextValue {
  session: AdminSession | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AdminSession | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    authRepository.getSession().then((s) => {
      setSession(s);
      setLoading(false);
    });
  }, []);

  async function login(username: string, password: string) {
    const s = await authRepository.login(username, password);
    setSession(s);
    return !!s;
  }

  async function logout() {
    await authRepository.logout();
    setSession(null);
  }

  return <AuthContext.Provider value={{ session, loading, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

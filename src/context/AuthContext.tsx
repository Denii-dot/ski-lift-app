"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  loginApi,
  quickLoginApi,
  registerApi,
  type RegisterInput,
  type RegisterResult,
} from "@/lib/api/auth";
import type { User, UserRole } from "@/types/user";

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  isReady: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (input: RegisterInput) => Promise<RegisterResult>;
  quickLogin: (role: UserRole) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const STORAGE_KEY = "ski-lift-ticket-auth";

function readStoredUser(): User | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
}

function persistUser(user: User | null) {
  if (typeof window === "undefined") return;
  if (user) {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  } else {
    sessionStorage.removeItem(STORAGE_KEY);
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setUser(readStoredUser());
    setIsReady(true);
  }, []);

  const setUserAndPersist = useCallback((next: User | null) => {
    setUser(next);
    persistUser(next);
  }, []);

  const login = useCallback(
    async (email: string, password: string) => {
      try {
        const authenticated = await loginApi(email, password);
        setUserAndPersist(authenticated);
        return true;
      } catch {
        return false;
      }
    },
    [setUserAndPersist]
  );

  const register = useCallback(
    async (input: RegisterInput): Promise<RegisterResult> => {
      const result = await registerApi(input);
      if (result.ok) {
        setUserAndPersist(result.user);
      }
      return result;
    },
    [setUserAndPersist]
  );

  const quickLogin = useCallback(
    async (role: UserRole) => {
      const authenticated = await quickLoginApi(role);
      setUserAndPersist(authenticated);
    },
    [setUserAndPersist]
  );

  const logout = useCallback(() => {
    setUserAndPersist(null);
  }, [setUserAndPersist]);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: user !== null,
      isReady,
      login,
      register,
      quickLogin,
      logout,
    }),
    [user, isReady, login, register, quickLogin, logout]
  );

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}

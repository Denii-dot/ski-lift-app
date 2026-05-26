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
  findRegisteredUserByEmail,
  registerMockUser,
  type RegisterInput,
  type RegisterResult,
} from "@/lib/mock/registration";
import {
  authenticateMockUser,
  getMockUserByRole,
  type MockUser,
  type UserRole,
} from "@/lib/mock/users";

interface AuthContextValue {
  user: MockUser | null;
  isAuthenticated: boolean;
  isReady: boolean;
  login: (email: string, password: string) => boolean;
  register: (input: RegisterInput) => RegisterResult;
  quickLogin: (role: UserRole) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const STORAGE_KEY = "ski-lift-ticket-auth";

function readStoredUser(): MockUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as MockUser;
  } catch {
    return null;
  }
}

function persistUser(user: MockUser | null) {
  if (typeof window === "undefined") return;
  if (user) {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  } else {
    sessionStorage.removeItem(STORAGE_KEY);
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<MockUser | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setUser(readStoredUser());
    setIsReady(true);
  }, []);

  const setUserAndPersist = useCallback((next: MockUser | null) => {
    setUser(next);
    persistUser(next);
  }, []);

  const login = useCallback(
    (email: string, _password: string) => {
      const authenticated =
        authenticateMockUser(email) ?? findRegisteredUserByEmail(email);
      if (!authenticated) return false;
      setUserAndPersist(authenticated);
      return true;
    },
    [setUserAndPersist]
  );

  const register = useCallback(
    (input: RegisterInput): RegisterResult => {
      const result = registerMockUser(input);
      if (!result.ok) return result;
      setUserAndPersist(result.user);
      return result;
    },
    [setUserAndPersist]
  );

  const quickLogin = useCallback(
    (role: UserRole) => {
      setUserAndPersist(getMockUserByRole(role));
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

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
import { translate, translateList } from "@/i18n/translate";
import type { Locale } from "@/i18n/translations";

interface LocaleContextValue {
  locale: Locale;
  isReady: boolean;
  setLocale: (locale: Locale) => void;
  t: (key: string, params?: Record<string, string>) => string;
  tList: (key: string) => string[];
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

const STORAGE_KEY = "ski-lift-ticket-locale";

function readStoredLocale(): Locale {
  if (typeof window === "undefined") return "pl";
  try {
    return localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "pl";
  } catch {
    return "pl";
  }
}

function persistLocale(locale: Locale) {
  try {
    localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // ignore quota / private mode
  }
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("pl");
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const stored = readStoredLocale();
    setLocaleState(stored);
    if (typeof document !== "undefined") {
      document.documentElement.lang = stored;
    }
    setIsReady(true);
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    persistLocale(next);
    if (typeof document !== "undefined") {
      document.documentElement.lang = next;
    }
  }, []);

  const t = useCallback(
    (key: string, params?: Record<string, string>) =>
      translate(locale, key, params),
    [locale]
  );

  const tList = useCallback(
    (key: string) => translateList(locale, key),
    [locale]
  );

  const value = useMemo(
    () => ({ locale, isReady, setLocale, t, tList }),
    [locale, isReady, setLocale, t, tList]
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error("useLocale must be used within LocaleProvider");
  }
  return ctx;
}

import { flatTranslationLists, flatTranslations } from "./flatten";
import type { Locale } from "./translations";

export function translate(
  locale: Locale,
  key: string,
  params?: Record<string, string>
): string {
  const dict = flatTranslations[locale] ?? flatTranslations.pl;
  const fallback = flatTranslations.pl[key];
  const text = dict[key] ?? fallback ?? key;

  if (!params) return text;

  return Object.entries(params).reduce(
    (result, [param, value]) => result.replace(`{${param}}`, value),
    text
  );
}

export function translateList(locale: Locale, key: string): string[] {
  const dict = flatTranslationLists[locale] ?? flatTranslationLists.pl;
  return dict[key] ?? flatTranslationLists.pl[key] ?? [];
}

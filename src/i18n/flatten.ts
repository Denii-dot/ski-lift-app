import { translations, type Locale } from "./translations";

function flattenStrings(
  obj: unknown,
  prefix = ""
): Record<string, string> {
  const out: Record<string, string> = {};
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) return out;

  for (const [key, value] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === "string") {
      out[path] = value;
    } else if (value && typeof value === "object" && !Array.isArray(value)) {
      Object.assign(out, flattenStrings(value, path));
    }
  }

  return out;
}

function flattenArrays(
  obj: unknown,
  prefix = ""
): Record<string, string[]> {
  const out: Record<string, string[]> = {};
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) return out;

  for (const [key, value] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (Array.isArray(value) && value.every((v) => typeof v === "string")) {
      out[path] = value as string[];
    } else if (value && typeof value === "object" && !Array.isArray(value)) {
      Object.assign(out, flattenArrays(value, path));
    }
  }

  return out;
}

export const flatTranslations: Record<Locale, Record<string, string>> = {
  pl: flattenStrings(translations.pl),
  en: flattenStrings(translations.en),
};

export const flatTranslationLists: Record<Locale, Record<string, string[]>> = {
  pl: flattenArrays(translations.pl),
  en: flattenArrays(translations.en),
};

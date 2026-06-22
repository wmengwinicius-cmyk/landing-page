export const locales = ["pt", "en", "es"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "pt";

export const localeMeta: Record<Locale, { label: string; htmlLang: string }> = {
  pt: { label: "Português", htmlLang: "pt-BR" },
  en: { label: "English", htmlLang: "en-US" },
  es: { label: "Español", htmlLang: "es-ES" },
};

export const STORAGE_KEY = "summit-visa-locale";

export function isLocale(value: string | null | undefined): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

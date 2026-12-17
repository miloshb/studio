// src/data/i18n.ts
/*
 * Detects the correct layout locale given an Astro URL pathname.
 * Localization functions and type definitions.
 */
import type { RouteKey, RouteField, PageInfo } from "./routes.ts"
import { ROUTES } from "./routes.ts"

/**
 * Fully supported website lanugages (first listed is primary/default)
 */
export const LANGS = ["en", "de"] as const;
export const INTERNAL_LANGS = ["hr"] as const; // Languages for internal use - added here without publishing
export const DEFAULT_LANG = LANGS[0];
export const ALL_LANGS = [...LANGS, ...INTERNAL_LANGS] as const;
// Locale data types
export type DefaultLang = typeof DEFAULT_LANG;
export type PublicLanguage = typeof LANGS[number];
export type Language = typeof ALL_LANGS[number];

const LOCALES = ["en-GB", "en-US", "de-DE", "hr-HR"] as const;
export const DEFAULT_LOCALE = LOCALES[0];
/**
 * Supported locales for content formatting
 */
export type SupportedLocale = typeof LOCALES[number];
// Must be a simple string or have the default locale string specified with other locales optional
export type LocalizedString = string |
  (Record<DefaultLang, string>
    & Partial<Record<Exclude<Language, DefaultLang>, string>>);
// Unlike LocalizedString, LangString requires all supported languages to be defined
export type LangString = (Record<PublicLanguage, string>
  & Partial<Record<Exclude<Language, PublicLanguage>, string>>);

export interface LocalizedListItem {
  text: LocalizedString;
  listType?: "ul" | "ol" | "h3" | "h2" | "h1" | "br"; // Defaults to "ul" if omitted
  children?: LocalizedList[];
};
/**
 * Localized list of strings. Can be nested for multiple levels (or just a single localized string).
 */
export type LocalizedList = LocalizedString | LocalizedListItem;
export function isLocalizedString(val: LocalizedList | undefined): val is LocalizedString {
  return (
    val !== undefined &&
    (typeof val === "string" || !("text" in val))
  );
};

// Map language codes to valid BCP 47 locale strings for strict browser internationalization engines
export const langToLocale: Record<Language, SupportedLocale> = {
  en: "en-GB",
  de: "de-DE",
  hr: "hr-HR",
} as const;
// Note: en-GB adds 'US' in front of '$', so using en-US for currency locale.
const currencyLocale: Record<Language, SupportedLocale> = {
  ...langToLocale,
  en: "en-US",
} as const;
// Map locale strings to language codes
const localeToLang: Record<SupportedLocale, Language> = {
  "en-US": "en",
  "de-DE": "de",
  "en-GB": "en",
  "hr-HR": "hr",
} as const;
// Convert SupportedLocale (e.g. 'de-DE') to Language ('de') if needed
function toLang(l: Language | SupportedLocale): Language {
  return (l in localeToLang)
    ? localeToLang[l as SupportedLocale]
    : (l as Language);
};

// Helper to resolve localized text with fallback to default locale
/**
 * Resolves localized text with fallback to the default locale.
 * @param text Localized text or string to resolve
 * @param locale Language or supported locale to use
 * @returns Localized string, or an empty string if no text is provided.
 */
export function toLocaleString(
    text: LocalizedString | undefined,
    locale: PublicLanguage | SupportedLocale,
  ): string {
  if (!text) return "";
  if (typeof text === "string") return text;
  return text[toLang(locale)] || text[DEFAULT_LANG] || "";
};

export function getLocalizedPageInfo(
    key: RouteKey,
    locale: PublicLanguage | SupportedLocale = DEFAULT_LANG,
  ): PageInfo {
    const page = ROUTES[key];
    const localized = Object.fromEntries(
      (Object.keys(page) as RouteField[]).map((f) => [
        f,
        toLocaleString(page[f], locale),
      ]),
    ) as Record<RouteField, string>;

    return {
      ...localized,
      id: key,
    };
};

/**
 * Detects the supported locale from an Astro URL pathname. Note: en-GB adds 'US' in front of '$', so using en-US for currency locale.
 * @param url URL to inspect
 * @returns Supported currency locale for the URL
 */
export function getCurrencyLocaleFromUrl(url: URL): SupportedLocale {
  const lang = url.pathname.split("/")[1];
  return Object.keys(currencyLocale).includes(lang) ?
    currencyLocale[lang as Language] : currencyLocale[DEFAULT_LANG];
};

// Duration helper
// < 45 → treat as hours
// >= 45 → treat as minutes
/**
 * Format duration as hours or minutes based on the value and locale.
 * @param value Duration in hours for values below 45, otherwise in minutes
 * @param locale Supported locale to use for formatting
 * @returns Formatted duration string (empty string if value <=0)
 */
export function formatDuration(value: number = 0, locale: Language | SupportedLocale) {
  if (value <= 0) return "";
  const isHours = value < 45;
  const label = durationLabel[toLang(locale)];
  return `${value}${isHours ? label.h : label.m}`;
};

const durationLabel: Record<Language, { h: string; m: string }> = {
  en: {
    h: " hours",
    m: " minutes",
  },
  de: {
    h: " Stunden",
    m: " Minuten",
  },
  hr: {
    h: "h",
    m: " min",
  },
};

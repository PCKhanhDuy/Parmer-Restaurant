import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { setDateLocale } from "./utils";

/**
 * Bilingual layer — EN / VI.
 *
 * There is no key lookup and no dictionary file to keep in sync. Every
 * translatable value is written as `{ en, vi }` right beside the thing it
 * describes, and `t()` resolves it against the active locale. A plain string
 * passes through untouched, so anything not yet translated still renders.
 */

export const LOCALES = {
  en: { label: "EN", name: "English", htmlLang: "en", ogLocale: "en_US", dateTag: "en-GB" },
  vi: { label: "VI", name: "Tiếng Việt", htmlLang: "vi", ogLocale: "vi_VN", dateTag: "vi-VN" },
};

export const DEFAULT_LOCALE = "en";
const STORAGE_KEY = "parmer.locale";

/** Resolves a `{ en, vi }` pair — or any plain value — for one locale. */
export function pick(value, locale) {
  if (value === null || value === undefined) return value;
  if (typeof value !== "object" || Array.isArray(value)) return value;
  if ("en" in value || "vi" in value) return value[locale] ?? value.en ?? value.vi;
  return value;
}

function resolveInitial() {
  if (typeof window === "undefined") return DEFAULT_LOCALE;

  // A shared link wins, so /menu?lang=vi always opens in Vietnamese.
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  if (fromUrl && LOCALES[fromUrl]) return fromUrl;

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored && LOCALES[stored]) return stored;
  } catch {
    /* private mode — fall through to the browser preference */
  }

  const preferred = window.navigator?.language ?? "";
  return preferred.toLowerCase().startsWith("vi") ? "vi" : DEFAULT_LOCALE;
}

const I18nContext = createContext(null);

export function I18nProvider({ children }) {
  const [locale, setLocale] = useState(resolveInitial);

  // Set during render, not in the effect: the formatters are plain functions,
  // so a first paint in Vietnamese would otherwise print English dates until
  // something happened to re-render. Writing a derived constant is idempotent.
  setDateLocale(LOCALES[locale].dateTag);

  useEffect(() => {
    document.documentElement.lang = LOCALES[locale].htmlLang;
    try {
      window.localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      /* nothing to do — the choice simply will not persist */
    }
  }, [locale]);

  const t = useCallback((value) => pick(value, locale), [locale]);

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      toggle: () => setLocale((current) => (current === "en" ? "vi" : "en")),
      t,
      isVi: locale === "vi",
      dateTag: LOCALES[locale].dateTag,
      ogLocale: LOCALES[locale].ogLocale,
    }),
    [locale, t]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) throw new Error("useI18n must be used inside <I18nProvider>");
  return context;
}

/** Shorthand for components that only need the resolver. */
export function useT() {
  return useI18n().t;
}

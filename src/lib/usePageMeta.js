import { useEffect } from "react";
import { origin, site } from "../data/site";
import { useI18n } from "./i18n";

/**
 * Route-level <head> management, without pulling in a helmet library.
 *
 * Every tag it writes is marked `data-managed`, so switching routes replaces
 * the previous route's tags rather than piling new ones on top.
 */

function upsert(selector, create) {
  let tag = document.head.querySelector(selector);
  if (!tag) {
    tag = create();
    tag.setAttribute("data-managed", "");
    document.head.appendChild(tag);
  }
  return tag;
}

function meta(attr, key, content) {
  if (!content) return;
  const tag = upsert(`meta[${attr}="${key}"]`, () => {
    const el = document.createElement("meta");
    el.setAttribute(attr, key);
    return el;
  });
  tag.setAttribute("content", content);
}

export function usePageMeta(title, description, options = {}) {
  const { image, path, type = "website", jsonLd } = options;
  const { ogLocale } = useI18n();
  // Callers pass a fresh object literal every render, so depend on the
  // serialised form rather than the identity.
  const jsonLdString = jsonLd ? JSON.stringify(jsonLd) : null;

  useEffect(() => {
    const url = path ? `${origin}${path}` : undefined;

    if (title) document.title = title;
    meta("name", "description", description);

    // Open Graph / Twitter — what a link preview in Zalo, Messenger or Slack reads.
    meta("property", "og:site_name", site.fullName);
    meta("property", "og:title", title);
    meta("property", "og:description", description);
    meta("property", "og:type", type);
    meta("property", "og:url", url);
    meta("property", "og:image", image);
    meta("property", "og:locale", ogLocale);
    meta("name", "twitter:card", image ? "summary_large_image" : "summary");
    meta("name", "twitter:title", title);
    meta("name", "twitter:description", description);
    meta("name", "twitter:image", image);

    if (url) {
      const link = upsert('link[rel="canonical"]', () => {
        const el = document.createElement("link");
        el.setAttribute("rel", "canonical");
        return el;
      });
      link.setAttribute("href", url);

      // Language is chosen client-side, so the only stable address a crawler
      // can be pointed at for the other language is the ?lang= form.
      const alternates = [
        ["en", `${url}?lang=en`],
        ["vi", `${url}?lang=vi`],
        ["x-default", url],
      ];
      alternates.forEach(([hreflang, href]) => {
        const tag = upsert(`link[rel="alternate"][hreflang="${hreflang}"]`, () => {
          const el = document.createElement("link");
          el.setAttribute("rel", "alternate");
          el.setAttribute("hreflang", hreflang);
          return el;
        });
        tag.setAttribute("href", href);
      });
    }

    // Structured data is per-route, so the previous route's block goes first.
    document.head.querySelectorAll("script[data-managed-jsonld]").forEach((el) => el.remove());
    if (jsonLdString) {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-managed-jsonld", "");
      script.textContent = jsonLdString;
      document.head.appendChild(script);
    }
  }, [title, description, image, path, type, jsonLdString, ogLocale]);
}

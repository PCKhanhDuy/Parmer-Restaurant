import { img, origin, site } from "../data/site";
import { pick } from "./i18n";

/**
 * schema.org payloads. Google reads these to build the rich result for a
 * restaurant — hours, price range, reservation action, menu.
 *
 * Every builder takes a locale, because the source data is bilingual and
 * structured data must be flat strings in the language of the page.
 */

// "Tuesday — Thursday" -> ["Tuesday","Wednesday","Thursday"]. Only the English
// spelling is parsed: schema.org dayOfWeek values are English by definition.
const WEEK = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

function expandDays(label) {
  const [from, to] = label.split("—").map((part) => part.trim());
  if (!to) return [from];
  const start = WEEK.indexOf(from);
  const end = WEEK.indexOf(to);
  if (start < 0 || end < 0) return [from];
  return WEEK.slice(start, end + 1);
}

function openingHours() {
  return site.hours
    .filter((entry) => pick(entry.service, "en") !== "Closed")
    .flatMap((entry) =>
      // "11:30 — 14:30 · 18:00 — 00:00" is two separate service windows.
      entry.time.split("·").map((window) => {
        const [opens, closes] = window.split("—").map((part) => part.trim());
        return {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: expandDays(pick(entry.days, "en")),
          opens,
          closes,
        };
      })
    );
}

export function restaurantSchema(locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${origin}/#restaurant`,
    name: site.fullName,
    description: pick(site.intro, locale),
    url: origin,
    image: [img.heroRoom, img.diningRoom, img.dishBeef],
    telephone: site.contact.phone,
    email: site.contact.reservations,
    priceRange: "$$$$",
    servesCuisine: ["Vietnamese", "French", "Contemporary"],
    currenciesAccepted: "VND",
    paymentAccepted: "Cash, Credit Card",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.line1,
      addressLocality: "Ho Chi Minh City",
      addressRegion: "District 1",
      addressCountry: "VN",
    },
    geo: { "@type": "GeoCoordinates", latitude: 10.7743, longitude: 106.7038 },
    openingHoursSpecification: openingHours(),
    acceptsReservations: `${origin}/reservations`,
    hasMenu: `${origin}/menu`,
    sameAs: site.social.map((channel) => channel.href),
    potentialAction: {
      "@type": "ReserveAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${origin}/reservations`,
        inLanguage: locale,
        actionPlatform: [
          "http://schema.org/DesktopWebPlatform",
          "http://schema.org/MobileWebPlatform",
        ],
      },
      result: { "@type": "FoodEstablishmentReservation", name: "Table reservation" },
    },
  };
}

export function menuSchema(categories, tasting, locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: `The card at ${site.fullName}`,
    url: `${origin}/menu`,
    inLanguage: locale,
    hasMenuSection: [
      ...(tasting
        ? [
            {
              "@type": "MenuSection",
              name: pick(tasting.name, locale),
              description: pick(tasting.description, locale),
              offers: {
                "@type": "Offer",
                price: tasting.price * 1000,
                priceCurrency: "VND",
              },
            },
          ]
        : []),
      ...categories.map((category) => ({
        "@type": "MenuSection",
        name: pick(category.name, locale),
        description: pick(category.description, locale),
        hasMenuItem: category.items.map((item) => ({
          "@type": "MenuItem",
          name: pick(item.name, locale),
          description: pick(item.description, locale),
          offers: {
            "@type": "Offer",
            price: item.price * 1000,
            priceCurrency: "VND",
          },
        })),
      })),
    ],
  };
}

export function faqSchema(entries, locale) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: entries.map((entry) => ({
      "@type": "Question",
      name: pick(entry.q, locale),
      acceptedAnswer: { "@type": "Answer", text: pick(entry.a, locale) },
    })),
  };
}

export function breadcrumbSchema(trail, locale) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: pick(entry.name, locale),
      item: `${origin}${entry.path}`,
    })),
  };
}

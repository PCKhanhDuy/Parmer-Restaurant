import { img, origin, site } from "../data/site";

/**
 * schema.org payloads. Google reads these to build the rich result for a
 * restaurant — hours, price range, reservation action, menu.
 *
 * Keep them driven off src/data so the markup can never drift from the copy.
 */

// "Tuesday — Thursday" -> ["Tuesday","Wednesday","Thursday"]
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
    .filter((entry) => entry.service !== "Closed")
    .flatMap((entry) =>
      // "11:30 — 14:30 · 18:00 — 00:00" is two separate service windows.
      entry.time.split("·").map((window) => {
        const [opens, closes] = window.split("—").map((part) => part.trim());
        return {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: expandDays(entry.days),
          opens,
          closes,
        };
      })
    );
}

export const restaurantSchema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": `${origin}/#restaurant`,
  name: site.fullName,
  description: site.intro,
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
      inLanguage: "en",
      actionPlatform: [
        "http://schema.org/DesktopWebPlatform",
        "http://schema.org/MobileWebPlatform",
      ],
    },
    result: { "@type": "FoodEstablishmentReservation", name: "Table reservation" },
  },
};

export function menuSchema(categories, tasting) {
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: `The card at ${site.fullName}`,
    url: `${origin}/menu`,
    inLanguage: "en",
    hasMenuSection: [
      ...(tasting
        ? [
            {
              "@type": "MenuSection",
              name: tasting.name,
              description: tasting.description,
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
        name: category.name,
        description: category.description,
        hasMenuItem: category.items.map((item) => ({
          "@type": "MenuItem",
          name: item.name,
          description: item.description,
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

export function faqSchema(entries) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: entries.map((entry) => ({
      "@type": "Question",
      name: entry.q,
      acceptedAnswer: { "@type": "Answer", text: entry.a },
    })),
  };
}

export function breadcrumbSchema(trail) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      item: `${origin}${entry.path}`,
    })),
  };
}

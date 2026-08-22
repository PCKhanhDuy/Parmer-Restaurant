// Single source of truth for brand facts.
//
// Anything a reader sees is written as { en, vi } and resolved by `t()` from
// src/lib/i18n.jsx. Plain strings (phone numbers, prices, proper nouns) stay
// as they are — `t()` passes them straight through.

export const site = {
  name: "Parmer",
  fullName: "Parmer Restaurants",
  established: 2014,

  tagline: {
    en: "Modern fine dining, Saigon",
    vi: "Fine dining đương đại, Sài Gòn",
  },

  intro: {
    en: "A forty-eight seat dining room where Vietnamese produce is treated with French discipline — and nothing leaves the pass that the kitchen would not eat itself.",
    vi: "Bốn mươi tám chỗ ngồi, nơi nguyên liệu Việt được xử lý bằng kỷ luật Pháp — và không món nào rời bếp nếu chính người nấu không muốn ăn nó.",
  },

  address: {
    line1: "17 Đ. Nguyễn Huệ, Bến Nghé",
    line2: {
      en: "District 1, Hồ Chí Minh City",
      vi: "Quận 1, TP. Hồ Chí Minh",
    },
    country: { en: "Việt Nam", vi: "Việt Nam" },
    mapsQuery: "17 Nguyen Hue, District 1, Ho Chi Minh City",
  },

  contact: {
    phone: "+84 28 3822 4160",
    phoneHref: "+842838224160",
    reservations: "reserve@parmer.restaurant",
    press: "press@parmer.restaurant",
  },

  hours: [
    {
      days: { en: "Tuesday — Thursday", vi: "Thứ Ba — Thứ Năm" },
      service: { en: "Dinner", vi: "Bữa tối" },
      time: "18:00 — 23:00",
    },
    {
      days: { en: "Friday — Saturday", vi: "Thứ Sáu — Thứ Bảy" },
      service: { en: "Lunch & Dinner", vi: "Bữa trưa & bữa tối" },
      time: "11:30 — 14:30 · 18:00 — 00:00",
    },
    {
      days: { en: "Sunday", vi: "Chủ Nhật" },
      service: { en: "Long Lunch", vi: "Bữa trưa dài" },
      time: "11:30 — 16:00",
    },
    {
      days: { en: "Monday", vi: "Thứ Hai" },
      service: { en: "Closed", vi: "Nghỉ" },
      time: "—",
    },
  ],

  social: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Facebook", href: "https://facebook.com" },
    { label: "Pinterest", href: "https://pinterest.com" },
  ],

  stats: [
    { value: "2014", label: { en: "Opened", vi: "Khai trương" } },
    { value: "48", label: { en: "Seats", vi: "Chỗ ngồi" } },
    { value: "7", label: { en: "Courses", vi: "Món" } },
    { value: "320", label: { en: "Labels", vi: "Nhãn rượu" } },
  ],

  press: [
    "The Michelin Guide",
    "Condé Nast Traveler",
    "Asia's 50 Best",
    "Saigoneer",
    "Monocle",
  ],
};

export const nav = [
  { label: { en: "Menu", vi: "Thực đơn" }, to: "/menu" },
  { label: { en: "Private Dining", vi: "Tiệc riêng" }, to: "/private-dining" },
  { label: { en: "Gallery", vi: "Hình ảnh" }, to: "/gallery" },
  { label: { en: "Our Story", vi: "Câu chuyện" }, to: "/story" },
  { label: { en: "Contact", vi: "Liên hệ" }, to: "/contact" },
];

// Canonical origin — used by the sitemap, JSON-LD and og:url. Change once here
// when the real domain is pointed at the build.
export const origin = "https://parmer.restaurant";

function u(id, width = 1400) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`;
}

export const img = {
  // Placeholder photography, every URL eyeballed and load-checked. Swapping in
  // real shots is a one-file change — nothing else references a URL directly.
  heroRoom: u("1590846406792-0adc7f938f1d", 2000),
  diningRoom: u("1517248135467-4c7edcad34c4"),
  diningRoomWarm: u("1552566626-52f8b828add9"),
  salon: u("1550966871-3ed3cdb5ed0c"),
  counter: u("1521017432531-fbd92d768814"),
  tableSetting: u("1414235077428-338989a2e8c0"),
  bar: u("1470337458703-46ad1756a187"),

  chef: u("1581299894007-aaa50297cf16"),
  sommelier: u("1544005313-94ddf0286df2"),
  pastryChef: u("1622021142947-da7dedc7c39a"),
  chefPlating: u("1577219491135-ce391730fb2c"),

  cellar: u("1516594915697-87eb3b1c14ea"),
  cellarTable: u("1510812431401-41d2bd2722f3"),
  wine: u("1506377247377-2a5b3b417ebb"),

  dishScallop: u("1467003909585-2f8a72700288"),
  dishBeef: u("1544025162-d76694265947"),
  dishGreens: u("1533777324565-a040eb52facd"),
  dishDessert: u("1551024506-0bccd828d307"),
  dishBread: u("1509440159596-0249088772ff"),
  dishPork: u("1504674900247-0877df9cc836"),
  dishRice: u("1512058564366-18510be2db19"),
};

// The private salon and the "private room" are the same space.
img.privateRoom = img.salon;

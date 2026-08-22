// Single source of truth for brand facts. Anything shown in more than one
// place lives here so a copy change never means hunting through components.

export const site = {
  name: "Parmer",
  fullName: "Parmer Restaurants",
  tagline: "Modern fine dining, Saigon",
  established: 2014,
  intro:
    "A forty-eight seat dining room where Vietnamese produce is treated with French discipline — and nothing leaves the pass that the kitchen would not eat itself.",

  address: {
    line1: "17 Ð. Nguyễn Huệ, Bến Nghé",
    line2: "District 1, Hồ Chí Minh City",
    country: "Việt Nam",
    mapsQuery: "17 Nguyen Hue, District 1, Ho Chi Minh City",
  },

  contact: {
    phone: "+84 28 3822 4160",
    phoneHref: "+842838224160",
    reservations: "reserve@parmer.restaurant",
    press: "press@parmer.restaurant",
  },

  hours: [
    { days: "Tuesday — Thursday", service: "Dinner", time: "18:00 — 23:00" },
    { days: "Friday — Saturday", service: "Lunch & Dinner", time: "11:30 — 14:30 · 18:00 — 00:00" },
    { days: "Sunday", service: "Long Lunch", time: "11:30 — 16:00" },
    { days: "Monday", service: "Closed", time: "—" },
  ],

  social: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Facebook", href: "https://facebook.com" },
    { label: "Pinterest", href: "https://pinterest.com" },
  ],

  stats: [
    { value: "2014", label: "Opened" },
    { value: "48", label: "Seats" },
    { value: "7", label: "Courses" },
    { value: "320", label: "Labels" },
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
  { label: "Menu", to: "/menu" },
  { label: "Private Dining", to: "/private-dining" },
  { label: "Gallery", to: "/gallery" },
  { label: "Our Story", to: "/story" },
  { label: "Contact", to: "/contact" },
];

// Canonical origin — used by the sitemap, JSON-LD and og:url. Change once here
// when the real domain is pointed at the build.
export const origin = "https://parmer.restaurant";

// Unsplash IDs are kept in one list so swapping in real photography later is
// a single-file change (and every consumer already handles a failed load).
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

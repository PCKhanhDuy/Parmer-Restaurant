import { img } from "./site";

export const experiences = [
  {
    slug: "counter",
    name: "The Counter",
    seats: "8 seats",
    image: img.counter,
    description:
      "Eight stools facing the pass. The chefs plate in front of you and talk if you want them to. Tasting menu only; walk-ins are seated here first.",
  },
  {
    slug: "cellar",
    name: "The Cellar Table",
    seats: "2 — 6 guests",
    image: img.cellar,
    description:
      "One table underground, surrounded by the list. Book it with a sommelier and let them build the evening backwards from the bottles.",
  },
  {
    slug: "salon",
    name: "Salon Parmer",
    seats: "8 — 22 guests",
    image: img.privateRoom,
    description:
      "A private room behind the dining hall with its own entrance and service team. Bespoke menus, printed with your name on them.",
  },
];

export const testimonials = [
  {
    quote:
      "Parmer does the difficult thing: it cooks Vietnamese ingredients without costume. The turbot arrives whole, unadorned, and it is the best fish I ate all year.",
    author: "Nguyễn Thanh Hà",
    source: "Food & Travel Asia",
  },
  {
    quote:
      "The room is dark, low and unhurried. Three hours passed and nobody once tried to turn our table. That is the whole review.",
    author: "James Okonkwo",
    source: "Monocle",
  },
  {
    quote:
      "A cellar this serious in a dining room this relaxed should not be possible in a city that closes early.",
    author: "Camille Perrin",
    source: "Le Figaro Voyage",
  },
];

export const timeline = [
  {
    year: "2014",
    title: "A shophouse on Nguyễn Huệ",
    body:
      "Minh Parmer takes over a failing bistro with sixteen seats, a broken chiller and one charcoal grill. The grill is still here; nothing else is.",
  },
  {
    year: "2017",
    title: "The cellar is dug",
    body:
      "Two years of arguing with the building's owner ends with a staircase and three hundred labels underneath the dining room.",
  },
  {
    year: "2019",
    title: "The tasting menu begins",
    body:
      "Seven courses, one seating, rewritten weekly. Half the regulars threaten to leave. Most of them come back within the month.",
  },
  {
    year: "2022",
    title: "The farm at Đơn Dương",
    body:
      "Four hectares in Lâm Đồng planted for the kitchen alone. Everything green on the menu now comes down the mountain on a Tuesday.",
  },
  {
    year: "Today",
    title: "Forty-eight seats",
    body:
      "One room, one hearth, one menu. We have been asked to open a second address eleven times and have said no eleven times.",
  },
];

export const team = [
  {
    name: "Minh Parmer",
    role: "Chef–Proprietor",
    image: img.chef,
    bio: "Born in Huế, trained in Lyon, back home since 2011. Cooks on the pass five nights a week and will not stop.",
  },
  {
    name: "Élodie Trần",
    role: "Head Sommelier",
    image: img.sommelier,
    bio: "Built the cellar from a shortlist of growers she has personally visited. Ask her for something strange.",
  },
  {
    name: "Lê Quốc Bảo",
    role: "Pastry Chef",
    image: img.pastryChef,
    bio: "Runs the sweet kitchen like a separate restaurant, which is roughly what it is.",
  },
];

export const values = [
  {
    title: "One room, one menu",
    body:
      "We do not scale. Everything served is cooked by people whose names are on the wall by the door.",
  },
  {
    title: "Bought whole, used whole",
    body:
      "Fish arrives on the bone, animals arrive in primals. The bones go into stock the same day; nothing is ordered pre-portioned.",
  },
  {
    title: "Grown four hours away",
    body:
      "Our farm at Đơn Dương supplies every leaf, and what it cannot grow we buy from six families we have worked with for a decade.",
  },
  {
    title: "Paid properly",
    body:
      "Service is included in the 5% charge and split across the whole team, kitchen included. Tipping is genuinely not expected.",
  },
];

export const faqs = [
  {
    q: "How far ahead should we book?",
    a: "The dining room opens for reservations sixty days out. Friday and Saturday evenings usually go within a week; a Tuesday is often available the same day.",
  },
  {
    q: "Is there a dress code?",
    a: "No. Come as you would to a friend's house for a long dinner — we would rather you were comfortable for three hours.",
  },
  {
    q: "Can you cook around allergies and diets?",
    a: "Yes, with notice. Tell us when you book and the kitchen will write you a parallel menu — full vegetarian and vegan tastings are always available.",
  },
  {
    q: "What is the cancellation policy?",
    a: "Cancel or change free of charge up to 24 hours before. Inside that window we hold a 500,000₫ per-guest fee on the card given at booking, waived for genuine emergencies.",
  },
  {
    q: "Do you seat children?",
    a: "Warmly, at lunch and at the early dinner seating. We keep two high chairs and the kitchen is happy to cook something simple.",
  },
  {
    q: "Is parking available?",
    a: "Valet motorbike parking is at the door and there is covered car parking beneath the building next door. Mention it to the concierge and it is on us.",
  },
];

/* ── Private dining & events ──────────────────────────────────────────── */

export const privateSpaces = [
  {
    slug: "salon",
    name: "Salon Parmer",
    image: img.privateRoom,
    seated: "8 — 22 seated",
    standing: "Up to 35 standing",
    minimum: "24,000",
    lead: "A room of its own, behind the dining hall.",
    description:
      "Its own entrance off the side lane, its own service team, and a door that closes. Long table or three rounds, whichever suits the evening. Menus are printed with your name on them.",
    includes: [
      "Dedicated maître d' and two servers",
      "Bespoke menu written with the kitchen",
      "Printed menus in your name",
      "Sound system and dimmable lighting",
      "Screen and projector on request",
    ],
  },
  {
    slug: "cellar",
    name: "The Cellar Table",
    image: img.cellarTable,
    seated: "2 — 6 seated",
    standing: "—",
    minimum: "9,000",
    lead: "One table, underground, surrounded by the list.",
    description:
      "Book it with a sommelier and let Élodie build the evening backwards from the bottles. The kitchen cooks to the wine rather than the other way round — the only table in the house where that happens.",
    includes: [
      "Sommelier at the table all evening",
      "Menu written to the bottles, not the reverse",
      "Access to library vintages not on the list",
      "Two hours minimum, no hard finish",
    ],
  },
  {
    slug: "buyout",
    name: "The Whole Room",
    image: img.diningRoom,
    seated: "40 — 48 seated",
    standing: "Up to 80 standing",
    minimum: "68,000",
    lead: "Forty-eight seats, one hearth, and nobody else in it.",
    description:
      "We close the book and the restaurant is yours from six until late. Available Tuesday to Thursday year round, and on weekends from November through February with longer notice.",
    includes: [
      "Exclusive use of the dining room and bar",
      "Full brigade and floor team",
      "Canapé reception at the counter",
      "Cellar opened for the evening",
      "Late licence to 01:00",
    ],
  },
];

export const eventFormats = [
  {
    name: "Seated dinner",
    detail:
      "Four or seven courses, served to the whole table. The format we do best and the one most nights end up being.",
  },
  {
    name: "Standing reception",
    detail:
      "Fifteen canapés circulating, the counter turned into a raw bar, and the hearth working in full view.",
  },
  {
    name: "Wine dinner",
    detail:
      "Six bottles chosen first, six courses written to them. Élodie talks between each, briefly.",
  },
  {
    name: "Working lunch",
    detail:
      "Three courses inside ninety minutes, screen and power at the table, coffee that is actually good.",
  },
];

export const eventMenus = [
  {
    name: "Set Four",
    price: 1650,
    courses: "4 courses",
    note: "Two starters to share, a main, a sweet. The easiest place to start.",
  },
  {
    name: "Menu Parmer",
    price: 2850,
    courses: "7 courses",
    note: "The house tasting, cooked for the room. Wine pairing from 1,650.",
  },
  {
    name: "Reception",
    price: 1200,
    courses: "15 canapés",
    note: "Per guest, ninety minutes of service, raw bar included.",
  },
];

export const privateFaqs = [
  {
    q: "How far ahead should we book a private event?",
    a: "Salon Parmer is usually available three to four weeks out; a full buyout wants six to eight. December books by September — every year, without fail.",
  },
  {
    q: "How do minimum spends work?",
    a: "The figure quoted is a minimum food-and-beverage spend in thousands of VND, before service and VAT. It is not a hire fee — every đồng of it is spent on what you eat and drink.",
  },
  {
    q: "Can the kitchen write a menu around us?",
    a: "That is the point of the room. Send us the guest list's restrictions and a sentence about the occasion, and the kitchen drafts something within three days for you to argue with.",
  },
  {
    q: "What about a deposit?",
    a: "Thirty percent confirms the date, refundable up to fourteen days before. The balance is settled on the night.",
  },
  {
    q: "Can we bring our own wine?",
    a: "Yes, up to two bottles per six guests, at 800,000₫ corkage each. We waive it entirely for anything the cellar does not already stock.",
  },
  {
    q: "Is the room accessible?",
    a: "Salon Parmer and the main dining room are step-free from the side entrance, with an accessible bathroom on the same floor. The cellar is reached by stairs only — we are sorry about that, and will happily set the cellar experience upstairs instead.",
  },
];

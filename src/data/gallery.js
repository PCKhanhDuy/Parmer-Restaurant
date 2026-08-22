import { img } from "./site";

// Placeholder photography. Swap the `src` values for real shots and the whole
// gallery — grid, filters and lightbox — follows without any code change.
// `span` drives the masonry rhythm: "tall" and "wide" tiles break the grid up
// so it never reads as a spreadsheet of squares.

export const galleryFilters = [
  { key: "all", label: "Everything" },
  { key: "room", label: "The room" },
  { key: "kitchen", label: "The kitchen" },
  { key: "plates", label: "The plates" },
  { key: "cellar", label: "The cellar" },
];

export const gallery = [
  {
    src: img.heroRoom,
    category: "room",
    span: "wide",
    caption: "The dining room at seven, before the first table sits.",
  },
  {
    src: img.dishScallop,
    category: "plates",
    span: "tall",
    caption: "Hamachi, green mango, rice paddy herb.",
  },
  {
    src: img.chefPlating,
    category: "kitchen",
    caption: "Plating at the pass. Four hands, no talking.",
  },
  {
    src: img.cellar,
    category: "cellar",
    span: "tall",
    caption: "Three hundred and twenty labels, one staircase down.",
  },
  {
    src: img.diningRoom,
    category: "room",
    caption: "Banquettes along the north wall.",
  },
  {
    src: img.dishBeef,
    category: "plates",
    caption: "Sirloin, twenty-one days hung, carved at the table.",
  },
  {
    src: img.counter,
    category: "room",
    span: "wide",
    caption: "Eight stools facing the pass.",
  },
  {
    src: img.chef,
    category: "kitchen",
    span: "tall",
    caption: "Minh Parmer, second service.",
  },
  {
    src: img.dishGreens,
    category: "plates",
    caption: "Nine tomatoes from Đà Lạt, salted one hour.",
  },
  {
    src: img.wine,
    category: "cellar",
    caption: "What Élodie opened on a slow Tuesday.",
  },
  {
    src: img.dishDessert,
    category: "plates",
    span: "tall",
    caption: "Cacao of Bà Rịa. Olive oil, flaky salt, nothing else.",
  },
  {
    src: img.bar,
    category: "cellar",
    caption: "The last cocktail before the kitchen closes.",
  },
  {
    src: img.tableSetting,
    category: "room",
    caption: "Laid for the tasting.",
  },
  {
    src: img.dishBread,
    category: "plates",
    caption: "Bánh khọt, uni, kaffir. Two per person.",
  },
  {
    src: img.privateRoom,
    category: "room",
    span: "wide",
    caption: "Salon Parmer, set for twenty-two.",
  },
  {
    src: img.cellarTable,
    category: "cellar",
    caption: "The last pour of the evening.",
  },
  {
    src: img.diningRoomWarm,
    category: "room",
    span: "tall",
    caption: "Long lunch, Sunday, nobody in a hurry.",
  },
  {
    src: img.pastryChef,
    category: "kitchen",
    caption: "Mise en place, four o'clock.",
  },
  {
    src: img.dishPork,
    category: "plates",
    caption: "Pork jowl, claypot caramel, young coconut.",
  },
  {
    src: img.dishRice,
    category: "plates",
    span: "wide",
    caption: "Cơm cháy, crab fat, burnt scallion oil.",
  },
];

import { img } from "./site";

// Prices are stored in thousands of VND — the same way they are printed on the
// card. The shape mirrors the Supabase tables in /supabase/schema.sql exactly,
// so swapping local data for a live query is a drop-in change.

export const priceNote =
  "Prices in thousands of VND. A 5% service charge and VAT apply to the final bill.";

export const tastingMenu = {
  name: "Menu Parmer",
  courses: 7,
  price: 2850,
  pairingPrice: 1650,
  duration: "two and a half hours",
  description:
    "One seating, one menu, rewritten each Tuesday against whatever came off the boats at Vũng Tàu and out of the Đà Lạt beds that morning. We ask that the whole table joins.",
  outline: [
    "Four snacks, standing, at the counter",
    "Bread — cultured butter, smoked salt",
    "Raw fish, green mango, rice paddy herb",
    "Sea — the day's catch, aged on the bone",
    "Garden — whatever peaked this week",
    "Fire — dry-aged beef or duck, three weeks hung",
    "Rice, cooked in its own crust",
    "Sweet — two plates and a pot of tea",
  ],
};

export const menuCategories = [
  {
    slug: "openings",
    name: "Openings",
    kicker: "Snacks & bread",
    description:
      "Small things to eat with your hands while the room settles and the first bottle is opened.",
    items: [
      {
        name: "Bánh Khọt, Uni & Kaffir",
        description:
          "Coconut-rice cups, Hokkaidō sea urchin, a scrape of kaffir lime zest. Two per person.",
        price: 340,
        tags: ["signature"],
        image: img.dishBread,
      },
      {
        name: "Cultured Butter & Sourdough",
        description:
          "Four-day levain baked at four each afternoon, butter churned in-house, Phú Quốc smoked salt.",
        price: 180,
        tags: ["v"],
      },
      {
        name: "Chả Giò of Blue Swimmer Crab",
        description:
          "Rolled thin, fried to order, served with a herb basket and a nước chấm we have not changed since 2014.",
        price: 290,
        tags: [],
      },
      {
        name: "Oysters, Mignonette of Green Peppercorn",
        description:
          "Nha Trang rock oysters shucked to order, half a dozen. Fresh Phú Quốc peppercorn, shallot, rice vinegar.",
        price: 420,
        tags: ["gf"],
      },
      {
        name: "Cassava Crisps, Trứng Muối",
        description:
          "Salted duck yolk, curry leaf, a whisper of chilli. On the house, always.",
        price: 0,
        tags: ["v"],
      },
    ],
  },
  {
    slug: "raw",
    name: "Raw & Cured",
    kicker: "First plates",
    description:
      "Cold, sharp, built to wake the palate up rather than fill it.",
    items: [
      {
        name: "Hamachi, Green Mango, Rice Paddy Herb",
        description:
          "Sliced thick, dressed in its own cure, ngò om oil, toasted rice. The plate that got us written about.",
        price: 520,
        tags: ["signature", "gf"],
        image: img.dishScallop,
      },
      {
        name: "Scallop Crudo, Coconut & Calamansi",
        description:
          "Hokkaidō scallop, young coconut water set with agar, calamansi, dill flowers.",
        price: 560,
        tags: ["gf"],
      },
      {
        name: "Beef Tartare, Fermented Chilli",
        description:
          "Hand-cut rump cap, egg yolk cured in fish sauce, three-year fermented chilli, sesame cracker.",
        price: 590,
        tags: ["spicy"],
      },
      {
        name: "Tomatoes of Đà Lạt",
        description:
          "Nine varieties salted an hour, tomato water clarified overnight, basil seed, olive oil from Nyons.",
        price: 380,
        tags: ["vg", "gf"],
        image: img.dishGreens,
      },
    ],
  },
  {
    slug: "sea",
    name: "From the Sea",
    kicker: "Second plates",
    description:
      "Line-caught, never farmed, bought whole each morning and aged on the bone for two to five days.",
    items: [
      {
        name: "Whole Turbot, Aged Five Days",
        description:
          "Grilled over binchōtan, basted in brown butter and lime leaf, served on the bone with its own reduced stock. For two.",
        price: 1980,
        tags: ["signature", "gf"],
      },
      {
        name: "Red Snapper, Tamarind & Dill",
        description:
          "Cà Ná snapper, crisp skin, a tamarind beurre blanc that leans sour, a mountain of dill.",
        price: 780,
        tags: ["gf"],
      },
      {
        name: "Tiger Prawn, Fermented Shrimp Butter",
        description:
          "Split, grilled in the shell, brushed with a mắm ruốc butter. Messy on purpose — the finger bowl is not decoration.",
        price: 690,
        tags: ["spicy"],
      },
      {
        name: "Clams, Rice Wine, Betel Leaf",
        description:
          "Steamed hard over fire with Nếp Cái Hoa Vàng rice wine, garlic and lá lốt.",
        price: 540,
        tags: ["gf"],
      },
    ],
  },
  {
    slug: "fire",
    name: "From the Fire",
    kicker: "Main plates",
    description:
      "One hearth, charcoal only, lit at ten each morning. Everything here has met it.",
    items: [
      {
        name: "Dry-Aged Sirloin, Three Weeks",
        description:
          "Grain-fed for 300 days, hung twenty-one in our cabinet, grilled whole, rested twenty minutes, carved at the table. Bone marrow nước chấm. 400g, for two.",
        price: 2280,
        tags: ["signature"],
        image: img.dishBeef,
      },
      {
        name: "Duck, Lacquered in Star Anise",
        description:
          "Long An duck air-dried four days and glazed seven times. Breast over fire, leg confit in its own fat, a plate of pickles.",
        price: 980,
        tags: [],
      },
      {
        name: "Pork Jowl, Caramel & Young Coconut",
        description:
          "Braised six hours in a claypot caramel darkened to the edge of bitter, then grilled to crisp the edges.",
        price: 720,
        tags: [],
      },
      {
        name: "Charred Cabbage, Aged Butter, Hazelnut",
        description:
          "A whole head cooked in embers for an hour, split, dressed in year-old cultured butter and toasted hazelnut.",
        price: 460,
        tags: ["v"],
      },
    ],
  },
  {
    slug: "rice",
    name: "Rice & Grains",
    kicker: "To share",
    description:
      "The part of the meal we argue about most. Every table gets rice — it is not a side dish here.",
    items: [
      {
        name: "Cơm Cháy, Crab Fat & Scallion",
        description:
          "Rice cooked in a claypot until the base forms a crust, folded through crab fat and burnt scallion oil, the crust broken over the top.",
        price: 420,
        tags: ["signature"],
      },
      {
        name: "Broken Rice, Bone Marrow, Chives",
        description:
          "Cơm tấm, marrow roasted and spooned through, a rain of chives.",
        price: 360,
        tags: [],
      },
      {
        name: "Rice Noodle, Herb Garden, Peanut",
        description:
          "Fresh bún, forty leaves and stems, roast peanut, a nước chấm with more lime than sugar.",
        price: 320,
        tags: ["vg"],
      },
    ],
  },
  {
    slug: "sweet",
    name: "Sweet",
    kicker: "To finish",
    description:
      "Pastry keeps its own hearth and its own opinions. Sugar is used sparingly.",
    items: [
      {
        name: "Cacao of Bà Rịa, Salt & Olive Oil",
        description:
          "Single-estate 72% set as a loose ganache, olive oil, a crack of flaky salt.",
        price: 320,
        tags: ["signature", "v"],
        image: img.dishDessert,
      },
      {
        name: "Coconut Sorbet, Pandan, Sticky Rice",
        description:
          "Churned to order, pandan oil, puffed nếp, a spoon of palm sugar caramel.",
        price: 280,
        tags: ["vg", "gf"],
      },
      {
        name: "Cà Phê Sữa Đá, Deconstructed",
        description:
          "Condensed-milk parfait, a shot of Cầu Đất robusta poured at the table, chicory crumb.",
        price: 300,
        tags: ["v"],
      },
      {
        name: "Mignardises & Tea",
        description:
          "Three small things and a pot of Tà Xùa shan tuyết. Included with the tasting.",
        price: 180,
        tags: ["v"],
      },
    ],
  },
  {
    slug: "cellar",
    name: "The Cellar",
    kicker: "Wine, by the glass",
    description:
      "Three hundred and twenty labels downstairs, weighted towards growers who farm their own fruit. A short list of what is open tonight.",
    items: [
      {
        name: "Champagne · Chartogne-Taillet, Sainte Anne NV",
        description:
          "Merfy, Montagne de Reims. Chalk, bruised apple, a long dry finish.",
        price: 520,
        tags: [],
      },
      {
        name: "Riesling · Keller, Trocken 2022",
        description: "Rheinhessen. The house pour for anything from the sea.",
        price: 420,
        tags: [],
      },
      {
        name: "Jura · Domaine Labet, Chardonnay 2021",
        description:
          "Oxidative, saline, and argumentative in the best possible way.",
        price: 560,
        tags: [],
      },
      {
        name: "Beaujolais · Lapierre, Morgon 2022",
        description: "Served cold. The bottle we drink after service.",
        price: 460,
        tags: [],
      },
      {
        name: "Sake · Senkin, Modern Muku Junmai Daiginjō",
        description:
          "Tochigi. Undiluted, unpasteurised, and very good with the raw plates.",
        price: 480,
        tags: [],
      },
    ],
  },
];

export const dietaryLegend = [
  { key: "signature", label: "Signature" },
  { key: "v", label: "Vegetarian" },
  { key: "vg", label: "Vegan" },
  { key: "gf", label: "Gluten free" },
  { key: "spicy", label: "Chilli" },
];

// The four plates that carry the homepage.
export const signatureDishes = [
  {
    name: "Hamachi, Green Mango",
    course: "Raw",
    price: 520,
    image: img.dishScallop,
    note: "The plate that got us written about.",
  },
  {
    name: "Sirloin, Three Weeks Hung",
    course: "Fire",
    price: 2280,
    image: img.dishBeef,
    note: "Carved at the table, marrow nước chấm.",
  },
  {
    name: "Tomatoes of Đà Lạt",
    course: "Garden",
    price: 380,
    image: img.dishGreens,
    note: "Nine varieties, clarified tomato water.",
  },
  {
    name: "Cacao of Bà Rịa",
    course: "Sweet",
    price: 320,
    image: img.dishDessert,
    note: "Olive oil, flaky salt, nothing else.",
  },
];

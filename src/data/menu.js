import { img } from "./site";

// Prices are stored in thousands of VND — the same way they are printed on the
// card. The shape mirrors the Supabase tables in /supabase/schema.sql exactly,
// so swapping local data for a live query is a drop-in change.
//
// Every reader-facing string is a { en, vi } pair resolved by `t()`.

export const priceNote = {
  en: "Prices in thousands of VND. A 5% service charge and VAT apply to the final bill.",
  vi: "Giá tính theo nghìn đồng. Hoá đơn cuối cộng thêm 5% phí phục vụ và VAT.",
};

export const tastingMenu = {
  name: { en: "Menu Parmer", vi: "Menu Parmer" },
  courses: 7,
  price: 2850,
  pairingPrice: 1650,
  duration: { en: "two and a half hours", vi: "hai tiếng rưỡi" },
  description: {
    en: "One seating, one menu, rewritten each Tuesday against whatever came off the boats at Vũng Tàu and out of the Đà Lạt beds that morning. We ask that the whole table joins.",
    vi: "Một lượt khách, một thực đơn, viết lại mỗi thứ Ba theo những gì vừa lên bờ ở Vũng Tàu và vừa rời luống ở Đà Lạt sáng hôm đó. Chúng tôi mong cả bàn cùng dùng.",
  },
  outline: {
    en: [
      "Four snacks, standing, at the counter",
      "Bread — cultured butter, smoked salt",
      "Raw fish, green mango, rice paddy herb",
      "Sea — the day's catch, aged on the bone",
      "Garden — whatever peaked this week",
      "Fire — dry-aged beef or duck, three weeks hung",
      "Rice, cooked in its own crust",
      "Sweet — two plates and a pot of tea",
    ],
    vi: [
      "Bốn món khai vị, đứng ăn, ngay tại quầy bếp",
      "Bánh mì — bơ lên men, muối xông khói",
      "Cá sống, xoài xanh, ngò om",
      "Biển — mẻ cá trong ngày, ủ trên xương",
      "Vườn — thứ ngon nhất tuần này",
      "Lửa — bò hoặc vịt ủ khô, treo ba tuần",
      "Cơm, nấu tới khi tự tạo cháy",
      "Ngọt — hai đĩa và một ấm trà",
    ],
  },
};

export const menuCategories = [
  {
    slug: "openings",
    name: { en: "Openings", vi: "Mở đầu" },
    kicker: { en: "Snacks & bread", vi: "Món nhắm & bánh mì" },
    description: {
      en: "Small things to eat with your hands while the room settles and the first bottle is opened.",
      vi: "Vài món nhỏ ăn bằng tay, trong lúc phòng ăn yên vị và chai đầu tiên được mở.",
    },
    items: [
      {
        name: { en: "Bánh Khọt, Uni & Kaffir", vi: "Bánh khọt, nhím biển & lá chanh" },
        description: {
          en: "Coconut-rice cups, Hokkaidō sea urchin, a scrape of kaffir lime zest. Two per person.",
          vi: "Vỏ bột gạo nước cốt dừa, nhím biển Hokkaidō, chút vỏ chanh thái bào. Hai cái mỗi người.",
        },
        price: 340,
        tags: ["signature"],
        image: img.dishBread,
      },
      {
        name: { en: "Cultured Butter & Sourdough", vi: "Bơ lên men & bánh mì chua" },
        description: {
          en: "Four-day levain baked at four each afternoon, butter churned in-house, Phú Quốc smoked salt.",
          vi: "Bột cái ủ bốn ngày, nướng lúc bốn giờ chiều mỗi ngày; bơ tự đánh; muối Phú Quốc xông khói.",
        },
        price: 180,
        tags: ["v"],
      },
      {
        name: { en: "Chả Giò of Blue Swimmer Crab", vi: "Chả giò cua bể" },
        description: {
          en: "Rolled thin, fried to order, served with a herb basket and a nước chấm we have not changed since 2014.",
          vi: "Cuốn mỏng, chiên theo yêu cầu, ăn kèm rổ rau thơm và bát nước chấm không đổi công thức từ 2014.",
        },
        price: 290,
        tags: [],
      },
      {
        name: {
          en: "Oysters, Mignonette of Green Peppercorn",
          vi: "Hàu, sốt tiêu xanh",
        },
        description: {
          en: "Nha Trang rock oysters shucked to order, half a dozen. Fresh Phú Quốc peppercorn, shallot, rice vinegar.",
          vi: "Hàu đá Nha Trang tách tại chỗ, nửa tá. Tiêu xanh Phú Quốc, hành tím, giấm gạo.",
        },
        price: 420,
        tags: ["gf"],
      },
      {
        name: { en: "Cassava Crisps, Trứng Muối", vi: "Bánh khoai mì giòn, trứng muối" },
        description: {
          en: "Salted duck yolk, curry leaf, a whisper of chilli. On the house, always.",
          vi: "Lòng đỏ trứng vịt muối, lá cà ri, thoáng chút ớt. Nhà mời, luôn luôn.",
        },
        price: 0,
        tags: ["v"],
      },
    ],
  },
  {
    slug: "raw",
    name: { en: "Raw & Cured", vi: "Sống & ướp" },
    kicker: { en: "First plates", vi: "Món đầu" },
    description: {
      en: "Cold, sharp, built to wake the palate up rather than fill it.",
      vi: "Lạnh, sắc, làm để đánh thức vị giác chứ không phải để no.",
    },
    items: [
      {
        name: {
          en: "Hamachi, Green Mango, Rice Paddy Herb",
          vi: "Cá cam, xoài xanh, ngò om",
        },
        description: {
          en: "Sliced thick, dressed in its own cure, ngò om oil, toasted rice. The plate that got us written about.",
          vi: "Thái dày, trộn nước ướp của chính nó, dầu ngò om, thính gạo. Món khiến báo chí nhắc tới chúng tôi.",
        },
        price: 520,
        tags: ["signature", "gf"],
        image: img.dishScallop,
      },
      {
        name: {
          en: "Scallop Crudo, Coconut & Calamansi",
          vi: "Sò điệp sống, dừa & tắc",
        },
        description: {
          en: "Hokkaidō scallop, young coconut water set with agar, calamansi, dill flowers.",
          vi: "Sò điệp Hokkaidō, nước dừa non đông bằng rau câu, tắc, hoa thì là.",
        },
        price: 560,
        tags: ["gf"],
      },
      {
        name: { en: "Beef Tartare, Fermented Chilli", vi: "Bò tái băm, ớt lên men" },
        description: {
          en: "Hand-cut rump cap, egg yolk cured in fish sauce, three-year fermented chilli, sesame cracker.",
          vi: "Nạc mông thái tay, lòng đỏ ngâm nước mắm, ớt lên men ba năm, bánh đa mè.",
        },
        price: 590,
        tags: ["spicy"],
      },
      {
        name: { en: "Tomatoes of Đà Lạt", vi: "Cà chua Đà Lạt" },
        description: {
          en: "Nine varieties salted an hour, tomato water clarified overnight, basil seed, olive oil from Nyons.",
          vi: "Chín giống, ướp muối một tiếng, nước cà chua lọc trong qua đêm, hạt é, dầu ô liu Nyons.",
        },
        price: 380,
        tags: ["vg", "gf"],
        image: img.dishGreens,
      },
    ],
  },
  {
    slug: "sea",
    name: { en: "From the Sea", vi: "Từ biển" },
    kicker: { en: "Second plates", vi: "Món thứ hai" },
    description: {
      en: "Line-caught, never farmed, bought whole each morning and aged on the bone for two to five days.",
      vi: "Câu tay, không nuôi, mua nguyên con mỗi sáng và ủ trên xương từ hai đến năm ngày.",
    },
    items: [
      {
        name: { en: "Whole Turbot, Aged Five Days", vi: "Cá bơn nguyên con, ủ năm ngày" },
        description: {
          en: "Grilled over binchōtan, basted in brown butter and lime leaf, served on the bone with its own reduced stock. For two.",
          vi: "Nướng than binchōtan, rưới bơ nâu và lá chanh, dọn nguyên xương cùng nước cốt cô đặc từ chính nó. Cho hai người.",
        },
        price: 1980,
        tags: ["signature", "gf"],
      },
      {
        name: { en: "Red Snapper, Tamarind & Dill", vi: "Cá hồng, me & thì là" },
        description: {
          en: "Cà Ná snapper, crisp skin, a tamarind beurre blanc that leans sour, a mountain of dill.",
          vi: "Cá hồng Cà Ná, da giòn, sốt bơ me nghiêng về chua, và một núi thì là.",
        },
        price: 780,
        tags: ["gf"],
      },
      {
        name: { en: "Tiger Prawn, Fermented Shrimp Butter", vi: "Tôm sú, bơ mắm ruốc" },
        description: {
          en: "Split, grilled in the shell, brushed with a mắm ruốc butter. Messy on purpose — the finger bowl is not decoration.",
          vi: "Chẻ đôi, nướng nguyên vỏ, quét bơ mắm ruốc. Cố tình để bày tay — chén nước rửa tay không phải để trang trí.",
        },
        price: 690,
        tags: ["spicy"],
      },
      {
        name: { en: "Clams, Rice Wine, Betel Leaf", vi: "Nghêu, rượu nếp, lá lốt" },
        description: {
          en: "Steamed hard over fire with Nếp Cái Hoa Vàng rice wine, garlic and lá lốt.",
          vi: "Hấp lửa lớn với rượu Nếp Cái Hoa Vàng, tỏi và lá lốt.",
        },
        price: 540,
        tags: ["gf"],
      },
    ],
  },
  {
    slug: "fire",
    name: { en: "From the Fire", vi: "Từ lửa" },
    kicker: { en: "Main plates", vi: "Món chính" },
    description: {
      en: "One hearth, charcoal only, lit at ten each morning. Everything here has met it.",
      vi: "Một bếp lửa, chỉ dùng than, nhóm lúc mười giờ sáng. Mọi món ở đây đều đã đi qua nó.",
    },
    items: [
      {
        name: { en: "Dry-Aged Sirloin, Three Weeks", vi: "Thăn ngoại ủ khô ba tuần" },
        description: {
          en: "Grain-fed for 300 days, hung twenty-one in our cabinet, grilled whole, rested twenty minutes, carved at the table. Bone marrow nước chấm. 400g, for two.",
          vi: "Nuôi ngũ cốc 300 ngày, treo hai mươi mốt ngày trong tủ ủ của bếp, nướng nguyên khối, nghỉ hai mươi phút, thái tại bàn. Nước chấm tuỷ xương. 400g, cho hai người.",
        },
        price: 2280,
        tags: ["signature"],
        image: img.dishBeef,
      },
      {
        name: { en: "Duck, Lacquered in Star Anise", vi: "Vịt quay hoa hồi" },
        description: {
          en: "Long An duck air-dried four days and glazed seven times. Breast over fire, leg confit in its own fat, a plate of pickles.",
          vi: "Vịt Long An hong gió bốn ngày, phết mật bảy lượt. Ức nướng lửa, đùi ngâm mỡ chính nó, kèm một đĩa đồ chua.",
        },
        price: 980,
        tags: [],
      },
      {
        name: { en: "Pork Jowl, Caramel & Young Coconut", vi: "Má heo kho nước dừa" },
        description: {
          en: "Braised six hours in a claypot caramel darkened to the edge of bitter, then grilled to crisp the edges.",
          vi: "Kho sáu tiếng trong niêu với nước màu thắng tới sát ngưỡng đắng, rồi nướng cho sém cạnh.",
        },
        price: 720,
        tags: [],
      },
      {
        name: {
          en: "Charred Cabbage, Aged Butter, Hazelnut",
          vi: "Bắp cải nướng vùi, bơ ủ, hạt phỉ",
        },
        description: {
          en: "A whole head cooked in embers for an hour, split, dressed in year-old cultured butter and toasted hazelnut.",
          vi: "Nguyên bắp vùi than một tiếng, bổ đôi, rưới bơ lên men một năm tuổi và hạt phỉ rang.",
        },
        price: 460,
        tags: ["v"],
      },
    ],
  },
  {
    slug: "rice",
    name: { en: "Rice & Grains", vi: "Cơm & hạt" },
    kicker: { en: "To share", vi: "Dùng chung" },
    description: {
      en: "The part of the meal we argue about most. Every table gets rice — it is not a side dish here.",
      vi: "Phần bữa ăn mà bếp tranh luận nhiều nhất. Bàn nào cũng có cơm — ở đây nó không phải món ăn kèm.",
    },
    items: [
      {
        name: { en: "Cơm Cháy, Crab Fat & Scallion", vi: "Cơm cháy, gạch cua & hành phi" },
        description: {
          en: "Rice cooked in a claypot until the base forms a crust, folded through crab fat and burnt scallion oil, the crust broken over the top.",
          vi: "Cơm nấu niêu tới khi đáy đóng cháy, trộn gạch cua và mỡ hành cháy cạnh, phần cháy bẻ rắc lên trên.",
        },
        price: 420,
        tags: ["signature"],
      },
      {
        name: { en: "Broken Rice, Bone Marrow, Chives", vi: "Cơm tấm, tuỷ xương, hẹ" },
        description: {
          en: "Cơm tấm, marrow roasted and spooned through, a rain of chives.",
          vi: "Cơm tấm, tuỷ nướng rồi múc trộn đều, rắc dày hẹ tươi.",
        },
        price: 360,
        tags: [],
      },
      {
        name: { en: "Rice Noodle, Herb Garden, Peanut", vi: "Bún, vườn rau thơm, đậu phộng" },
        description: {
          en: "Fresh bún, forty leaves and stems, roast peanut, a nước chấm with more lime than sugar.",
          vi: "Bún tươi, bốn mươi loại lá và cọng, đậu phộng rang, nước chấm nhiều chanh hơn đường.",
        },
        price: 320,
        tags: ["vg"],
      },
    ],
  },
  {
    slug: "sweet",
    name: { en: "Sweet", vi: "Ngọt" },
    kicker: { en: "To finish", vi: "Kết bữa" },
    description: {
      en: "Pastry keeps its own hearth and its own opinions. Sugar is used sparingly.",
      vi: "Bếp bánh có lò riêng và quan điểm riêng. Đường được dùng rất dè.",
    },
    items: [
      {
        name: { en: "Cacao of Bà Rịa, Salt & Olive Oil", vi: "Cacao Bà Rịa, muối & dầu ô liu" },
        description: {
          en: "Single-estate 72% set as a loose ganache, olive oil, a crack of flaky salt.",
          vi: "Cacao 72% một vùng trồng, đánh thành ganache lỏng, dầu ô liu, chút muối vảy.",
        },
        price: 320,
        tags: ["signature", "v"],
        image: img.dishDessert,
      },
      {
        name: {
          en: "Coconut Sorbet, Pandan, Sticky Rice",
          vi: "Kem dừa, lá dứa, nếp rang",
        },
        description: {
          en: "Churned to order, pandan oil, puffed nếp, a spoon of palm sugar caramel.",
          vi: "Đánh theo yêu cầu, dầu lá dứa, nếp nổ, một thìa caramel đường thốt nốt.",
        },
        price: 280,
        tags: ["vg", "gf"],
      },
      {
        name: { en: "Cà Phê Sữa Đá, Deconstructed", vi: "Cà phê sữa đá, tách lớp" },
        description: {
          en: "Condensed-milk parfait, a shot of Cầu Đất robusta poured at the table, chicory crumb.",
          vi: "Parfait sữa đặc, một shot robusta Cầu Đất rót tại bàn, vụn rau diếp xoăn.",
        },
        price: 300,
        tags: ["v"],
      },
      {
        name: { en: "Mignardises & Tea", vi: "Bánh nhỏ & trà" },
        description: {
          en: "Three small things and a pot of Tà Xùa shan tuyết. Included with the tasting.",
          vi: "Ba món nhỏ và một ấm shan tuyết Tà Xùa. Đã bao gồm trong thực đơn nếm.",
        },
        price: 180,
        tags: ["v"],
      },
    ],
  },
  {
    slug: "cellar",
    name: { en: "The Cellar", vi: "Hầm rượu" },
    kicker: { en: "Wine, by the glass", vi: "Rượu vang, theo ly" },
    description: {
      en: "Three hundred and twenty labels downstairs, weighted towards growers who farm their own fruit. A short list of what is open tonight.",
      vi: "Ba trăm hai mươi nhãn dưới hầm, nghiêng về những nhà làm rượu tự trồng nho. Đây là danh sách ngắn những chai đang mở tối nay.",
    },
    items: [
      {
        name: "Champagne · Chartogne-Taillet, Sainte Anne NV",
        description: {
          en: "Merfy, Montagne de Reims. Chalk, bruised apple, a long dry finish.",
          vi: "Merfy, Montagne de Reims. Vị phấn đá vôi, táo dập, hậu vị khô và dài.",
        },
        price: 520,
        tags: [],
      },
      {
        name: "Riesling · Keller, Trocken 2022",
        description: {
          en: "Rheinhessen. The house pour for anything from the sea.",
          vi: "Rheinhessen. Chai nhà rót kèm mọi món từ biển.",
        },
        price: 420,
        tags: [],
      },
      {
        name: "Jura · Domaine Labet, Chardonnay 2021",
        description: {
          en: "Oxidative, saline, and argumentative in the best possible way.",
          vi: "Hơi oxy hoá, mặn khoáng, và gây tranh cãi theo nghĩa hay nhất.",
        },
        price: 560,
        tags: [],
      },
      {
        name: "Beaujolais · Lapierre, Morgon 2022",
        description: {
          en: "Served cold. The bottle we drink after service.",
          vi: "Uống lạnh. Chai mà cả nhà hàng mở sau ca làm.",
        },
        price: 460,
        tags: [],
      },
      {
        name: "Sake · Senkin, Modern Muku Junmai Daiginjō",
        description: {
          en: "Tochigi. Undiluted, unpasteurised, and very good with the raw plates.",
          vi: "Tochigi. Không pha loãng, không thanh trùng, rất hợp với nhóm món sống.",
        },
        price: 480,
        tags: [],
      },
    ],
  },
];

export const dietaryLegend = [
  { key: "signature", label: { en: "Signature", vi: "Món đặc trưng" } },
  { key: "v", label: { en: "Vegetarian", vi: "Chay" } },
  { key: "vg", label: { en: "Vegan", vi: "Thuần chay" } },
  { key: "gf", label: { en: "Gluten free", vi: "Không gluten" } },
  { key: "spicy", label: { en: "Chilli", vi: "Cay" } },
];

// The four plates that carry the homepage.
export const signatureDishes = [
  {
    name: { en: "Hamachi, Green Mango", vi: "Cá cam, xoài xanh" },
    course: { en: "Raw", vi: "Sống" },
    price: 520,
    image: img.dishScallop,
    note: {
      en: "The plate that got us written about.",
      vi: "Món khiến báo chí nhắc tới chúng tôi.",
    },
  },
  {
    name: { en: "Sirloin, Three Weeks Hung", vi: "Thăn ngoại treo ba tuần" },
    course: { en: "Fire", vi: "Lửa" },
    price: 2280,
    image: img.dishBeef,
    note: {
      en: "Carved at the table, marrow nước chấm.",
      vi: "Thái tại bàn, nước chấm tuỷ xương.",
    },
  },
  {
    name: { en: "Tomatoes of Đà Lạt", vi: "Cà chua Đà Lạt" },
    course: { en: "Garden", vi: "Vườn" },
    price: 380,
    image: img.dishGreens,
    note: {
      en: "Nine varieties, clarified tomato water.",
      vi: "Chín giống, nước cà chua lọc trong.",
    },
  },
  {
    name: { en: "Cacao of Bà Rịa", vi: "Cacao Bà Rịa" },
    course: { en: "Sweet", vi: "Ngọt" },
    price: 320,
    image: img.dishDessert,
    note: {
      en: "Olive oil, flaky salt, nothing else.",
      vi: "Dầu ô liu, muối vảy, không gì thêm.",
    },
  },
];

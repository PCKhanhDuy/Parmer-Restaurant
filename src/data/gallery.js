import { img } from "./site";

// Placeholder photography. Swap the `src` values for real shots and the whole
// gallery — grid, filters and lightbox — follows without any code change.
// `span` drives the masonry rhythm: "tall" and "wide" tiles break the grid up
// so it never reads as a spreadsheet of squares.

export const galleryFilters = [
  { key: "all", label: { en: "Everything", vi: "Tất cả" } },
  { key: "room", label: { en: "The room", vi: "Không gian" } },
  { key: "kitchen", label: { en: "The kitchen", vi: "Gian bếp" } },
  { key: "plates", label: { en: "The plates", vi: "Món ăn" } },
  { key: "cellar", label: { en: "The cellar", vi: "Hầm rượu" } },
];

export const gallery = [
  {
    src: img.heroRoom,
    category: "room",
    span: "wide",
    caption: {
      en: "The dining room at seven, before the first table sits.",
      vi: "Phòng ăn lúc bảy giờ, trước khi bàn đầu tiên ngồi xuống.",
    },
  },
  {
    src: img.dishScallop,
    category: "plates",
    span: "tall",
    caption: {
      en: "Hamachi, green mango, rice paddy herb.",
      vi: "Cá cam, xoài xanh, ngò om.",
    },
  },
  {
    src: img.chefPlating,
    category: "kitchen",
    caption: {
      en: "Plating at the pass. Four hands, no talking.",
      vi: "Bày món tại quầy bếp. Bốn bàn tay, không ai nói gì.",
    },
  },
  {
    src: img.cellar,
    category: "cellar",
    span: "tall",
    caption: {
      en: "Three hundred and twenty labels, one staircase down.",
      vi: "Ba trăm hai mươi nhãn rượu, cách một cầu thang.",
    },
  },
  {
    src: img.diningRoom,
    category: "room",
    caption: {
      en: "Banquettes along the north wall.",
      vi: "Dãy ghế dài dọc bức tường phía bắc.",
    },
  },
  {
    src: img.dishBeef,
    category: "plates",
    caption: {
      en: "Sirloin, twenty-one days hung, carved at the table.",
      vi: "Thăn ngoại treo hai mươi mốt ngày, thái tại bàn.",
    },
  },
  {
    src: img.counter,
    category: "room",
    span: "wide",
    caption: { en: "Eight stools facing the pass.", vi: "Tám ghế cao nhìn vào quầy bếp." },
  },
  {
    src: img.chef,
    category: "kitchen",
    span: "tall",
    caption: { en: "Minh Parmer, second service.", vi: "Minh Parmer, ca phục vụ thứ hai." },
  },
  {
    src: img.dishGreens,
    category: "plates",
    caption: {
      en: "Nine tomatoes from Đà Lạt, salted one hour.",
      vi: "Chín giống cà chua Đà Lạt, ướp muối một tiếng.",
    },
  },
  {
    src: img.wine,
    category: "cellar",
    caption: {
      en: "What Élodie opened on a slow Tuesday.",
      vi: "Chai Élodie mở vào một thứ Ba vắng khách.",
    },
  },
  {
    src: img.dishDessert,
    category: "plates",
    span: "tall",
    caption: {
      en: "Cacao of Bà Rịa. Olive oil, flaky salt, nothing else.",
      vi: "Cacao Bà Rịa. Dầu ô liu, muối vảy, không gì thêm.",
    },
  },
  {
    src: img.bar,
    category: "cellar",
    caption: {
      en: "The last cocktail before the kitchen closes.",
      vi: "Ly cocktail cuối trước khi bếp đóng.",
    },
  },
  {
    src: img.tableSetting,
    category: "room",
    caption: { en: "Laid for the tasting.", vi: "Bàn dọn cho thực đơn nếm." },
  },
  {
    src: img.dishBread,
    category: "plates",
    caption: {
      en: "Bánh khọt, uni, kaffir. Two per person.",
      vi: "Bánh khọt, nhím biển, lá chanh. Hai cái mỗi người.",
    },
  },
  {
    src: img.privateRoom,
    category: "room",
    span: "wide",
    caption: {
      en: "Salon Parmer, set for twenty-two.",
      vi: "Salon Parmer, dọn cho hai mươi hai khách.",
    },
  },
  {
    src: img.cellarTable,
    category: "cellar",
    caption: { en: "The last pour of the evening.", vi: "Lượt rót cuối của buổi tối." },
  },
  {
    src: img.diningRoomWarm,
    category: "room",
    span: "tall",
    caption: {
      en: "Long lunch, Sunday, nobody in a hurry.",
      vi: "Bữa trưa dài, Chủ Nhật, không ai vội.",
    },
  },
  {
    src: img.pastryChef,
    category: "kitchen",
    caption: { en: "Mise en place, four o'clock.", vi: "Chuẩn bị nguyên liệu, bốn giờ chiều." },
  },
  {
    src: img.dishPork,
    category: "plates",
    caption: {
      en: "Pork jowl, claypot caramel, young coconut.",
      vi: "Má heo, nước màu kho niêu, dừa non.",
    },
  },
  {
    src: img.dishRice,
    category: "plates",
    span: "wide",
    caption: {
      en: "Cơm cháy, crab fat, burnt scallion oil.",
      vi: "Cơm cháy, gạch cua, mỡ hành cháy cạnh.",
    },
  },
];

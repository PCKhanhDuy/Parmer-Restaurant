import { img } from "./site";

// Every reader-facing string is a { en, vi } pair resolved by `t()`.
// `slug` / `id` fields stay plain — they are React keys and anchors, not copy.

/* ── Three ways to sit, shown on the homepage ─────────────────────────── */

export const experiences = [
  {
    slug: "counter",
    name: { en: "The Counter", vi: "Quầy bếp" },
    seats: { en: "8 seats", vi: "8 chỗ" },
    to: "/reservations",
    action: { en: "Book a stool", vi: "Đặt chỗ quầy" },
    image: img.counter,
    description: {
      en: "Eight stools facing the pass. The chefs plate in front of you and talk if you want them to. Tasting menu only; walk-ins are seated here first.",
      vi: "Tám ghế cao nhìn thẳng vào quầy bếp. Đầu bếp bày món ngay trước mặt bạn, và trò chuyện nếu bạn muốn. Chỉ phục vụ thực đơn nếm; khách vãng lai được xếp ở đây trước.",
    },
  },
  {
    slug: "cellar",
    name: { en: "The Cellar Table", vi: "Bàn hầm rượu" },
    seats: { en: "2 — 6 guests", vi: "2 — 6 khách" },
    to: "/private-dining#enquire",
    action: { en: "Enquire", vi: "Gửi yêu cầu" },
    image: img.cellarTable,
    description: {
      en: "One table underground, surrounded by the list. Book it with a sommelier and let them build the evening backwards from the bottles.",
      vi: "Một chiếc bàn dưới hầm, bao quanh là cả danh sách rượu. Đặt kèm sommelier và để họ dựng cả buổi tối ngược từ những chai rượu.",
    },
  },
  {
    slug: "salon",
    name: { en: "Salon Parmer", vi: "Salon Parmer" },
    seats: { en: "8 — 22 guests", vi: "8 — 22 khách" },
    to: "/private-dining",
    action: { en: "See the room", vi: "Xem phòng" },
    image: img.privateRoom,
    description: {
      en: "A private room behind the dining hall with its own entrance and service team. Bespoke menus, printed with your name on them.",
      vi: "Phòng riêng phía sau sảnh ăn, có lối vào và đội phục vụ riêng. Thực đơn đặt riêng, in tên bạn trên đó.",
    },
  },
];

/* ── Press quotes ──────────────────────────────────────────────────────── */

export const testimonials = [
  {
    author: "Nguyễn Thanh Hà",
    source: "Food & Travel Asia",
    quote: {
      en: "Parmer does the difficult thing: it cooks Vietnamese ingredients without costume. The turbot arrives whole, unadorned, and it is the best fish I ate all year.",
      vi: "Parmer làm được điều khó nhất: nấu nguyên liệu Việt mà không cần hoá trang. Con cá bơn dọn ra nguyên vẹn, không tô vẽ, và đó là món cá ngon nhất tôi ăn cả năm.",
    },
  },
  {
    author: "James Okonkwo",
    source: "Monocle",
    quote: {
      en: "The room is dark, low and unhurried. Three hours passed and nobody once tried to turn our table. That is the whole review.",
      vi: "Phòng ăn tối, trần thấp, không vội vã. Ba tiếng trôi qua và không một lần nào có người muốn dọn bàn để đón lượt khách khác. Bài đánh giá chỉ có vậy.",
    },
  },
  {
    author: "Camille Perrin",
    source: "Le Figaro Voyage",
    quote: {
      en: "A cellar this serious in a dining room this relaxed should not be possible in a city that closes early.",
      vi: "Một hầm rượu nghiêm túc đến thế trong một phòng ăn thoải mái đến thế, lẽ ra không thể tồn tại ở một thành phố đóng cửa sớm.",
    },
  },
];

/* ── Story ─────────────────────────────────────────────────────────────── */

export const timeline = [
  {
    id: "2014",
    year: { en: "2014", vi: "2014" },
    title: { en: "A shophouse on Nguyễn Huệ", vi: "Căn nhà phố trên Nguyễn Huệ" },
    body: {
      en: "Minh Parmer takes over a failing bistro with sixteen seats, a broken chiller and one charcoal grill. The grill is still here; nothing else is.",
      vi: "Minh Parmer tiếp quản một quán bistro đang thoi thóp: mười sáu chỗ ngồi, một tủ mát hỏng và một bếp than. Bếp than vẫn còn đó; mọi thứ khác thì không.",
    },
  },
  {
    id: "2017",
    year: { en: "2017", vi: "2017" },
    title: { en: "The cellar is dug", vi: "Đào hầm rượu" },
    body: {
      en: "Two years of arguing with the building's owner ends with a staircase and three hundred labels underneath the dining room.",
      vi: "Hai năm thương lượng với chủ nhà kết thúc bằng một cầu thang và ba trăm nhãn rượu nằm dưới phòng ăn.",
    },
  },
  {
    id: "2019",
    year: { en: "2019", vi: "2019" },
    title: { en: "The tasting menu begins", vi: "Thực đơn nếm ra đời" },
    body: {
      en: "Seven courses, one seating, rewritten weekly. Half the regulars threaten to leave. Most of them come back within the month.",
      vi: "Bảy món, một lượt khách, viết lại mỗi tuần. Một nửa khách quen doạ nghỉ chơi. Phần lớn quay lại trong vòng một tháng.",
    },
  },
  {
    id: "2022",
    year: { en: "2022", vi: "2022" },
    title: { en: "The farm at Đơn Dương", vi: "Nông trại Đơn Dương" },
    body: {
      en: "Four hectares in Lâm Đồng planted for the kitchen alone. Everything green on the menu now comes down the mountain on a Tuesday.",
      vi: "Bốn hecta ở Lâm Đồng trồng riêng cho gian bếp. Mọi thứ màu xanh trên thực đơn giờ đều xuống núi vào thứ Ba.",
    },
  },
  {
    id: "today",
    year: { en: "Today", vi: "Hôm nay" },
    title: { en: "Forty-eight seats", vi: "Bốn mươi tám chỗ ngồi" },
    body: {
      en: "One room, one hearth, one menu. We have been asked to open a second address eleven times and have said no eleven times.",
      vi: "Một phòng ăn, một bếp lửa, một thực đơn. Đã mười một lần có người mời mở địa điểm thứ hai, và mười một lần chúng tôi từ chối.",
    },
  },
];

export const team = [
  {
    name: "Minh Parmer",
    role: { en: "Chef–Proprietor", vi: "Bếp trưởng — Chủ nhà hàng" },
    image: img.chef,
    bio: {
      en: "Born in Huế, trained in Lyon, back home since 2011. Cooks on the pass five nights a week and will not stop.",
      vi: "Sinh ra ở Huế, học nghề ở Lyon, về nước từ 2011. Đứng bếp năm tối mỗi tuần và không có ý định dừng.",
    },
  },
  {
    name: "Élodie Trần",
    role: { en: "Head Sommelier", vi: "Trưởng bộ phận rượu" },
    image: img.sommelier,
    bio: {
      en: "Built the cellar from a shortlist of growers she has personally visited. Ask her for something strange.",
      vi: "Dựng cả hầm rượu từ danh sách những nhà làm rượu chị đã tự tay đến thăm. Cứ hỏi chị một chai gì đó lạ.",
    },
  },
  {
    name: "Lê Quốc Bảo",
    role: { en: "Pastry Chef", vi: "Bếp trưởng bánh" },
    image: img.pastryChef,
    bio: {
      en: "Runs the sweet kitchen like a separate restaurant, which is roughly what it is.",
      vi: "Điều hành bếp bánh như một nhà hàng riêng, mà thật ra nó đúng là vậy.",
    },
  },
];

export const values = [
  {
    id: "one-room",
    title: { en: "One room, one menu", vi: "Một phòng, một thực đơn" },
    body: {
      en: "We do not scale. Everything served is cooked by people whose names are on the wall by the door.",
      vi: "Chúng tôi không nhân bản. Mọi món dọn ra đều do những người có tên trên tường cạnh cửa nấu.",
    },
  },
  {
    id: "whole",
    title: { en: "Bought whole, used whole", vi: "Mua nguyên con, dùng trọn vẹn" },
    body: {
      en: "Fish arrives on the bone, animals arrive in primals. The bones go into stock the same day; nothing is ordered pre-portioned.",
      vi: "Cá về nguyên xương, thịt về nguyên tảng. Xương vào nồi nước dùng ngay trong ngày; không đặt bất cứ thứ gì đã cắt sẵn.",
    },
  },
  {
    id: "farm",
    title: { en: "Grown four hours away", vi: "Trồng cách đây bốn tiếng" },
    body: {
      en: "Our farm at Đơn Dương supplies every leaf, and what it cannot grow we buy from six families we have worked with for a decade.",
      vi: "Nông trại Đơn Dương cung cấp từng cọng rau; thứ gì trại không trồng được thì mua từ sáu gia đình đã gắn bó với chúng tôi mười năm.",
    },
  },
  {
    id: "paid",
    title: { en: "Paid properly", vi: "Trả công tử tế" },
    body: {
      en: "Service is included in the 5% charge and split across the whole team, kitchen included. Tipping is genuinely not expected.",
      vi: "Phí phục vụ nằm trong 5% và được chia cho cả đội, kể cả bếp. Tiền tip thật sự không cần thiết.",
    },
  },
];

/* ── FAQs on the booking page ──────────────────────────────────────────── */

export const faqs = [
  {
    id: "how-far",
    q: { en: "How far ahead should we book?", vi: "Nên đặt bàn trước bao lâu?" },
    a: {
      en: "The dining room opens for reservations sixty days out. Friday and Saturday evenings usually go within a week; a Tuesday is often available the same day.",
      vi: "Sổ đặt bàn mở trước sáu mươi ngày. Tối thứ Sáu và thứ Bảy thường kín trong vòng một tuần; thứ Ba thì hay còn chỗ ngay trong ngày.",
    },
  },
  {
    id: "dress",
    q: { en: "Is there a dress code?", vi: "Có quy định trang phục không?" },
    a: {
      en: "No. Come as you would to a friend's house for a long dinner — we would rather you were comfortable for three hours.",
      vi: "Không. Cứ mặc như khi tới nhà bạn bè ăn một bữa tối dài — chúng tôi muốn bạn thoải mái suốt ba tiếng hơn.",
    },
  },
  {
    id: "diet",
    q: {
      en: "Can you cook around allergies and diets?",
      vi: "Bếp có nấu riêng cho người dị ứng hoặc ăn kiêng không?",
    },
    a: {
      en: "Yes, with notice. Tell us when you book and the kitchen will write you a parallel menu — full vegetarian and vegan tastings are always available.",
      vi: "Có, nếu báo trước. Nói khi đặt bàn và bếp sẽ viết cho bạn một thực đơn song song — thực đơn nếm chay và thuần chay luôn có sẵn.",
    },
  },
  {
    id: "cancel",
    q: { en: "What is the cancellation policy?", vi: "Chính sách huỷ bàn thế nào?" },
    a: {
      en: "Cancel or change free of charge up to 24 hours before. Inside that window we hold a 500,000 VND per-guest fee on the card given at booking, waived for genuine emergencies.",
      vi: "Huỷ hoặc đổi miễn phí trước 24 giờ. Trong vòng 24 giờ, chúng tôi giữ khoản 500.000đ mỗi khách trên thẻ đã đăng ký, và miễn nếu có lý do chính đáng.",
    },
  },
  {
    id: "children",
    q: { en: "Do you seat children?", vi: "Nhà hàng có nhận trẻ em không?" },
    a: {
      en: "Warmly, at lunch and at the early dinner seating. We keep two high chairs and the kitchen is happy to cook something simple.",
      vi: "Rất hoan nghênh, vào bữa trưa và khung giờ tối sớm. Nhà hàng có hai ghế ăn cho bé, và bếp sẵn lòng nấu món đơn giản.",
    },
  },
  {
    id: "parking",
    q: { en: "Is parking available?", vi: "Có chỗ để xe không?" },
    a: {
      en: "Valet motorbike parking is at the door and there is covered car parking beneath the building next door. Mention it to the concierge and it is on us.",
      vi: "Có nhận giữ xe máy ngay cửa, và hầm gửi ô tô ở toà nhà bên cạnh. Báo với nhân viên đón khách, phí do nhà hàng chịu.",
    },
  },
];

/* ── Private dining & events ──────────────────────────────────────────── */

export const privateSpaces = [
  {
    slug: "salon",
    name: { en: "Salon Parmer", vi: "Salon Parmer" },
    image: img.privateRoom,
    seated: { en: "8 — 22 seated", vi: "8 — 22 khách ngồi" },
    standing: { en: "Up to 35 standing", vi: "Tối đa 35 khách đứng" },
    minimum: "24,000",
    lead: {
      en: "A room of its own, behind the dining hall.",
      vi: "Một phòng riêng, phía sau sảnh ăn.",
    },
    description: {
      en: "Its own entrance off the side lane, its own service team, and a door that closes. Long table or three rounds, whichever suits the evening. Menus are printed with your name on them.",
      vi: "Lối vào riêng từ con hẻm bên hông, đội phục vụ riêng, và một cánh cửa đóng được. Bàn dài hoặc ba bàn tròn, tuỳ buổi tối của bạn. Thực đơn in tên bạn trên đó.",
    },
    includes: {
      en: [
        "Dedicated maître d' and two servers",
        "Bespoke menu written with the kitchen",
        "Printed menus in your name",
        "Sound system and dimmable lighting",
        "Screen and projector on request",
      ],
      vi: [
        "Một quản lý sảnh riêng và hai nhân viên phục vụ",
        "Thực đơn đặt riêng, soạn cùng gian bếp",
        "Thực đơn in tên bạn",
        "Hệ thống âm thanh và đèn chỉnh sáng",
        "Màn chiếu và máy chiếu nếu cần",
      ],
    },
  },
  {
    slug: "cellar",
    name: { en: "The Cellar Table", vi: "Bàn hầm rượu" },
    image: img.cellarTable,
    seated: { en: "2 — 6 seated", vi: "2 — 6 khách ngồi" },
    standing: { en: "—", vi: "—" },
    minimum: "9,000",
    lead: {
      en: "One table, underground, surrounded by the list.",
      vi: "Một chiếc bàn dưới hầm, bao quanh là danh sách rượu.",
    },
    description: {
      en: "Book it with a sommelier and let Élodie build the evening backwards from the bottles. The kitchen cooks to the wine rather than the other way round — the only table in the house where that happens.",
      vi: "Đặt kèm sommelier và để Élodie dựng cả buổi tối ngược từ những chai rượu. Bếp nấu theo rượu chứ không phải ngược lại — chiếc bàn duy nhất trong nhà làm được điều đó.",
    },
    includes: {
      en: [
        "Sommelier at the table all evening",
        "Menu written to the bottles, not the reverse",
        "Access to library vintages not on the list",
        "Two hours minimum, no hard finish",
      ],
      vi: [
        "Sommelier ở cạnh bàn suốt buổi tối",
        "Thực đơn viết theo rượu, không phải ngược lại",
        "Được mở cả những chai lưu trữ không có trong danh sách",
        "Tối thiểu hai tiếng, không giới hạn giờ kết thúc",
      ],
    },
  },
  {
    slug: "buyout",
    name: { en: "The Whole Room", vi: "Trọn phòng ăn" },
    image: img.diningRoom,
    seated: { en: "40 — 48 seated", vi: "40 — 48 khách ngồi" },
    standing: { en: "Up to 80 standing", vi: "Tối đa 80 khách đứng" },
    minimum: "68,000",
    lead: {
      en: "Forty-eight seats, one hearth, and nobody else in it.",
      vi: "Bốn mươi tám chỗ, một bếp lửa, và không có ai khác.",
    },
    description: {
      en: "We close the book and the restaurant is yours from six until late. Available Tuesday to Thursday year round, and on weekends from November through February with longer notice.",
      vi: "Chúng tôi đóng sổ đặt bàn và nhà hàng là của bạn từ sáu giờ tối tới khuya. Nhận từ thứ Ba đến thứ Năm quanh năm, và cuối tuần từ tháng Mười Một đến tháng Hai nếu đặt sớm hơn.",
    },
    includes: {
      en: [
        "Exclusive use of the dining room and bar",
        "Full brigade and floor team",
        "Canapé reception at the counter",
        "Cellar opened for the evening",
        "Late licence to 01:00",
      ],
      vi: [
        "Toàn quyền sử dụng phòng ăn và quầy bar",
        "Trọn đội bếp và đội phục vụ",
        "Tiệc canapé đón khách tại quầy",
        "Mở hầm rượu suốt buổi tối",
        "Được phép phục vụ tới 01:00",
      ],
    },
  },
];

export const eventFormats = [
  {
    id: "seated",
    name: { en: "Seated dinner", vi: "Tiệc ngồi" },
    detail: {
      en: "Four or seven courses, served to the whole table. The format we do best and the one most nights end up being.",
      vi: "Bốn hoặc bảy món, dọn cho cả bàn. Đây là dạng chúng tôi làm tốt nhất, và cũng là dạng phần lớn các buổi tối kết thúc ở đó.",
    },
  },
  {
    id: "reception",
    name: { en: "Standing reception", vi: "Tiệc đứng" },
    detail: {
      en: "Fifteen canapés circulating, the counter turned into a raw bar, and the hearth working in full view.",
      vi: "Mười lăm món canapé đi vòng, quầy bếp biến thành quầy hải sản sống, và bếp lửa đỏ ngay trước mắt khách.",
    },
  },
  {
    id: "wine",
    name: { en: "Wine dinner", vi: "Tiệc rượu vang" },
    detail: {
      en: "Six bottles chosen first, six courses written to them. Élodie talks between each, briefly.",
      vi: "Chọn sáu chai trước, rồi viết sáu món theo chúng. Élodie nói vài lời giữa mỗi lượt, ngắn thôi.",
    },
  },
  {
    id: "lunch",
    name: { en: "Working lunch", vi: "Tiệc trưa làm việc" },
    detail: {
      en: "Three courses inside ninety minutes, screen and power at the table, coffee that is actually good.",
      vi: "Ba món trong chín mươi phút, có màn chiếu và ổ điện tại bàn, và cà phê thật sự ngon.",
    },
  },
];

export const eventMenus = [
  {
    id: "set-four",
    name: { en: "Set Four", vi: "Set bốn món" },
    price: 1650,
    courses: { en: "4 courses", vi: "4 món" },
    note: {
      en: "Two starters to share, a main, a sweet. The easiest place to start.",
      vi: "Hai món khai vị dùng chung, một món chính, một món ngọt. Điểm khởi đầu dễ nhất.",
    },
  },
  {
    id: "menu-parmer",
    name: { en: "Menu Parmer", vi: "Menu Parmer" },
    price: 2850,
    courses: { en: "7 courses", vi: "7 món" },
    note: {
      en: "The house tasting, cooked for the room. Wine pairing from 1,650.",
      vi: "Thực đơn nếm của nhà, nấu cho cả phòng. Rượu kèm từ 1.650.",
    },
  },
  {
    id: "reception",
    name: { en: "Reception", vi: "Tiệc đứng" },
    price: 1200,
    courses: { en: "15 canapés", vi: "15 món canapé" },
    note: {
      en: "Per guest, ninety minutes of service, raw bar included.",
      vi: "Tính theo khách, chín mươi phút phục vụ, đã gồm quầy hải sản sống.",
    },
  },
];

export const privateFaqs = [
  {
    id: "lead-time",
    q: {
      en: "How far ahead should we book a private event?",
      vi: "Nên đặt tiệc riêng trước bao lâu?",
    },
    a: {
      en: "Salon Parmer is usually available three to four weeks out; a full buyout wants six to eight. December books by September — every year, without fail.",
      vi: "Salon Parmer thường còn trống trước ba đến bốn tuần; thuê trọn phòng nên đặt trước sáu đến tám tuần. Tháng Mười Hai luôn kín từ tháng Chín — năm nào cũng vậy.",
    },
  },
  {
    id: "minimum",
    q: { en: "How do minimum spends work?", vi: "Mức chi tối thiểu tính thế nào?" },
    a: {
      en: "The figure quoted is a minimum food-and-beverage spend in thousands of VND, before service and VAT. It is not a hire fee — every đồng of it is spent on what you eat and drink.",
      vi: "Con số nêu ra là mức chi tối thiểu cho đồ ăn và thức uống, tính theo nghìn đồng, chưa gồm phí phục vụ và VAT. Đó không phải phí thuê phòng — từng đồng đều dùng cho những gì bạn ăn và uống.",
    },
  },
  {
    id: "bespoke",
    q: {
      en: "Can the kitchen write a menu around us?",
      vi: "Bếp có soạn thực đơn riêng cho nhóm chúng tôi không?",
    },
    a: {
      en: "That is the point of the room. Send us the guest list's restrictions and a sentence about the occasion, and the kitchen drafts something within three days for you to argue with.",
      vi: "Đó chính là lý do phòng riêng tồn tại. Gửi cho chúng tôi các hạn chế ăn uống của khách và một câu về dịp này, bếp sẽ soạn bản nháp trong ba ngày để bạn góp ý.",
    },
  },
  {
    id: "deposit",
    q: { en: "What about a deposit?", vi: "Đặt cọc thế nào?" },
    a: {
      en: "Thirty percent confirms the date, refundable up to fourteen days before. The balance is settled on the night.",
      vi: "Cọc ba mươi phần trăm để giữ ngày, hoàn lại nếu huỷ trước mười bốn ngày. Phần còn lại thanh toán trong tối diễn ra tiệc.",
    },
  },
  {
    id: "corkage",
    q: { en: "Can we bring our own wine?", vi: "Chúng tôi mang rượu riêng được không?" },
    a: {
      en: "Yes, up to two bottles per six guests, at 800,000 VND corkage each. We waive it entirely for anything the cellar does not already stock.",
      vi: "Được, tối đa hai chai cho mỗi sáu khách, phí mở chai 800.000đ một chai. Miễn hoàn toàn với những chai hầm rượu của chúng tôi chưa có.",
    },
  },
  {
    id: "access",
    q: {
      en: "Is the room accessible?",
      vi: "Không gian có tiếp cận được bằng xe lăn không?",
    },
    a: {
      en: "Salon Parmer and the main dining room are step-free from the side entrance, with an accessible bathroom on the same floor. The cellar is reached by stairs only — we are sorry about that, and will happily set the cellar experience upstairs instead.",
      vi: "Salon Parmer và phòng ăn chính không có bậc thang nếu vào từ lối bên hông, và có nhà vệ sinh tiếp cận được ở cùng tầng. Hầm rượu chỉ xuống được bằng cầu thang — chúng tôi rất tiếc về điều đó, và sẵn lòng dọn trải nghiệm hầm rượu lên tầng trên.",
    },
  },
];

/* ── Gift cards ───────────────────────────────────────────────────────── */

export const giftCardValues = [
  {
    value: 1500,
    note: { en: "Lunch for two, comfortably.", vi: "Bữa trưa cho hai người, thoải mái." },
  },
  {
    value: 2850,
    note: { en: "One seat at Menu Parmer.", vi: "Một suất Menu Parmer." },
  },
  {
    value: 5700,
    note: { en: "The tasting menu, for two.", vi: "Thực đơn nếm, cho hai người." },
  },
  {
    value: 9000,
    note: {
      en: "The tasting with the pairing, for two.",
      vi: "Thực đơn nếm kèm rượu, cho hai người.",
    },
  },
];

export const giftCardSteps = [
  {
    id: "amount",
    title: { en: "Choose an amount", vi: "Chọn mệnh giá" },
    body: {
      en: "Any value you like — the four below are simply the ones people pick most. Cards are never for a specific dish, so the kitchen can change the menu without spoiling your gift.",
      vi: "Bất kỳ con số nào bạn muốn — bốn mức dưới đây chỉ là những mức được chọn nhiều nhất. Thẻ không gắn với món cụ thể nào, nên bếp có đổi thực đơn cũng không ảnh hưởng tới món quà.",
    },
  },
  {
    id: "message",
    title: { en: "Tell us who it is for", vi: "Cho biết thẻ dành tặng ai" },
    body: {
      en: "We hand-write the card in the office, the same day. Say what the occasion is and Vy will find the right words, or leave it blank and we will keep it plain.",
      vi: "Chúng tôi viết tay tấm thẻ ngay trong ngày. Nói cho biết đây là dịp gì và Vy sẽ tìm giúp lời phù hợp, hoặc để trống thì thẻ sẽ để mộc.",
    },
  },
  {
    id: "delivery",
    title: { en: "Posted or collected", vi: "Gửi hoặc nhận tại chỗ" },
    body: {
      en: "Letterpress card in a sleeve, posted anywhere in Việt Nam within two days, or held at the door for whoever is collecting. Digital by email if you have left it late — no judgement.",
      vi: "Thẻ in nổi đựng trong bao giấy, gửi đi bất cứ đâu trong nước trong hai ngày, hoặc giữ tại cửa cho người đến nhận. Gửi email nếu bạn đã hơi trễ — không sao cả.",
    },
  },
];

export const giftCardFaqs = [
  {
    id: "validity",
    q: { en: "How long is a card valid?", vi: "Thẻ có hạn dùng bao lâu?" },
    a: {
      en: "Twenty-four months from the date it is issued, which is well beyond what the law requires. If one lapses by a few weeks, telephone us — we have never turned anyone away over it.",
      vi: "Hai mươi bốn tháng kể từ ngày phát hành, dài hơn mức luật yêu cầu khá nhiều. Nếu trễ vài tuần, cứ gọi cho chúng tôi — chưa từng có ai bị từ chối vì chuyện đó.",
    },
  },
  {
    id: "partial",
    q: { en: "Can it be spent in parts?", vi: "Có dùng nhiều lần được không?" },
    a: {
      en: "Yes. The balance stays on the card until it is used up, and we will tell you what is left every time it is presented.",
      vi: "Được. Số dư nằm trên thẻ cho tới khi dùng hết, và mỗi lần xuất trình chúng tôi sẽ báo bạn còn lại bao nhiêu.",
    },
  },
  {
    id: "covers",
    q: {
      en: "Does it cover wine and service?",
      vi: "Thẻ có dùng cho rượu và phí phục vụ không?",
    },
    a: {
      en: "It covers the whole bill — food, cellar, the 5% service charge and VAT. There is nothing it cannot be spent on.",
      vi: "Thẻ dùng cho toàn bộ hoá đơn — đồ ăn, rượu, 5% phí phục vụ và VAT. Không có khoản nào bị loại trừ.",
    },
  },
  {
    id: "event",
    q: { en: "Can I buy one for a private event?", vi: "Mua thẻ cho tiệc riêng được không?" },
    a: {
      en: "For anything above 9,000 we would rather talk it through, since it usually turns into a deposit on a private evening instead. Use the private dining enquiry form and we will call you.",
      vi: "Với mức trên 9.000 chúng tôi muốn trao đổi trực tiếp, vì thường nó sẽ thành khoản cọc cho một buổi tiệc riêng. Dùng form yêu cầu tiệc riêng và chúng tôi sẽ gọi lại.",
    },
  },
  {
    id: "lost",
    q: { en: "What if it is lost?", vi: "Nếu làm mất thẻ thì sao?" },
    a: {
      en: "Each card carries a code we hold on file. Tell us the code, or the name and rough date of purchase, and we will reissue it once.",
      vi: "Mỗi thẻ có một mã được lưu trong hồ sơ. Cho chúng tôi biết mã, hoặc tên người mua và khoảng thời gian mua, chúng tôi sẽ cấp lại một lần.",
    },
  },
];

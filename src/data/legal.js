import { site } from "./site";

// Plain-language policies. These are a starting draft written to be readable,
// not a substitute for a lawyer reviewing them before the site goes live.
// Blocks carry an `id` so React keys never depend on translated text.

export const lastUpdated = { en: "1 August 2026", vi: "1 tháng 8, 2026" };

export const legalSections = [
  {
    id: "privacy",
    title: { en: "Privacy", vi: "Quyền riêng tư" },
    intro: {
      en: "We collect the least we can get away with, keep it only as long as it is useful, and never sell it.",
      vi: "Chúng tôi thu thập ít nhất có thể, giữ đúng chừng nào còn cần, và không bao giờ bán đi.",
    },
    blocks: [
      {
        id: "what",
        heading: { en: "What we hold", vi: "Chúng tôi lưu những gì" },
        body: [
          {
            en: "When you book a table we keep your name, email, telephone number, party size, the date and time, and anything you tell us about allergies, diets or the occasion. That last part is the whole reason the kitchen can cook around you, so it is stored with the booking.",
            vi: "Khi bạn đặt bàn, chúng tôi lưu tên, email, số điện thoại, số khách, ngày giờ, và mọi thông tin bạn cho biết về dị ứng, chế độ ăn hay dịp đặc biệt. Phần cuối chính là lý do bếp có thể nấu riêng cho bạn, nên nó được lưu cùng đơn đặt bàn.",
          },
          {
            en: "If you write to us through the site we keep the message and your contact details until the conversation is finished. If you join The Weekly Card we keep your email address and nothing else.",
            vi: "Nếu bạn gửi tin nhắn qua website, chúng tôi giữ nội dung và thông tin liên hệ cho tới khi trao đổi kết thúc. Nếu bạn đăng ký Thư Thứ Ba, chúng tôi chỉ giữ địa chỉ email.",
          },
        ],
      },
      {
        id: "why",
        heading: { en: "Why we hold it", vi: "Vì sao chúng tôi lưu" },
        body: [
          {
            en: "To hold your table, to cook the right food, and to reach you if something changes. Marketing email is sent only to people who ticked the box, and every message carries a one-click unsubscribe.",
            vi: "Để giữ bàn cho bạn, để nấu đúng món, và để liên hệ nếu có thay đổi. Email quảng bá chỉ gửi cho người đã tích chọn, và thư nào cũng có nút huỷ đăng ký một chạm.",
          },
        ],
      },
      {
        id: "how-long",
        heading: { en: "How long", vi: "Lưu trong bao lâu" },
        body: [
          {
            en: "Booking records are kept for twenty-four months so we recognise regulars and remember their allergies. Enquiries are deleted twelve months after they are closed. Newsletter subscriptions last until you unsubscribe.",
            vi: "Hồ sơ đặt bàn giữ hai mươi bốn tháng để chúng tôi nhận ra khách quen và nhớ dị ứng của họ. Các yêu cầu liên hệ được xoá sau mười hai tháng kể từ khi khép lại. Đăng ký nhận thư giữ tới khi bạn huỷ.",
          },
        ],
      },
      {
        id: "who",
        heading: { en: "Who else sees it", vi: "Ai khác nhìn thấy" },
        body: [
          {
            en: "Our booking database is hosted by Supabase, and confirmation email is sent through an email provider. Neither uses your data for anything but running the service for us. We do not sell, rent or share guest data with anybody else, ever.",
            vi: "Cơ sở dữ liệu đặt bàn đặt tại Supabase, và email xác nhận gửi qua một nhà cung cấp email. Cả hai chỉ dùng dữ liệu để vận hành dịch vụ cho chúng tôi. Chúng tôi không bán, không cho thuê, không chia sẻ dữ liệu khách với bất kỳ ai.",
          },
        ],
      },
      {
        id: "rights",
        heading: { en: "Your rights", vi: "Quyền của bạn" },
        body: [
          {
            en: `Ask us for a copy of what we hold, ask us to correct it, or ask us to delete it — write to ${site.contact.reservations} and we will act within thirty days. Deleting a booking that has not happened yet means cancelling it, so we will confirm before we do.`,
            vi: `Bạn có thể yêu cầu bản sao dữ liệu, yêu cầu sửa, hoặc yêu cầu xoá — gửi email tới ${site.contact.reservations}, chúng tôi xử lý trong ba mươi ngày. Xoá một đơn đặt bàn chưa diễn ra đồng nghĩa với huỷ bàn, nên chúng tôi sẽ hỏi lại trước khi làm.`,
          },
        ],
      },
    ],
  },
  {
    id: "terms",
    title: { en: "Booking terms", vi: "Điều khoản đặt bàn" },
    intro: {
      en: "The short version: turn up, or tell us you cannot. Everything below follows from that.",
      vi: "Nói ngắn gọn: hãy đến, hoặc báo rằng bạn không đến được. Mọi điều bên dưới đều bắt nguồn từ đó.",
    },
    blocks: [
      {
        id: "holding",
        heading: { en: "Holding your table", vi: "Giữ bàn" },
        body: [
          {
            en: "Tables are held for fifteen minutes past the booked time. After that we may release it, though we will always try your telephone first.",
            vi: "Bàn được giữ thêm mười lăm phút sau giờ đã đặt. Quá thời gian đó chúng tôi có thể trả bàn, nhưng luôn gọi điện cho bạn trước.",
          },
          {
            en: "The dining room runs one seating an evening. Your table is yours for as long as you want it — we will not ask you to leave.",
            vi: "Phòng ăn chỉ nhận một lượt khách mỗi tối. Bàn là của bạn chừng nào bạn còn muốn ngồi — sẽ không có ai mời bạn về.",
          },
        ],
      },
      {
        id: "cancel",
        heading: { en: "Changes and cancellations", vi: "Đổi và huỷ" },
        body: [
          {
            en: "Change or cancel free of charge up to twenty-four hours before, online or by telephone. Inside that window we may charge 500,000 VND per guest against the card given at booking.",
            vi: "Đổi hoặc huỷ miễn phí trước hai mươi bốn giờ, qua website hoặc điện thoại. Trong vòng hai mươi bốn giờ, chúng tôi có thể thu 500.000đ mỗi khách trên thẻ đã đăng ký khi đặt bàn.",
          },
          {
            en: "We have never charged anyone who telephoned with a genuine reason. Illness, a delayed flight, a family emergency — tell us and it is waived.",
            vi: "Chúng tôi chưa từng thu của ai gọi điện báo với lý do chính đáng. Ốm đau, chuyến bay trễ, việc gấp trong nhà — cứ báo và khoản đó được miễn.",
          },
        ],
      },
      {
        id: "large",
        heading: { en: "Large parties and private hire", vi: "Nhóm đông và thuê riêng" },
        body: [
          {
            en: "Parties of nine or more and all private hire are confirmed by a thirty percent deposit, refundable up to fourteen days before the date. Minimum spends are food and beverage only and are never a hire fee.",
            vi: "Nhóm từ chín người và mọi trường hợp thuê riêng được xác nhận bằng khoản cọc ba mươi phần trăm, hoàn lại nếu huỷ trước mười bốn ngày. Mức chi tối thiểu chỉ tính đồ ăn và thức uống, không bao giờ là phí thuê phòng.",
          },
        ],
      },
      {
        id: "allergies",
        heading: { en: "Allergies", vi: "Dị ứng" },
        body: [
          {
            en: "The kitchen will cook around any allergy told to us at the time of booking. It is a single room with one hearth, so while we take every reasonable precaution we cannot promise an environment entirely free of any given allergen. If a trace would be dangerous, telephone and speak to the kitchen directly before booking.",
            vi: "Bếp sẽ nấu tránh mọi loại dị ứng được báo lúc đặt bàn. Đây là một gian bếp duy nhất với một bếp lửa, nên dù đã đề phòng hết mức, chúng tôi không thể cam kết môi trường hoàn toàn không có một dị nguyên nào đó. Nếu chỉ một lượng nhỏ cũng nguy hiểm, hãy gọi điện và trao đổi trực tiếp với bếp trước khi đặt.",
          },
        ],
      },
      {
        id: "prices",
        heading: { en: "Prices", vi: "Giá" },
        body: [
          {
            en: "Menu prices are shown in thousands of VND. A 5% service charge and VAT are added to the final bill. Service is split across the whole team, kitchen included, and tipping on top is genuinely not expected.",
            vi: "Giá trên thực đơn tính theo nghìn đồng. Hoá đơn cuối cộng thêm 5% phí phục vụ và VAT. Phí phục vụ được chia cho cả đội, kể cả bếp, và tiền tip thêm thật sự không cần thiết.",
          },
        ],
      },
    ],
  },
  {
    id: "cookies",
    title: { en: "Cookies", vi: "Cookie" },
    intro: {
      en: "There is no tracking on this site and no cookie banner, because there is nothing to consent to.",
      vi: "Trang này không theo dõi ai và cũng không có thanh cookie, đơn giản vì không có gì để bạn phải đồng ý.",
    },
    blocks: [
      {
        id: "stores",
        heading: { en: "What the site stores", vi: "Trang web lưu gì" },
        body: [
          {
            en: "No advertising cookies, no analytics cookies, no third-party trackers, no pixels.",
            vi: "Không cookie quảng cáo, không cookie phân tích, không mã theo dõi của bên thứ ba, không pixel.",
          },
          {
            en: "Your browser keeps a small amount of data locally so a half-finished booking is not lost if you reload. It never leaves your device and we cannot read it.",
            vi: "Trình duyệt của bạn giữ một lượng nhỏ dữ liệu ngay trên máy để đơn đặt bàn dở dang không mất khi tải lại trang. Dữ liệu đó không rời khỏi thiết bị và chúng tôi không đọc được.",
          },
        ],
      },
      {
        id: "third-party",
        heading: { en: "Things loaded from elsewhere", vi: "Những thứ tải từ nơi khác" },
        body: [
          {
            en: "Typefaces come from Google Fonts, photographs from an image host, and the map on the contact page is embedded from Google Maps. Those providers see your IP address the way they would on any site that embeds them. Nothing about your visit is passed to them by us.",
            vi: "Phông chữ lấy từ Google Fonts, ảnh từ một dịch vụ lưu trữ hình, và bản đồ ở trang liên hệ nhúng từ Google Maps. Các bên đó thấy địa chỉ IP của bạn giống như trên bất kỳ trang nào có nhúng họ. Chúng tôi không gửi cho họ bất cứ thông tin nào về lượt truy cập của bạn.",
          },
        ],
      },
    ],
  },
  {
    id: "accessibility",
    title: { en: "Accessibility", vi: "Khả năng tiếp cận" },
    intro: {
      en: "Both the building and this website should work for everyone. Where they do not, we would like to know.",
      vi: "Cả toà nhà lẫn website này đều nên dùng được với tất cả mọi người. Chỗ nào chưa được, chúng tôi mong được biết.",
    },
    blocks: [
      {
        id: "restaurant",
        heading: { en: "The restaurant", vi: "Tại nhà hàng" },
        body: [
          {
            en: "The main dining room and Salon Parmer are step-free from the side entrance on the lane, and there is an accessible bathroom on the same floor. The cellar is reached by a narrow staircase only — we will happily set the cellar experience upstairs instead, with the same sommelier and the same bottles.",
            vi: "Phòng ăn chính và Salon Parmer không có bậc thang nếu vào từ lối bên hông trong hẻm, và có nhà vệ sinh tiếp cận được ở cùng tầng. Hầm rượu chỉ xuống được bằng một cầu thang hẹp — chúng tôi sẵn lòng dọn trải nghiệm hầm rượu lên tầng trên, vẫn sommelier đó và vẫn những chai đó.",
          },
          {
            en: "Tell us when you book if you are arriving in a wheelchair and we will hold a table with the room to use it properly.",
            vi: "Hãy báo khi đặt bàn nếu bạn dùng xe lăn, chúng tôi sẽ giữ một bàn đủ rộng để bạn di chuyển thoải mái.",
          },
        ],
      },
      {
        id: "website",
        heading: { en: "This website", vi: "Website này" },
        body: [
          {
            en: "Built to WCAG 2.1 AA as a target: keyboard operable throughout, visible focus, text that survives being zoomed, and colour contrast checked against the palette. All animation stops if your device asks for reduced motion.",
            vi: "Xây theo mục tiêu WCAG 2.1 AA: thao tác được hoàn toàn bằng bàn phím, viền focus rõ, chữ không vỡ khi phóng to, và độ tương phản màu đã được kiểm tra theo bảng màu. Mọi chuyển động sẽ tắt nếu thiết bị của bạn yêu cầu giảm hiệu ứng.",
          },
          {
            en: `If something here blocks you, write to ${site.contact.press} and it will be fixed rather than filed.`,
            vi: `Nếu có gì trên đây cản trở bạn, hãy gửi email tới ${site.contact.press} — nó sẽ được sửa chứ không phải được lưu vào hồ sơ.`,
          },
        ],
      },
    ],
  },
];

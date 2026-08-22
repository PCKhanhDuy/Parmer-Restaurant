# Parmer Restaurants

A fine-dining website for **Parmer Restaurants** — District 1, Saigon. Menu, gallery,
private dining, story, contact, and a three-step reservation flow that is ready to sit
on Supabase without touching a single component.

Song ngữ EN / VI. React 18 · Vite 5 · Tailwind CSS 4 · Framer Motion · Lenis · lucide-react

---

## Chạy dự án

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # -> dist/
npm run preview  # xem thử bản build
```

Không cần cấu hình gì thêm — site chạy hoàn chỉnh trên dữ liệu tĩnh trong `src/data/`.

---

## Bộ nhận diện thương hiệu

| | |
|---|---|
| **Display** | Fraunces — serif ấm, có trục quang học; chạy với `SOFT 0, WONK 0` để lấy dáng cổ điển |
| **Sans** | Be Vietnam Pro — geometric, và là font *có đủ glyph tiếng Việt* (xem ghi chú dưới) |
| **Ink** `#14120F` | Nền tối ám nâu, không phải đen thuần |
| **Bone** `#F4EFE6` / **Parchment** `#E7DFD0` | Nền sáng, luân phiên giữa các section |
| **Claret** `#6E2639` | Màu nhấn duy nhất — CTA, trạng thái active, eyebrow |
| **Brass** `#A98A4B` | Chỉ dùng cho hairline, ornament, chi tiết nhỏ |

Logo là một **mái vòm** — cửa của căn shophouse trên Nguyễn Huệ — vẽ bằng nét mảnh
với chữ P đặt bằng font display bên dưới ([`src/components/Logo.jsx`](src/components/Logo.jsx)).
Nó kế thừa `currentColor` nên dùng được trên cả nền sáng lẫn nền tối mà không cần biến thể.

Toàn bộ token nằm trong khối `@theme` của [`src/index.css`](src/index.css) —
đổi màu hoặc font ở đúng một chỗ.

> **Vì sao không dùng Jost:** Jost trên Google Fonts **không có subset `vietnamese`**.
> Nó thiếu toàn bộ dải U+1EA0–1EF1 (ạ ế ệ ộ ữ ợ…), nên mọi nguyên âm có dấu sẽ rơi
> về font hệ thống — chữ Việt và chữ Anh hiện bằng hai font khác nhau. Be Vietnam Pro
> cùng tinh thần geometric nhưng phủ đủ tiếng Việt. Fraunces thì đã có sẵn subset
> `vietnamese` nên phần tiêu đề giữ nguyên.

---

## Song ngữ EN / VI

Không dùng thư viện i18n và không có file "dictionary" phải giữ đồng bộ. **Mỗi chuỗi
được viết dạng `{ en, vi }` ngay cạnh thứ nó mô tả**, và hàm `t()` chọn theo ngôn ngữ
đang bật:

```jsx
const t = useT();
t(dish.name)          // từ src/data/menu.js
t(copy.hero.lineOne)  // từ src/data/copy.js
```

Chuỗi thuần (số điện thoại, tên riêng, giá) đi qua `t()` mà không đổi, nên phần nào
chưa dịch vẫn hiển thị bình thường thay vì vỡ.

- **Nội dung**: `src/data/copy.js` (chrome + trang chủ), `src/data/copyPages.js`
  (các trang trong), còn lại nằm ngay trong `menu.js` · `content.js` · `gallery.js`
  · `legal.js` · `site.js`.
- **Cơ chế**: [`src/lib/i18n.jsx`](src/lib/i18n.jsx) — context + `t()` + lưu lựa chọn.
- **Thứ tự ưu tiên khi mở trang**: `?lang=vi` trên URL → lựa chọn đã lưu trong
  localStorage → ngôn ngữ trình duyệt → mặc định EN.
- **Nút chuyển**: EN | VI ở header (desktop), trong drawer (mobile) và ở footer.
- Đổi ngôn ngữ cập nhật luôn `<html lang>`, `<title>`, meta description,
  `og:locale`, và JSON-LD — không cần tải lại trang.
- **hreflang**: mỗi trang khai báo `alternate` cho `?lang=en` / `?lang=vi` và một
  `x-default`.

### Điều cần biết khi thêm nội dung

Giá trị nào **được lưu vào database hoặc gửi vào email cho nhân viên** thì giữ
nguyên tiếng Anh, chỉ phần nhãn hiển thị mới dịch. Ví dụ chip "Dịp" ở trang đặt bàn
lưu `"Birthday"` dù khách đang xem tiếng Việt — nhân viên đọc một ngôn ngữ, không
phải hai.

Khi thêm mảng dữ liệu mới, **đừng dùng chuỗi đã dịch làm React key** (`{en, vi}` đều
stringify thành `[object Object]` nên mọi key sẽ trùng nhau). Các mảng đều đã có
trường `id` hoặc `slug` cho việc này.

---

## Cấu trúc

```
src/
  data/          site.js · menu.js · content.js · gallery.js · legal.js
                 copy.js · copyPages.js · copyAdmin.js  ← chữ, EN cạnh VI
  lib/           i18n.jsx · auth.jsx · api.js · admin.js · supabase.js ·
                 utils.js · motion.js · seo.js
  components/    Navbar · Footer · Logo · UI · Figure · Reveal · Marquee ·
                 PageHeader · SmoothScroll · Lightbox · Accordion · LanguageToggle
  sections/      Hero · Intro · Signatures · Tasting · Experiences ·
                 ChefQuote · GalleryStrip · Press · ReserveCTA
  pages/         Home · Menu · Reservations · ManageBooking · PrivateDining ·
                 Gallery · GiftCards · Story · Contact · Legal · NotFound
  pages/admin/   AdminLayout · AdminLogin · AdminDashboard ·
                 AdminBook · AdminInbox · AdminList
supabase/
  schema.sql     bảng + RLS công khai + seed
  admin.sql      bảng staff + policy cho nhân viên (chạy sau schema.sql)
public/
  robots.txt · sitemap.xml · _redirects · favicon.svg
vercel.json      rewrite SPA + cache header cho /assets
```

Trang chủ nằm trong bundle đầu tiên; chín trang còn lại `React.lazy` nên tải theo nhu cầu.

---

## Kết nối Supabase

1. Tạo project trên [supabase.com](https://supabase.com).
2. Mở **SQL Editor**, dán toàn bộ [`supabase/schema.sql`](supabase/schema.sql) và chạy.
3. Copy `.env.example` thành `.env`:

```env
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOi...
```

4. Chạy tiếp [`supabase/admin.sql`](supabase/admin.sql) nếu muốn dùng trang quản trị.
5. Restart `npm run dev`. Xong.

Không có component nào import Supabase trực tiếp. Mọi thứ đi qua
[`src/lib/api.js`](src/lib/api.js), và mỗi hàm ở đó có hai nhánh — query thật và
fallback tĩnh:

| Hàm | Bảng / view |
|---|---|
| `getMenu()` | `menu_categories` + `menu_items` |
| `getTastingMenu()` | `tasting_menus` |
| `getAvailability(date, service)` | view `reservation_load` (đếm số khách mỗi khung giờ) |
| `createReservation(input)` | `reservations` |
| `sendEnquiry(input)` | `enquiries` (dùng chung cho contact, private dining, gift card) |
| `subscribe(email)` | `subscribers` |
| `lookupReservation(ref, email)` | RPC `lookup_reservation` |
| `cancelReservation(ref, email)` | RPC `cancel_reservation` |

Phía nhân viên đi qua [`src/lib/admin.js`](src/lib/admin.js) với đúng cấu trúc
hai nhánh như vậy: `listReservations` · `updateReservationStatus` ·
`getServiceSummary` (RPC `service_summary`) · `listEnquiries` ·
`setEnquiryHandled` · `listSubscribers` · `removeSubscriber`.

SDK `@supabase/supabase-js` được **dynamic import**, nên khi chưa cấu hình `.env`
thì bundle không hề chứa nó.

### Về bảo mật (RLS)

Schema bật Row Level Security trên tất cả các bảng:

- Menu: ai cũng `select` được.
- `reservations` / `enquiries` / `subscribers`: chỉ `insert`, **không** có policy `select`.
  Khách không bao giờ đọc được booking của người khác.
- Vì vậy phần hiển thị "còn bao nhiêu chỗ" đọc qua view tổng hợp `reservation_load`
  chứ không đọc thẳng bảng, và `createReservation` không yêu cầu Postgres trả về row.
- Trang **quản lý đặt bàn** đi qua hai hàm `security definer` (`lookup_reservation`,
  `cancel_reservation`) — **bắt buộc cả mã đặt bàn lẫn email**. Mã không thôi không
  bao giờ mở được booking, và bảng vẫn không đọc trực tiếp được.

Nhân viên xem sổ đặt bàn qua Supabase Dashboard, hoặc qua một trang admin dùng
`service_role` key ở phía server (đừng bao giờ đặt key đó vào frontend).

### Việc nên làm tiếp khi lên production

- Gửi email xác nhận: Supabase **Edge Function** + Resend, trigger `after insert on reservations`.
- Chống spam form: bật Supabase Captcha hoặc thêm rate limit ở Edge Function.
- Chặn double-booking: thêm unique constraint / kiểm tra sức chứa trong một `rpc()`
  thay vì insert thẳng, để tránh race condition khi hai người đặt cùng khung giờ.
- Rate limit cho `lookup_reservation`: mã đặt bàn chỉ 6 ký tự, nên dù đã bắt buộc
  đúng email, vẫn nên thêm captcha hoặc giới hạn số lần thử theo IP ở Edge Function
  trước khi mở cho công chúng.

---

## Nội dung cần thay

Tất cả nằm trong `src/data/`:

- **`site.js`** — tên, địa chỉ, điện thoại, email, giờ mở cửa, mạng xã hội, số liệu,
  và `img` (toàn bộ URL ảnh gom về một chỗ).
- **`menu.js`** — tasting menu + 7 nhóm món. Giá lưu bằng **nghìn VND**, đúng như in trên card.
- **`content.js`** — không gian, review, timeline, đội ngũ, giá trị, FAQ, và toàn
  bộ dữ liệu private dining (3 phòng, sức chứa, minimum spend, set menu, FAQ riêng).
- **`gallery.js`** — danh sách ảnh gallery: `src`, `category`, `span`
  (`tall` / `wide` điều khiển nhịp masonry) và caption. Marquee ở trang chủ cũng
  đọc từ đúng file này.

Ảnh hiện đang trỏ tới Unsplash. Thay bằng ảnh thật bằng cách sửa `img` trong `site.js` —
component [`Figure`](src/components/Figure.jsx) đã tự xử lý skeleton lúc tải và
fallback màu thương hiệu nếu ảnh lỗi.

---

## Trang quản trị `/admin`

Phần vận hành cho nhân viên, tách hẳn khỏi trang khách: chrome riêng, bundle
riêng, không có trong sitemap và bị chặn trong `robots.txt`.

| Màn hình | Làm gì |
|---|---|
| `/admin` — **Ca làm** | Số khách hôm nay, lượt đặt, đơn chờ xác nhận, tải 7 ngày tới (ngày nghỉ hiện "—" chứ không phải 0), danh sách bàn hôm nay, và ô "cần xử lý" |
| `/admin/book` — **Sổ đặt bàn** | Lọc theo khoảng ngày + trạng thái + tìm theo tên/email/mã. Mở rộng từng dòng để xem ghi chú dị ứng, dịp, liên hệ, và đổi trạng thái. Xuất CSV |
| `/admin/inbox` — **Hộp thư** | Mọi tin từ form liên hệ, tiệc riêng và thẻ quà tặng. Đánh dấu đã xử lý, trả lời qua email |
| `/admin/list` — **Danh sách thư** | Người đăng ký nhận thư, xoá từng địa chỉ, xuất CSV (có BOM để Excel mở đúng tiếng Việt) |

Toàn bộ admin cũng song ngữ EN / VI.

### Bảo mật

Đây là phần dễ làm sai nhất, nên nói rõ:

- `schema.sql` **cố tình không cho public đọc** `reservations` / `enquiries` /
  `subscribers`. Nhân viên đọc được là nhờ [`supabase/admin.sql`](supabase/admin.sql):
  một bảng `staff`, hàm `is_staff()`, và policy `select`/`update` chỉ mở cho
  `authenticated` **và** có tên trong `staff`.
- Đăng nhập được **không** đồng nghĩa với là nhân viên. Nếu tài khoản không có
  dòng trong `staff`, ứng dụng đăng xuất ngay và báo rõ — mà kể cả không báo thì
  mọi policy vẫn từ chối.
- `is_staff()` là `security definer` để tránh đệ quy khi policy trên `staff`
  lại truy vấn `staff`.
- Frontend **không hề** quyết định quyền. Nó chỉ ẩn/hiện giao diện; database mới
  là nơi chặn.

Thêm nhân viên đầu tiên: tạo user trong Supabase Dashboard → Authentication,
rồi `insert` UUID đó vào bảng `staff` (câu lệnh mẫu nằm cuối `admin.sql`).

### Chế độ demo

Khi **chưa** cấu hình `.env`, admin chạy ở **chế độ demo**: đọc dữ liệu từ
localStorage của chính trình duyệt, tự tạo một tuần đặt bàn mẫu, và đăng nhập
bằng tài khoản `admin` / mật khẩu `11223344` (đặt trong
[`src/lib/auth.jsx`](src/lib/auth.jsx)). Thông tin này **không hiển thị trên màn
hình đăng nhập** — có Supabase thật thì nhánh demo không bao giờ chạy tới.

> Chế độ này **không có bảo mật gì cả** và không dành để deploy. Nó chỉ để bạn
> xem admin trông ra sao trước khi có database. Mọi màn hình đều có banner cảnh
> báo điều đó. Kết nối Supabase là nó tự chuyển sang chế độ thật.

Bàn khách đặt trên trang công khai và bàn hiện trong sổ của nhân viên là **cùng
một nguồn dữ liệu** ở cả hai chế độ — đặt bàn ở `/reservations` rồi tìm mã đó
trong `/admin/book` là thấy.

---

## SEO & deploy

- **JSON-LD theo từng route** (`src/lib/seo.js`): `Restaurant` đầy đủ ở trang chủ
  (giờ mở cửa parse thẳng từ `site.hours`, `ReserveAction`, toạ độ, mạng xã hội),
  `Menu` ở trang menu, `FAQPage` ở trang đặt bàn và private dining, `BreadcrumbList`
  ở các trang còn lại.
- **`usePageMeta`** ghi title, description, canonical, Open Graph và Twitter card
  cho mỗi route. Tag cũ bị thay chứ không chồng lên nhau (đánh dấu `data-managed`).
- **`index.html`** có sẵn OG mặc định cho crawler không chạy JS.
- Đổi domain thật: sửa `origin` trong [`src/data/site.js`](src/data/site.js), rồi
  `public/robots.txt` + `public/sitemap.xml`.
- Deploy: `public/_redirects` (Netlify / Cloudflare Pages) và `vercel.json` (Vercel)
  đã cấu hình rewrite về `index.html` — không có nó thì F5 ở `/menu` sẽ ra 404.

## Chi tiết đáng chú ý

- **Đặt bàn 3 bước** với thanh tiến trình, chọn ngày dạng strip 14 ngày (thứ Hai tự
  disable — nhà hàng đóng cửa), khung giờ hiển thị số ghế còn lại, chọn khu vực ngồi,
  ghi chú dị ứng, và màn hình xác nhận có mã booking.
- **Thanh quick-reserve** gắn dưới hero, chuyển thẳng dữ liệu sang trang đặt bàn.
- **Menu**: rail danh mục sticky tự highlight theo scroll, và trên desktop khi rê chuột
  vào món có ảnh sẽ hiện preview bám theo con trỏ.
- **Chuyển động**: một đường ease duy nhất (`src/lib/motion.js`) cho toàn site; tiêu đề
  trồi lên từ sau mask; parallax nhẹ ở hero, ảnh và timeline.
- **Accessibility**: skip link, focus state, `aria-*` trên accordion/nav, và mọi
  animation tự tắt khi hệ điều hành bật `prefers-reduced-motion` (Lenis cũng không khởi động).
- **Private dining**: 3 phòng với sức chứa và minimum spend, 4 định dạng tiệc,
  3 set menu, và form hỏi thông tin gộp vào chung bảng `enquiries` (một hộp thư
  cho quản lý sự kiện, không phải hai).
- **Gallery**: masonry `grid-auto-flow: dense` với tile `tall`/`wide`, filter theo
  hạng mục kèm số lượng, và lightbox điều khiển được bằng phím (← → Esc), có
  thanh thumbnail và khoá scroll nền.
- **Quản lý đặt bàn** (`/reservations/manage`): tra cứu bằng mã + email, xem lại
  chi tiết, và huỷ bàn có bước xác nhận. Booking đã qua ngày hoặc đã huỷ hiển thị
  trạng thái tương ứng thay vì nút huỷ.
- **Gift cards**: bốn mệnh giá gợi ý hoặc số tuỳ ý, ba cách giao, lời nhắn viết tay.
  Không thanh toán online — nhà hàng gọi lại để thu tiền và đọc lại lời nhắn.
- **Legal** (`/legal`): privacy, điều khoản đặt bàn, cookies, accessibility — viết
  bằng ngôn ngữ dễ đọc, có mục lục sticky và deep link từ footer.
- **Song ngữ toàn site**: mọi trang, mọi form, mọi thông báo lỗi và cả structured
  data đều có hai ngôn ngữ.
- **Responsive** thật sự: drawer toàn màn hình trên mobile, mọi lưới rơi về 1 cột,
  không có scroll ngang.

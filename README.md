# Parmer Restaurants

A fine-dining website for **Parmer Restaurants** — District 1, Saigon. Menu, gallery,
private dining, story, contact, and a three-step reservation flow that is ready to sit
on Supabase without touching a single component.

React 18 · Vite 5 · Tailwind CSS 4 · Framer Motion · Lenis · lucide-react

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
| **Sans** | Jost — geometric, dùng cho body, nhãn và eyebrow chữ hoa giãn chữ |
| **Ink** `#14120F` | Nền tối ám nâu, không phải đen thuần |
| **Bone** `#F4EFE6` / **Parchment** `#E7DFD0` | Nền sáng, luân phiên giữa các section |
| **Claret** `#6E2639` | Màu nhấn duy nhất — CTA, trạng thái active, eyebrow |
| **Brass** `#A98A4B` | Chỉ dùng cho hairline, ornament, chi tiết nhỏ |

Logo là một **mái vòm** — cửa của căn shophouse trên Nguyễn Huệ — vẽ bằng nét mảnh
với chữ P đặt bằng font display bên dưới ([`src/components/Logo.jsx`](src/components/Logo.jsx)).
Nó kế thừa `currentColor` nên dùng được trên cả nền sáng lẫn nền tối mà không cần biến thể.

Toàn bộ token nằm trong khối `@theme` của [`src/index.css`](src/index.css) —
đổi màu hoặc font ở đúng một chỗ.

---

## Cấu trúc

```
src/
  data/          site.js · menu.js · content.js · gallery.js  ← nội dung, sửa ở đây
  lib/           api.js · supabase.js · utils.js · motion.js · seo.js · usePageMeta.js
  components/    Navbar · Footer · Logo · UI · Figure · Reveal · Marquee ·
                 PageHeader · SmoothScroll · Lightbox · Accordion
  sections/      Hero · Intro · Signatures · Tasting · Experiences ·
                 ChefQuote · GalleryStrip · Press · ReserveCTA
  pages/         Home · Menu · Reservations · PrivateDining ·
                 Gallery · Story · Contact · NotFound
supabase/
  schema.sql     bảng + RLS + seed
public/
  robots.txt · sitemap.xml · _redirects · favicon.svg
vercel.json      rewrite SPA + cache header cho /assets
```

Trang chủ nằm trong bundle đầu tiên; sáu trang còn lại `React.lazy` nên tải theo nhu cầu.

---

## Kết nối Supabase

1. Tạo project trên [supabase.com](https://supabase.com).
2. Mở **SQL Editor**, dán toàn bộ [`supabase/schema.sql`](supabase/schema.sql) và chạy.
3. Copy `.env.example` thành `.env`:

```env
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOi...
```

4. Restart `npm run dev`. Xong.

Không có component nào import Supabase trực tiếp. Mọi thứ đi qua
[`src/lib/api.js`](src/lib/api.js), và mỗi hàm ở đó có hai nhánh — query thật và
fallback tĩnh:

| Hàm | Bảng / view |
|---|---|
| `getMenu()` | `menu_categories` + `menu_items` |
| `getTastingMenu()` | `tasting_menus` |
| `getAvailability(date, service)` | view `reservation_load` (đếm số khách mỗi khung giờ) |
| `createReservation(input)` | `reservations` |
| `sendEnquiry(input)` | `enquiries` |
| `subscribe(email)` | `subscribers` |

SDK `@supabase/supabase-js` được **dynamic import**, nên khi chưa cấu hình `.env`
thì bundle không hề chứa nó.

### Về bảo mật (RLS)

Schema bật Row Level Security trên tất cả các bảng:

- Menu: ai cũng `select` được.
- `reservations` / `enquiries` / `subscribers`: chỉ `insert`, **không** có policy `select`.
  Khách không bao giờ đọc được booking của người khác.
- Vì vậy phần hiển thị "còn bao nhiêu chỗ" đọc qua view tổng hợp `reservation_load`
  chứ không đọc thẳng bảng, và `createReservation` không yêu cầu Postgres trả về row.

Nhân viên xem sổ đặt bàn qua Supabase Dashboard, hoặc qua một trang admin dùng
`service_role` key ở phía server (đừng bao giờ đặt key đó vào frontend).

### Việc nên làm tiếp khi lên production

- Gửi email xác nhận: Supabase **Edge Function** + Resend, trigger `after insert on reservations`.
- Chống spam form: bật Supabase Captcha hoặc thêm rate limit ở Edge Function.
- Chặn double-booking: thêm unique constraint / kiểm tra sức chứa trong một `rpc()`
  thay vì insert thẳng, để tránh race condition khi hai người đặt cùng khung giờ.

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
- **Responsive** thật sự: drawer toàn màn hình trên mobile, mọi lưới rơi về 1 cột,
  không có scroll ngang.

// Staff-facing copy, EN beside VI — the floor team in Saigon reads Vietnamese,
// so the admin gets the same treatment as the public site.

export const admin = {
  title: { en: "Parmer — Service", vi: "Parmer — Vận hành" },
  signIn: { en: "Sign in", vi: "Đăng nhập" },
  signOut: { en: "Sign out", vi: "Đăng xuất" },
  email: { en: "Email", vi: "Email" },
  username: { en: "Username", vi: "Tên đăng nhập" },
  showPassword: { en: "Show password", vi: "Hiện mật khẩu" },
  hidePassword: { en: "Hide password", vi: "Ẩn mật khẩu" },
  password: { en: "Password", vi: "Mật khẩu" },
  signingIn: { en: "Signing in", vi: "Đang đăng nhập" },
  backToSite: { en: "Back to the site", vi: "Về trang khách" },
  loading: { en: "Loading", vi: "Đang tải" },
  refresh: { en: "Refresh", vi: "Tải lại" },
  exportCsv: { en: "Export CSV", vi: "Xuất CSV" },
  search: { en: "Search", vi: "Tìm" },
  searchPlaceholder: {
    en: "Name, email or reference",
    vi: "Tên, email hoặc mã đặt bàn",
  },
  all: { en: "All", vi: "Tất cả" },
  none: { en: "Nothing here.", vi: "Chưa có gì ở đây." },
  loadFailed: {
    en: "Could not load that. Check the connection and try again.",
    vi: "Không tải được. Kiểm tra kết nối rồi thử lại.",
  },

  navDashboard: { en: "Service", vi: "Ca làm" },
  navReservations: { en: "The book", vi: "Sổ đặt bàn" },
  navEnquiries: { en: "Inbox", vi: "Hộp thư" },
  navSubscribers: { en: "Mailing list", vi: "Danh sách thư" },

  loginTitle: { en: "Staff only", vi: "Dành cho nhân viên" },
  loginLead: {
    en: "This is the working side of the restaurant — the book, the inbox and the mailing list.",
    vi: "Đây là phần vận hành của nhà hàng — sổ đặt bàn, hộp thư và danh sách nhận thư.",
  },
  errCredentials: {
    en: "Those details do not match an account.",
    vi: "Thông tin đăng nhập không đúng.",
  },
  errNotStaff: {
    en: "That account exists but is not on the staff list. Ask a manager to add you.",
    vi: "Tài khoản tồn tại nhưng chưa nằm trong danh sách nhân viên. Nhờ quản lý thêm bạn vào.",
  },

  demoBadge: { en: "Demo mode", vi: "Chế độ demo" },
  demoWarning: {
    en: "No database is connected, so this admin is reading bookings out of this browser and there is no real sign-in. It is here to be looked at, not deployed. Connect Supabase and run supabase/admin.sql to make it real.",
    vi: "Chưa kết nối cơ sở dữ liệu, nên trang quản trị này đang đọc dữ liệu từ chính trình duyệt và không có đăng nhập thật. Nó chỉ để xem thử, không phải để đưa lên production. Kết nối Supabase và chạy supabase/admin.sql để dùng thật.",
  },
  demoReset: { en: "Reset demo data", vi: "Xoá dữ liệu demo" },
  demoResetConfirm: {
    en: "Clear every booking, enquiry and subscriber stored in this browser?",
    vi: "Xoá toàn bộ đơn đặt bàn, tin nhắn và email đã lưu trong trình duyệt này?",
  },

  // ── Dashboard ───────────────────────────────────────────────────────────
  today: { en: "Today", vi: "Hôm nay" },
  tomorrow: { en: "Tomorrow", vi: "Ngày mai" },
  coversToday: { en: "Covers today", vi: "Số khách hôm nay" },
  bookingsToday: { en: "Bookings today", vi: "Lượt đặt hôm nay" },
  awaiting: { en: "Awaiting confirmation", vi: "Chờ xác nhận" },
  nextSeven: { en: "Next seven days", vi: "Bảy ngày tới" },
  coversWeek: { en: "Covers this week", vi: "Số khách tuần này" },
  ofCapacity: { en: "of 48", vi: "trên 48" },
  service: { en: "Service", vi: "Ca" },
  closedDay: { en: "Closed", vi: "Nghỉ" },
  serviceLead: {
    en: "Where the room stands right now. The book is the place to work it.",
    vi: "Tình hình phòng ăn lúc này. Muốn thao tác thì vào sổ đặt bàn.",
  },
  tonight: { en: "Tonight", vi: "Tối nay" },
  noBookingsToday: {
    en: "Nothing in the book for today.",
    vi: "Hôm nay chưa có gì trong sổ.",
  },
  needsAttention: { en: "Needs attention", vi: "Cần xử lý" },
  needsAttentionLead: {
    en: "Bookings still waiting on a yes, and messages nobody has answered.",
    vi: "Những đơn còn chờ xác nhận, và tin nhắn chưa ai trả lời.",
  },
  openBook: { en: "Open the book", vi: "Mở sổ đặt bàn" },
  openInbox: { en: "Open the inbox", vi: "Mở hộp thư" },
  allClear: { en: "Nothing waiting. Good.", vi: "Không còn gì chờ. Tốt." },

  // ── The book ────────────────────────────────────────────────────────────
  bookTitle: { en: "The book", vi: "Sổ đặt bàn" },
  bookLead: {
    en: "Every table, by date. Changing a status here is what the guest sees when they look their booking up.",
    vi: "Toàn bộ bàn, theo ngày. Đổi trạng thái ở đây chính là thứ khách thấy khi họ tra cứu đơn.",
  },
  from: { en: "From", vi: "Từ" },
  to: { en: "To", vi: "Đến" },
  quickToday: { en: "Today", vi: "Hôm nay" },
  quickWeek: { en: "Next 7 days", vi: "7 ngày tới" },
  quickPast: { en: "Past 30 days", vi: "30 ngày qua" },
  guest: { en: "Guest", vi: "Khách" },
  when: { en: "When", vi: "Thời gian" },
  party: { en: "Party", vi: "Số khách" },
  seating: { en: "Seating", vi: "Khu vực" },
  status: { en: "Status", vi: "Trạng thái" },
  covers: { en: "covers", vi: "khách" },
  bookings: { en: "bookings", vi: "lượt đặt" },
  notes: { en: "Notes", vi: "Ghi chú" },
  occasion: { en: "Occasion", vi: "Dịp" },
  contact: { en: "Contact", vi: "Liên hệ" },
  reference: { en: "Reference", vi: "Mã" },
  markAs: { en: "Mark as", vi: "Đổi thành" },
  saving: { en: "Saving", vi: "Đang lưu" },
  updateFailed: {
    en: "That did not save. Try again.",
    vi: "Chưa lưu được. Thử lại.",
  },

  statusPending: { en: "Pending", vi: "Chờ xác nhận" },
  statusConfirmed: { en: "Confirmed", vi: "Đã xác nhận" },
  statusSeated: { en: "Seated", vi: "Đã nhận bàn" },
  statusCancelled: { en: "Cancelled", vi: "Đã huỷ" },
  statusNoShow: { en: "No-show", vi: "Không đến" },

  // ── Inbox ───────────────────────────────────────────────────────────────
  inboxTitle: { en: "Inbox", vi: "Hộp thư" },
  inboxLead: {
    en: "Everything sent through the contact, private dining and gift card forms lands here.",
    vi: "Mọi tin nhắn từ form liên hệ, tiệc riêng và thẻ quà tặng đều về đây.",
  },
  open: { en: "Open", vi: "Chưa xử lý" },
  handled: { en: "Handled", vi: "Đã xử lý" },
  markHandled: { en: "Mark handled", vi: "Đánh dấu đã xử lý" },
  markOpen: { en: "Reopen", vi: "Mở lại" },
  reply: { en: "Reply by email", vi: "Trả lời qua email" },

  // ── Mailing list ────────────────────────────────────────────────────────
  listTitle: { en: "Mailing list", vi: "Danh sách nhận thư" },
  listLead: {
    en: "Everyone who asked for The Weekly Card. Export it, send from your own tool, and never buy a list.",
    vi: "Những người đã đăng ký nhận Thư Thứ Ba. Xuất ra, gửi bằng công cụ của bạn, và đừng bao giờ đi mua danh sách.",
  },
  subscribed: { en: "Subscribed", vi: "Ngày đăng ký" },
  source: { en: "Source", vi: "Nguồn" },
  remove: { en: "Remove", vi: "Xoá" },
  removeConfirm: {
    en: "Remove this address from the list?",
    vi: "Xoá địa chỉ này khỏi danh sách?",
  },
  total: { en: "addresses", vi: "địa chỉ" },
};

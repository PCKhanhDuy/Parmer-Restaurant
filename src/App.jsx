import { Suspense, lazy, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import SmoothScroll, { scrollToTop } from "./components/SmoothScroll";
import Home from "./pages/Home";
import { pageTransition } from "./lib/motion";
import { ui } from "./data/copy";
import { useT } from "./lib/i18n";

// The homepage ships in the first bundle; everything else arrives on demand.
const Menu = lazy(() => import("./pages/Menu"));
const Reservations = lazy(() => import("./pages/Reservations"));
const Story = lazy(() => import("./pages/Story"));
const PrivateDining = lazy(() => import("./pages/PrivateDining"));
const Gallery = lazy(() => import("./pages/Gallery"));
const ManageBooking = lazy(() => import("./pages/ManageBooking"));
const GiftCards = lazy(() => import("./pages/GiftCards"));
const Legal = lazy(() => import("./pages/Legal"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));

// Staff side. Separate chrome, separate bundle, never in the public sitemap.
const AdminLayout = lazy(() => import("./pages/admin/AdminLayout"));
const AdminLogin = lazy(() => import("./pages/admin/AdminLogin"));
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard"));
const AdminBook = lazy(() => import("./pages/admin/AdminBook"));
const AdminInbox = lazy(() => import("./pages/admin/AdminInbox"));
const AdminList = lazy(() => import("./pages/admin/AdminList"));

export default function App() {
  const location = useLocation();
  const t = useT();
  const isAdmin = location.pathname.startsWith("/admin");

  // Every route starts at the top; the transition handles the softness.
  useEffect(() => {
    scrollToTop();
  }, [location.pathname]);

  if (isAdmin) {
    // No Lenis and no page transition here — momentum scrolling and fades get
    // in the way of working a list of a hundred bookings.
    return (
      <Suspense fallback={<AdminFallback />}>
        <Routes>
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="book" element={<AdminBook />} />
            <Route path="inbox" element={<AdminInbox />} />
            <Route path="list" element={<AdminList />} />
          </Route>
        </Routes>
      </Suspense>
    );
  }

  return (
    <SmoothScroll>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-5 focus:py-3 focus:text-xs focus:uppercase focus:tracking-[0.2em] focus:text-bone"
      >
        {t(ui.skipToContent)}
      </a>

      <Navbar />

      <main id="main">
        <AnimatePresence mode="wait">
          <motion.div key={location.pathname} {...pageTransition}>
            <Suspense fallback={<RouteFallback />}>
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/menu" element={<Menu />} />
                <Route path="/reservations" element={<Reservations />} />
                <Route path="/story" element={<Story />} />
                <Route path="/private-dining" element={<PrivateDining />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/reservations/manage" element={<ManageBooking />} />
                <Route path="/gift-cards" element={<GiftCards />} />
                <Route path="/legal" element={<Legal />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </SmoothScroll>
  );
}

function RouteFallback() {
  return (
    <div className="grid min-h-screen place-items-center bg-ink">
      <span className="animate-shimmer font-display text-4xl text-brass/40">P</span>
    </div>
  );
}

function AdminFallback() {
  return (
    <div className="grid min-h-screen place-items-center bg-parchment/40">
      <span className="animate-shimmer font-display text-3xl text-ink/30">P</span>
    </div>
  );
}

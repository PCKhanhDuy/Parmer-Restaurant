import { Suspense, lazy, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import SmoothScroll, { scrollToTop } from "./components/SmoothScroll";
import Home from "./pages/Home";
import { pageTransition } from "./lib/motion";

// The homepage ships in the first bundle; everything else arrives on demand.
const Menu = lazy(() => import("./pages/Menu"));
const Reservations = lazy(() => import("./pages/Reservations"));
const Story = lazy(() => import("./pages/Story"));
const PrivateDining = lazy(() => import("./pages/PrivateDining"));
const Gallery = lazy(() => import("./pages/Gallery"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));

export default function App() {
  const location = useLocation();

  // Every route starts at the top; the transition handles the softness.
  useEffect(() => {
    scrollToTop();
  }, [location.pathname]);

  return (
    <SmoothScroll>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-5 focus:py-3 focus:text-xs focus:uppercase focus:tracking-[0.2em] focus:text-bone"
      >
        Skip to content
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
      <span className="font-display text-4xl text-brass/40 animate-shimmer">P</span>
    </div>
  );
}

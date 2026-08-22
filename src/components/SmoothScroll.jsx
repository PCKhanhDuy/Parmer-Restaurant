import { useEffect } from "react";
import Lenis from "lenis";

// Module-level handle so helpers elsewhere (menu category jumps, "back to top")
// can drive the same instance instead of fighting it with native scrolling.
let lenis = null;

export function scrollToTarget(target, options = {}) {
  if (lenis) {
    lenis.scrollTo(target, { duration: 1.1, offset: options.offset ?? 0 });
    return;
  }
  const el = typeof target === "string" ? document.querySelector(target) : target;
  if (el && typeof el.getBoundingClientRect === "function") {
    const top = el.getBoundingClientRect().top + window.scrollY + (options.offset ?? 0);
    window.scrollTo({ top, behavior: "smooth" });
  } else if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: "smooth" });
  }
}

/** Jumps to the top without a visible glide — used on every route change. */
export function scrollToTop() {
  if (lenis) {
    lenis.scrollTo(0, { immediate: true });
    return;
  }
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
}

export default function SmoothScroll({ children }) {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return undefined;

    // Lenis owns the scroll position; native smooth scrolling would fight it.
    const previous = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "auto";

    lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 1.4,
    });

    let frame;
    const raf = (time) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis?.destroy();
      lenis = null;
      document.documentElement.style.scrollBehavior = previous;
    };
  }, []);

  return children;
}

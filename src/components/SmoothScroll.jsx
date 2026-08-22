import { useEffect } from "react";
import Lenis from "lenis";

// Module-level handle so helpers elsewhere (menu category jumps, "back to top")
// can drive the same instance instead of fighting it with native scrolling.
let lenis = null;

export function scrollToTarget(target, options = {}) {
  const { offset = 0, immediate = false, duration = 1.1 } = options;

  // Resolve to an absolute Y here rather than handing Lenis an element: Lenis
  // measures against its own cached page height, which is wrong while images
  // above the target are still settling.
  const el = typeof target === "string" ? document.querySelector(target) : target;
  let top;
  if (el && typeof el.getBoundingClientRect === "function") {
    top = el.getBoundingClientRect().top + window.scrollY + offset;
  } else if (typeof target === "number") {
    top = target + offset;
  } else {
    return;
  }

  if (lenis) {
    lenis.scrollTo(top, { duration, immediate });
    return;
  }
  window.scrollTo({ top, behavior: immediate ? "instant" : "smooth" });
}

/**
 * Deep links (/legal#terms) fire before late images have finished reserving
 * their space, so the first jump can land short. Land it, then correct once
 * the layout has stopped moving.
 */
export function scrollToHash(selector, offset = -130) {
  const attempt = () => scrollToTarget(selector, { offset, immediate: true });
  const timers = [setTimeout(attempt, 80), setTimeout(attempt, 500), setTimeout(attempt, 1100)];
  return () => timers.forEach(clearTimeout);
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

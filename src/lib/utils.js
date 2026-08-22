import clsx from "clsx";
import { twMerge } from "tailwind-merge";
import { useEffect, useRef, useState } from "react";

/**
 * Classnames + conflict resolution. Without the merge, a base style like
 * `inline-flex` on <Button> beats a caller's `hidden sm:inline-flex`, because
 * the winner is decided by stylesheet order, not by attribute order.
 */
export const cx = (...inputs) => twMerge(clsx(inputs));

/** Menu prices are written in thousands of VND, the way the card prints them. */
export function formatPrice(value) {
  if (value === 0) return "—";
  return new Intl.NumberFormat("en-US").format(value);
}

// Set by <I18nProvider>. Kept module-level so every existing formatLongDate
// call site follows the language without having to pass it in.
let dateLocale = "en-GB";

export function setDateLocale(tag) {
  dateLocale = tag || "en-GB";
}

export function toISODate(date) {
  const d = new Date(date);
  const offset = d.getTimezoneOffset();
  return new Date(d.getTime() - offset * 60_000).toISOString().slice(0, 10);
}

export function addDays(date, days) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

export function formatLongDate(isoDate) {
  if (!isoDate) return "";
  return new Date(`${isoDate}T12:00:00`).toLocaleDateString(dateLocale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function formatShortDate(isoDate) {
  if (!isoDate) return "";
  return new Date(`${isoDate}T12:00:00`).toLocaleDateString(dateLocale, {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

/** Runs an async function on mount / when deps change, with status flags. */
export function useAsync(fn, deps = [], initial = null) {
  const [state, setState] = useState({ data: initial, loading: true, error: null });
  const fnRef = useRef(fn);
  fnRef.current = fn;

  useEffect(() => {
    let alive = true;
    setState((prev) => ({ ...prev, loading: true, error: null }));

    Promise.resolve()
      .then(() => fnRef.current())
      .then((data) => alive && setState({ data, loading: false, error: null }))
      .catch((error) => alive && setState({ data: initial, loading: false, error }));

    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return state;
}

/** True once the window has scrolled past `offset` — used by the header. */
export function useScrolledPast(offset = 24) {
  const [past, setPast] = useState(false);

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > offset);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [offset]);

  return past;
}

/** Locks body scroll while a drawer or dialog is open. */
export function useScrollLock(locked) {
  useEffect(() => {
    if (!locked) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [locked]);
}

export function useMediaQuery(query) {
  const [matches, setMatches] = useState(
    () => typeof window !== "undefined" && window.matchMedia(query).matches
  );

  useEffect(() => {
    const list = window.matchMedia(query);
    const onChange = (event) => setMatches(event.matches);
    setMatches(list.matches);
    list.addEventListener("change", onChange);
    return () => list.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}

export const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const phonePattern = /^[+()\-\s\d]{8,20}$/;

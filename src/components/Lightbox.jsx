import { useCallback, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useScrollLock } from "../lib/utils";
import { galleryPage as copy } from "../data/copyPages";
import { useT } from "../lib/i18n";
import { EASE } from "../lib/motion";

/**
 * Full-screen image viewer.
 *
 * `index` is null when closed. The parent owns the index so the grid can
 * decide what "next" means after a filter change.
 */
export default function Lightbox({ items, index, onClose, onIndex }) {
  const t = useT();
  const open = index !== null && index >= 0 && index < items.length;
  const closeRef = useRef(null);

  useScrollLock(open);

  const step = useCallback(
    (delta) => {
      if (!items.length) return;
      onIndex((index + delta + items.length) % items.length);
    },
    [index, items.length, onIndex]
  );

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    // Park focus on the close control so the viewer is keyboard-operable the
    // moment it opens, and Tab stays inside it.
    closeRef.current?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose, step]);

  const item = open ? items[index] : null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={t(item.caption) || t(copy.photograph)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="fixed inset-0 z-[70] flex flex-col bg-coal backdrop-blur-sm"
          onClick={onClose}
        >
          <div className="flex items-center justify-between px-5 py-5 sm:px-8">
            <span className="font-display text-sm tabular-nums text-bone/50">
              {String(index + 1).padStart(2, "0")}
              <span className="mx-2 text-bone/25">/</span>
              {String(items.length).padStart(2, "0")}
            </span>

            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label={t(copy.closeViewer)}
              className="grid h-11 w-11 place-items-center border border-bone/20 text-bone/70 transition-colors hover:border-bone/60 hover:text-bone focus:outline-none focus-visible:border-brass-2"
            >
              <X className="h-5 w-5" strokeWidth={1.3} />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center px-4 pb-4 sm:px-16">
            <Arrow side="left" onClick={() => step(-1)} />

            <AnimatePresence mode="wait">
              <motion.figure
                key={item.src + index}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.4, ease: EASE }}
                onClick={(event) => event.stopPropagation()}
                className="flex max-h-full flex-col items-center"
              >
                <img
                  src={item.src}
                  alt={t(item.caption) || ""}
                  className="max-h-[72svh] w-auto max-w-full object-contain"
                />
                {item.caption && (
                  <figcaption className="mt-6 max-w-lg text-center text-sm leading-relaxed text-bone/60">
                    {t(item.caption)}
                  </figcaption>
                )}
              </motion.figure>
            </AnimatePresence>

            <Arrow side="right" onClick={() => step(1)} />
          </div>

          {/* Thumbnail rail — also the mobile way to move between shots */}
          <div
            className="mask-fade-x flex gap-2 overflow-x-auto px-5 pb-6 sm:px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            onClick={(event) => event.stopPropagation()}
          >
            {items.map((thumb, thumbIndex) => (
              <button
                key={thumb.src + thumbIndex}
                type="button"
                onClick={() => onIndex(thumbIndex)}
                aria-label={`${t(copy.viewImage)} ${thumbIndex + 1}`}
                aria-current={thumbIndex === index}
                className={`h-14 w-20 shrink-0 overflow-hidden border transition-opacity ${
                  thumbIndex === index
                    ? "border-brass-2 opacity-100"
                    : "border-transparent opacity-40 hover:opacity-80"
                }`}
              >
                <img src={thumb.src} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Arrow({ side, onClick }) {
  const t = useT();
  const Icon = side === "left" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={(event) => {
        event.stopPropagation();
        onClick();
      }}
      aria-label={t(side === "left" ? copy.previous : copy.next)}
      className={`absolute top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center border border-bone/20 text-bone/70 transition-colors hover:border-bone/60 hover:text-bone focus:outline-none focus-visible:border-brass-2 sm:grid ${
        side === "left" ? "left-3" : "right-3"
      }`}
    >
      <Icon className="h-5 w-5" strokeWidth={1.3} />
    </button>
  );
}

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cx } from "../lib/utils";
import { useT } from "../lib/i18n";
import { EASE } from "../lib/motion";

/**
 * Question list used by both the booking page and private dining.
 * `defaultOpen` of -1 starts fully collapsed.
 */
export default function Accordion({ items, defaultOpen = 0, tone = "dark" }) {
  const t = useT();
  const [open, setOpen] = useState(defaultOpen);

  const rule = tone === "light" ? "border-bone/15" : "border-ink/12";
  const answer = tone === "light" ? "text-bone/60" : "text-ink/65";
  const idle = tone === "light" ? "border-bone/25 text-bone/50" : "border-ink/25 text-ink/50";

  return (
    <div>
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <div key={item.id ?? index} className={cx("border-b first:border-t", rule)}>
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? -1 : index)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span className="font-display text-lg sm:text-xl">{t(item.q)}</span>

                {/* The box stays square; only the vertical stroke turns, so the
                    control reads as plus → close rather than as a diamond. */}
                <span
                  aria-hidden="true"
                  className={cx(
                    "relative grid h-7 w-7 shrink-0 place-items-center border transition-colors duration-500",
                    isOpen ? "border-claret text-claret" : idle
                  )}
                >
                  <span className="absolute h-px w-3 bg-current" />
                  <span
                    className={cx(
                      "absolute h-3 w-px bg-current transition-transform duration-500",
                      isOpen && "rotate-90"
                    )}
                  />
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="overflow-hidden"
                >
                  <p className={cx("max-w-2xl pb-7 text-pretty text-sm leading-relaxed", answer)}>
                    {t(item.a)}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

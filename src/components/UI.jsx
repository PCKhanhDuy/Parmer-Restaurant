import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { cx } from "../lib/utils";
import { viewportOnce } from "../lib/motion";

/* ── Button ───────────────────────────────────────────────────────────────
   Square corners, small letterspaced caps, and a fill that sweeps up from the
   bottom edge on hover. One component covers links, routes and submits.       */

const BUTTON_BASE =
  "group/btn relative inline-flex items-center justify-center gap-2.5 overflow-hidden " +
  "px-7 py-4 text-[0.7rem] font-medium uppercase tracking-[0.24em] " +
  "transition-colors duration-500 disabled:pointer-events-none disabled:opacity-45";

const BUTTON_VARIANTS = {
  primary: "bg-claret text-bone",
  ink: "bg-ink text-bone",
  bone: "bg-bone text-ink",
  outlineDark: "border border-ink/25 text-ink hover:border-ink",
  outlineLight: "border border-bone/25 text-bone hover:border-bone/60",
};

const SWEEP_VARIANTS = {
  primary: "bg-ink",
  ink: "bg-claret",
  bone: "bg-parchment",
  outlineDark: "bg-ink",
  outlineLight: "bg-bone",
};

const SWEEP_TEXT = {
  primary: "group-hover/btn:text-bone",
  ink: "group-hover/btn:text-bone",
  bone: "group-hover/btn:text-ink",
  outlineDark: "group-hover/btn:text-bone",
  outlineLight: "group-hover/btn:text-ink",
};

export function Button({
  as,
  to,
  href,
  variant = "primary",
  className,
  children,
  full = false,
  ...rest
}) {
  const Tag = as ?? (to ? Link : href ? "a" : "button");
  const tagProps = to ? { to } : href ? { href } : { type: rest.type ?? "button" };

  return (
    <Tag
      {...tagProps}
      {...rest}
      className={cx(
        BUTTON_BASE,
        BUTTON_VARIANTS[variant],
        SWEEP_TEXT[variant],
        full && "w-full",
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cx(
          "absolute inset-0 origin-bottom scale-y-0 transition-transform duration-[600ms]",
          "ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:scale-y-100",
          SWEEP_VARIANTS[variant]
        )}
      />
      <span className="relative z-10 flex items-center gap-2.5">{children}</span>
    </Tag>
  );
}

/* ── Section scaffolding ─────────────────────────────────────────────────── */

export function Eyebrow({ children, className, withRule = true }) {
  return (
    <span className={cx("eyebrow inline-flex items-center gap-3", className)}>
      {withRule && (
        <span aria-hidden="true" className="h-px w-8 bg-current opacity-40" />
      )}
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  tone = "dark",
  className,
  children,
}) {
  return (
    <div
      className={cx(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        tone === "light" ? "text-bone" : "text-ink",
        className
      )}
    >
      {eyebrow && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.7 }}
          className={cx(tone === "light" ? "text-brass-2" : "text-claret")}
        >
          <Eyebrow withRule={align !== "center"}>{eyebrow}</Eyebrow>
        </motion.div>
      )}

      {title && (
        <motion.h2
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.9, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="display-lg mt-6 text-balance"
        >
          {title}
        </motion.h2>
      )}

      {lead && (
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.9, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className={cx(
            "mt-7 text-pretty text-base leading-relaxed sm:text-[1.0625rem]",
            tone === "light" ? "text-bone/65" : "text-ink/70"
          )}
        >
          {lead}
        </motion.p>
      )}

      {children}
    </div>
  );
}

/* ── Ornament ────────────────────────────────────────────────────────────
   A hairline broken by a small lozenge. Used instead of a plain <hr>.        */

export function Ornament({ className, tone = "dark" }) {
  const line = tone === "light" ? "bg-bone/25" : "bg-ink/20";
  const dot = tone === "light" ? "border-brass-2/70" : "border-brass";
  return (
    <div className={cx("flex items-center gap-4", className)} aria-hidden="true">
      <span className={cx("h-px flex-1", line)} />
      <span className={cx("h-1.5 w-1.5 rotate-45 border", dot)} />
      <span className={cx("h-px flex-1", line)} />
    </div>
  );
}

/* ── Small pieces ────────────────────────────────────────────────────────── */

export function Pill({ children, className, tone = "dark" }) {
  return (
    <span
      className={cx(
        "inline-flex items-center border px-3 py-1 text-[0.6rem] uppercase tracking-[0.2em]",
        tone === "light" ? "border-bone/25 text-bone/70" : "border-ink/20 text-ink/60",
        className
      )}
    >
      {children}
    </span>
  );
}

export function Price({ value, className }) {
  return (
    <span className={cx("font-display text-lg tabular-nums", className)}>{value}</span>
  );
}

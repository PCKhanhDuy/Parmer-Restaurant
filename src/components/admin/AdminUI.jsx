import { Loader2 } from "lucide-react";
import { admin as copy } from "../../data/copyAdmin";
import { useT } from "../../lib/i18n";
import { cx } from "../../lib/utils";

/* Shared pieces for the staff side. Denser and plainer than the public site —
   the same palette, but sized for reading a hundred rows rather than a hero. */

export const STATUS_LABEL = {
  pending: copy.statusPending,
  confirmed: copy.statusConfirmed,
  seated: copy.statusSeated,
  cancelled: copy.statusCancelled,
  "no-show": copy.statusNoShow,
};

const STATUS_TONE = {
  pending: "border-brass/50 bg-brass/10 text-brass",
  confirmed: "border-sage/50 bg-sage/10 text-sage",
  seated: "border-ink/25 bg-ink/5 text-ink/70",
  cancelled: "border-claret/40 bg-claret/8 text-claret",
  "no-show": "border-ink/20 bg-ink/5 text-ink/40 line-through",
};

export function StatusPill({ status, className }) {
  const t = useT();
  return (
    <span
      className={cx(
        "inline-flex whitespace-nowrap border px-2.5 py-1 text-[0.6rem] uppercase tracking-[0.14em]",
        STATUS_TONE[status] ?? STATUS_TONE.pending,
        className
      )}
    >
      {t(STATUS_LABEL[status] ?? status)}
    </span>
  );
}

export function Panel({ title, lead, action, children, className }) {
  return (
    <section className={cx("border border-ink/12 bg-bone", className)}>
      {(title || action) && (
        <header className="flex flex-wrap items-start justify-between gap-4 border-b border-ink/10 px-5 py-4 sm:px-6">
          <div>
            {title && <h2 className="font-display text-xl">{title}</h2>}
            {lead && <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-ink/55">{lead}</p>}
          </div>
          {action}
        </header>
      )}
      {children}
    </section>
  );
}

export function Stat({ label, value, sub, tone = "ink" }) {
  return (
    <div className="border border-ink/12 bg-bone p-5">
      <p className="text-[0.58rem] uppercase tracking-[0.22em] text-ink/45">{label}</p>
      <p
        className={cx(
          "mt-3 font-display text-4xl tabular-nums",
          tone === "claret" ? "text-claret" : "text-ink"
        )}
      >
        {value}
      </p>
      {sub && <p className="mt-1.5 text-xs text-ink/45">{sub}</p>}
    </div>
  );
}

export function AdminButton({
  as: Tag = "button",
  variant = "quiet",
  className,
  children,
  ...rest
}) {
  const styles = {
    solid: "border-claret bg-claret text-bone hover:bg-claret-2",
    quiet: "border-ink/20 text-ink/75 hover:border-ink/50 hover:text-ink",
    danger: "border-claret/40 text-claret hover:border-claret hover:bg-claret/5",
  };
  return (
    <Tag
      {...(Tag === "button" ? { type: rest.type ?? "button" } : {})}
      {...rest}
      className={cx(
        "inline-flex items-center justify-center gap-2 whitespace-nowrap border px-3.5 py-2",
        "text-[0.64rem] uppercase tracking-[0.16em] transition-colors duration-300",
        "disabled:pointer-events-none disabled:opacity-45",
        styles[variant],
        className
      )}
    >
      {children}
    </Tag>
  );
}

export function Segmented({ options, value, onChange, className }) {
  const t = useT();
  return (
    <div className={cx("flex flex-wrap gap-1.5", className)}>
      {options.map((option) => (
        <button
          key={option.key}
          type="button"
          onClick={() => onChange(option.key)}
          aria-pressed={value === option.key}
          className={cx(
            "border px-3 py-1.5 text-[0.62rem] uppercase tracking-[0.14em] transition-colors duration-300",
            value === option.key
              ? "border-ink bg-ink text-bone"
              : "border-ink/15 text-ink/55 hover:border-ink/40"
          )}
        >
          {t(option.label)}
          {option.count !== undefined && (
            <span className={cx("ml-2 tabular-nums", value === option.key ? "text-bone/60" : "text-ink/35")}>
              {option.count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

// `tone` matters: the sign-in screen is the one dark surface in the admin, and
// an ink label on it is invisible.
export function Field({ label, children, className, tone = "dark" }) {
  return (
    <label className={cx("block", className)}>
      <span
        className={cx(
          "text-[0.58rem] uppercase tracking-[0.2em]",
          tone === "light" ? "text-bone/50" : "text-ink/45"
        )}
      >
        {label}
      </span>
      <span className="mt-1.5 block">{children}</span>
    </label>
  );
}

export const inputClass =
  "w-full border border-ink/15 bg-bone px-3 py-2 text-sm text-ink " +
  "placeholder:text-ink/30 focus:border-claret focus:outline-none";

export function Loading({ label }) {
  const t = useT();
  return (
    <div className="flex items-center justify-center gap-3 py-16 text-sm text-ink/45">
      <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.6} />
      {label ?? t(copy.loading)}
    </div>
  );
}

export function Empty({ label }) {
  const t = useT();
  return <p className="py-16 text-center text-sm text-ink/40">{label ?? t(copy.none)}</p>;
}

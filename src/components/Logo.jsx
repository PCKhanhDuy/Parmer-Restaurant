import { cx } from "../lib/utils";

/**
 * The mark is an archway — the doorway of the shophouse on Nguyễn Huệ — drawn
 * as a single hairline with the P set in the house display face beneath it.
 * It inherits `currentColor` so it works on bone and on ink without variants.
 */
export function Monogram({ className }) {
  return (
    <svg
      viewBox="0 0 44 50"
      fill="none"
      aria-hidden="true"
      className={cx("h-full w-auto", className)}
    >
      <path
        d="M2.5 45.5V21.5a19.5 19.5 0 0 1 39 0v24"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.5"
      />
      <path d="M2.5 45.5h39" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      <text
        x="22"
        y="37"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="'Fraunces', Georgia, serif"
        fontSize="27"
        fontWeight="500"
      >
        P
      </text>
      <path d="M22 48.2l1.4 1.4-1.4 1.4-1.4-1.4z" fill="currentColor" opacity="0.7" />
    </svg>
  );
}

export function Wordmark({ className }) {
  return (
    <span className={cx("flex flex-col leading-none", className)}>
      <span
        className="font-display text-[1.35rem] leading-none tracking-[0.22em]"
        style={{ fontWeight: 500 }}
      >
        PARMER
      </span>
      <span className="mt-[0.38em] text-[0.5rem] font-normal tracking-[0.46em] opacity-60">
        RESTAURANTS
      </span>
    </span>
  );
}

export default function Logo({ className, markClassName, showWordmark = true }) {
  return (
    <span className={cx("inline-flex items-center gap-3", className)}>
      <Monogram className={cx("h-9", markClassName)} />
      {showWordmark && <Wordmark />}
    </span>
  );
}

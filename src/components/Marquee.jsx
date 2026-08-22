import { cx } from "../lib/utils";

/**
 * Seamless ticker. The children are rendered twice and the track is translated
 * by exactly -50%, so the loop never shows a seam.
 */
export default function Marquee({
  children,
  reverse = false,
  speed = 46,
  pauseOnHover = true,
  className,
  fade = true,
}) {
  return (
    <div className={cx("group relative overflow-hidden", fade && "mask-fade-x", className)}>
      <div
        className={cx(
          "flex w-max",
          reverse ? "animate-marquee-rev" : "animate-marquee",
          pauseOnHover && "group-hover:[animation-play-state:paused]"
        )}
        style={{ animationDuration: `${speed}s` }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}

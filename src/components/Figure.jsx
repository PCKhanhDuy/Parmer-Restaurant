import { useState } from "react";
import { cx } from "../lib/utils";

/**
 * Every image on the site goes through here so a slow or dead URL degrades
 * into a warm brand-coloured plate instead of a broken-image icon.
 */
export function Figure({
  src,
  alt = "",
  ratio = "4/5",
  className,
  imgClassName,
  zoomOnHover = false,
  eager = false,
  overlay = null,
  children,
}) {
  const [status, setStatus] = useState("loading");

  return (
    <div
      className={cx(
        "relative overflow-hidden bg-smoke",
        status !== "loaded" && "animate-shimmer",
        className
      )}
      // `ratio="auto"` lets a grid cell or flex parent set the box instead.
      style={ratio && ratio !== "auto" ? { aspectRatio: ratio } : undefined}
    >
      {status !== "error" && (
        <img
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
          className={cx(
            "h-full w-full object-cover transition-all duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)]",
            status === "loaded" ? "opacity-100 blur-0" : "opacity-0 blur-md",
            zoomOnHover && "group-hover:scale-[1.06]",
            imgClassName
          )}
        />
      )}

      {status === "error" && (
        <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-char via-smoke to-ink">
          <span className="font-display text-3xl text-brass/50">P</span>
        </div>
      )}

      {overlay}
      {children}
    </div>
  );
}

import { motion } from "framer-motion";
import { fadeUp, stagger, maskLine, viewportOnce } from "../lib/motion";
import { cx } from "../lib/utils";

/** Fades a block up the first time it enters the viewport. */
export function Reveal({ as = "div", delay = 0, className, children, ...rest }) {
  const Tag = motion[as] ?? motion.div;
  return (
    <Tag
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      variants={{
        hidden: fadeUp.hidden,
        show: { ...fadeUp.show, transition: { ...fadeUp.show.transition, delay } },
      }}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Parent that staggers any <Reveal.Item> children. */
export function RevealGroup({ gap = 0.09, delay = 0, className, children, ...rest }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      variants={stagger(gap, delay)}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({ as = "div", className, children, ...rest }) {
  const Tag = motion[as] ?? motion.div;
  return (
    <Tag variants={fadeUp} className={className} {...rest}>
      {children}
    </Tag>
  );
}

/**
 * Splits a headline into words and lifts each one out from behind a mask.
 * Kept to headlines only — used everywhere it would become noise.
 */
export function MaskedHeading({ text, className, as = "h2", delay = 0 }) {
  const Tag = motion[as] ?? motion.h2;
  const words = String(text).split(" ");

  return (
    <Tag
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      variants={stagger(0.055, delay)}
      className={cx("flex flex-wrap", className)}
      aria-label={text}
    >
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="overflow-hidden py-[0.08em]" aria-hidden="true">
          <motion.span variants={maskLine} className="mr-[0.26em] inline-block">
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

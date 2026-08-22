import { motion } from "framer-motion";
import { fadeUp, stagger, viewportOnce } from "../lib/motion";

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

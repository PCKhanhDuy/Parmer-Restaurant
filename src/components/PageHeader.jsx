import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Figure } from "./Figure";
import { Eyebrow, Ornament } from "./UI";
import { EASE } from "../lib/motion";

/** The dark masthead every inner page opens with. */
export default function PageHeader({ eyebrow, title, lead, image, meta = [] }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.35]);

  return (
    <header ref={ref} className="grain relative overflow-hidden bg-ink text-bone">
      <motion.div style={{ y, opacity }} className="absolute inset-0">
        <Figure
          src={image}
          alt=""
          ratio="16/9"
          eager
          className="h-full w-full"
          imgClassName="opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/60 to-ink" />
      </motion.div>

      <div className="relative mx-auto max-w-[1440px] px-5 pb-16 pt-40 sm:px-8 sm:pb-20 sm:pt-48 lg:px-12 lg:pb-24 lg:pt-56">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.15 }}
          className="text-brass-2"
        >
          <Eyebrow>{eyebrow}</Eyebrow>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.25 }}
          className="display-xl mt-7 max-w-4xl text-balance"
        >
          {title}
        </motion.h1>

        {lead && (
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.35 }}
            className="mt-9 max-w-xl text-pretty text-base leading-relaxed text-bone/60 sm:text-lg"
          >
            {lead}
          </motion.p>
        )}

        {meta.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-14 max-w-3xl"
          >
            <Ornament tone="light" />
            <dl className="mt-7 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {meta.map((entry) => (
                <div key={entry.label}>
                  <dt className="text-[0.6rem] uppercase tracking-[0.24em] text-bone/40">
                    {entry.label}
                  </dt>
                  <dd className="mt-2 font-display text-xl text-bone/90">{entry.value}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        )}
      </div>
    </header>
  );
}

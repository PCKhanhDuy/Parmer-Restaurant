import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Figure } from "../components/Figure";
import { Reveal } from "../components/Reveal";
import { Eyebrow } from "../components/UI";
import { img } from "../data/site";

export default function ChefQuote() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section ref={ref} className="grain relative overflow-hidden bg-char text-bone">
      <div className="grid lg:grid-cols-2">
        <div className="relative min-h-[420px] overflow-hidden lg:min-h-[720px]">
          <motion.div style={{ y }} className="absolute inset-0 -top-[8%] h-[116%]">
            <Figure
              src={img.chef}
              alt="Minh Parmer at the pass"
              ratio="4/5"
              className="h-full w-full"
              imgClassName="opacity-85"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-char/70 lg:to-char" />
        </div>

        <div className="flex items-center px-5 py-20 sm:px-8 lg:px-16 lg:py-32 xl:px-24">
          <div className="max-w-xl">
            <div className="text-brass-2">
              <Reveal as="div">
                <Eyebrow>From the pass</Eyebrow>
              </Reveal>
            </div>

            <Reveal as="blockquote" delay={0.08} className="mt-9">
              <p className="font-display text-[1.7rem] leading-[1.35] text-balance sm:text-[2.1rem] lg:text-[2.4rem]">
                <span className="text-brass-2">&ldquo;</span>
                My grandmother cooked one fish a week and nobody in that house ever
                thought it was simple food. That is the whole idea. Buy the best thing
                you can find, do the least you can get away with, and give people three
                hours to sit with it.
                <span className="text-brass-2">&rdquo;</span>
              </p>
            </Reveal>

            <Reveal delay={0.14} className="mt-10 flex items-center gap-5">
              <span aria-hidden="true" className="h-px w-12 bg-brass/60" />
              <div>
                <p className="font-display text-lg">Minh Parmer</p>
                <p className="mt-1 text-[0.62rem] uppercase tracking-[0.24em] text-bone/40">
                  Chef — Proprietor
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

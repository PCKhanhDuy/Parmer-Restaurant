import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Figure } from "../components/Figure";
import { Button, Eyebrow, Ornament } from "../components/UI";
import { Reveal, RevealGroup, RevealItem } from "../components/Reveal";
import { img, site } from "../data/site";

export default function Intro() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // Both plates stay in normal flow — only their contents drift, so the
  // column always reports its real height and never leaves a hole.
  const tallY = useTransform(scrollYProgress, [0, 1], ["3%", "-3%"]);
  const shortY = useTransform(scrollYProgress, [0, 1], ["-3%", "5%"]);

  return (
    <section ref={ref} className="relative bg-bone py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16 xl:gap-20">
          <div className="order-2 grid grid-cols-5 gap-4 sm:gap-5 lg:order-1 lg:col-span-6">
            <motion.div style={{ y: tallY }} className="col-span-3">
              <Figure
                src={img.diningRoom}
                alt="Guests at the counter"
                ratio="3/4"
                className="shadow-[0_30px_60px_-40px_rgba(20,18,15,0.55)]"
              />
            </motion.div>

            <motion.div style={{ y: shortY }} className="col-span-2 self-end pb-6 sm:pb-10">
              <div className="border border-brass/40 p-2">
                <Figure src={img.chefPlating} alt="Plating at the pass" ratio="3/4" />
              </div>
            </motion.div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6">
            <div className="text-claret">
              <Reveal as="div">
                <Eyebrow>Since {site.established}</Eyebrow>
              </Reveal>
            </div>

            <Reveal as="h2" delay={0.05} className="display-lg mt-5 max-w-xl text-balance">
              We buy well, cook over fire, and get out of the way.
            </Reveal>

            <Reveal as="div" delay={0.12} className="mt-7 max-w-xl space-y-5 text-ink/70">
              <p className="text-pretty leading-relaxed">
                Parmer began as sixteen seats and one grill in a shophouse on Nguyễn Huệ.
                A decade on the grill is unchanged and the room has grown to forty-eight —
                still one seating, still one menu, still cooked by the people whose names
                are painted by the door.
              </p>
              <p className="text-pretty leading-relaxed">
                Vegetables come down the mountain from our farm at Đơn Dương on Tuesday
                mornings. Fish arrives whole and is aged on the bone. Nothing leaves the
                pass that the kitchen would not happily eat standing up.
              </p>
            </Reveal>

            <Reveal as="div" delay={0.18} className="mt-8">
              <p
                className="font-display text-3xl italic leading-none text-ink"
                style={{ transform: "rotate(-3deg)", transformOrigin: "left center" }}
              >
                Minh Parmer
              </p>
              <p className="mt-3.5 text-[0.65rem] uppercase tracking-[0.24em] text-ink/50">
                Chef — Proprietor
              </p>
            </Reveal>

            <Ornament className="mt-10" />

            <RevealGroup className="mt-8 grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-4">
              {site.stats.map((stat) => (
                <RevealItem key={stat.label}>
                  <p className="font-display text-3xl text-claret">{stat.value}</p>
                  <p className="mt-2 text-[0.66rem] uppercase leading-relaxed tracking-[0.14em] text-ink/50">
                    {stat.label}
                  </p>
                </RevealItem>
              ))}
            </RevealGroup>

            <Reveal delay={0.1} className="mt-10">
              <Button to="/story" variant="outlineDark">
                Read our story
              </Button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

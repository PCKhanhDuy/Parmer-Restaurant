import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import PageHeader from "../components/PageHeader";
import { Figure } from "../components/Figure";
import { Button, Eyebrow, Ornament, SectionHeading } from "../components/UI";
import { Reveal, RevealGroup, RevealItem } from "../components/Reveal";
import Marquee from "../components/Marquee";
import { team, timeline, values } from "../data/content";
import { img, site } from "../data/site";
import { usePageMeta } from "../lib/usePageMeta";
import { breadcrumbSchema } from "../lib/seo";

export default function Story() {
  usePageMeta(
    "Our Story — Parmer Restaurants",
    "Sixteen seats and one grill in 2014; forty-eight seats and a farm in Lâm Đồng today. The story of Parmer, Saigon.",
    {
      image: img.chefPlating,
      path: "/story",
      type: "article",
      jsonLd: breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Our Story", path: "/story" },
      ]),
    }
  );

  return (
    <>
      <PageHeader
        eyebrow="Our story"
        title="Ten years, one room"
        lead="We have never opened a second address. Everything we have learned has gone back into the same forty-eight seats."
        image={img.chefPlating}
        meta={[
          { label: "Founded", value: site.established },
          { label: "Farm", value: "Đơn Dương" },
          { label: "Team", value: "31 people" },
          { label: "Addresses", value: "One" },
        ]}
      />

      <Opening />
      <Timeline />
      <Values />
      <Team />
      <FarmBand />
    </>
  );
}

function Opening() {
  return (
    <section className="bg-bone py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <div className="text-claret">
              <Reveal as="div">
                <Eyebrow>The beginning</Eyebrow>
              </Reveal>
            </div>
            <Reveal as="h2" delay={0.05} className="display-lg mt-6 text-balance">
              A failing bistro, one working grill.
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal as="div" className="space-y-6 text-[1.02rem] leading-relaxed text-ink/70">
              <p className="text-pretty">
                In the spring of 2014 Minh Parmer signed a lease on a shophouse whose
                previous tenant had left behind a broken chiller, a sixteen-seat room and
                a charcoal grill that worked. He kept the grill.
              </p>
              <p className="text-pretty">
                The first menu had four dishes on it and changed daily because there was
                no storage. That constraint turned into the whole method: buy what is
                good that morning, cook it over fire, serve it before it needs saving.
                Ten years and one renovation later the kitchen still writes the card on a
                Tuesday and still throws out anything it cannot stand behind.
              </p>
              <p className="text-pretty">
                What has changed is the sourcing. Where the first year meant walking Bến
                Thành at dawn, we now farm four hectares at Đơn Dương, buy fish direct off
                two boats at Vũng Tàu, and know the family who raises every duck that
                comes through the door.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-12 grid gap-6 sm:grid-cols-2">
              <Figure src={img.diningRoom} alt="The dining room" ratio="4/3" />
              <Figure src={img.counter} alt="The counter" ratio="4/3" />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Timeline() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 60%"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="grain bg-ink py-20 text-bone sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          tone="light"
          eyebrow="A decade"
          title="What happened, in order"
        />

        <div ref={ref} className="relative mt-14 lg:mt-20">
          {/* The rule that draws itself as you scroll */}
          <div className="absolute left-[7px] top-2 hidden h-full w-px bg-bone/12 sm:block lg:left-[calc(11rem+7px)]">
            <motion.div
              style={{ scaleY, originY: 0 }}
              className="h-full w-full bg-brass/70"
            />
          </div>

          <RevealGroup gap={0.1} className="space-y-14 lg:space-y-20">
            {timeline.map((entry) => (
              <RevealItem
                key={entry.year}
                className="relative flex flex-col gap-4 sm:pl-12 lg:flex-row lg:gap-16 lg:pl-0"
              >
                <div className="lg:w-44 lg:shrink-0 lg:pr-9 lg:text-right">
                  <span className="font-display text-2xl text-brass-2">{entry.year}</span>
                </div>

                <span
                  aria-hidden="true"
                  className="absolute left-0 top-2.5 hidden h-3.5 w-3.5 rotate-45 border border-brass/70 bg-ink sm:block lg:left-[11rem]"
                />

                <div className="lg:max-w-2xl lg:pl-10">
                  <h3 className="font-display text-2xl sm:text-3xl">{entry.title}</h3>
                  <p className="mt-4 text-pretty leading-relaxed text-bone/65">
                    {entry.body}
                  </p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}

function Values() {
  return (
    <section className="bg-parchment py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="How we work"
          title="Four rules we have not broken"
          lead="They are unglamorous and they cost money. They are also the only reason the food tastes the way it does."
        />

        <RevealGroup gap={0.1} className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {values.map((value, index) => (
            <RevealItem key={value.title}>
              <span className="font-display text-sm tracking-[0.2em] text-claret">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 font-display text-2xl leading-snug">{value.title}</h3>
              <p className="mt-4 text-pretty text-sm leading-relaxed text-ink/60">
                {value.body}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

function Team() {
  return (
    <section className="bg-bone py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="The people"
          title="Whose names are by the door"
          lead="Thirty-one of us, most here longer than five years. These three set the direction."
        />

        <RevealGroup gap={0.12} className="mt-14 grid gap-10 md:grid-cols-3 lg:mt-20">
          {team.map((person) => (
            <RevealItem key={person.name} className="group">
              <Figure src={person.image} alt={person.name} ratio="3/4" zoomOnHover />
              <h3 className="mt-6 font-display text-2xl">{person.name}</h3>
              <p className="mt-2 text-[0.62rem] uppercase tracking-[0.24em] text-claret">
                {person.role}
              </p>
              <p className="mt-4 text-pretty text-sm leading-relaxed text-ink/60">
                {person.bio}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>

        <Ornament className="mt-20" />

        <div className="mt-10">
          <Marquee speed={40}>
            {[
              "Bought whole",
              "Cooked over fire",
              "Written on Tuesday",
              "Grown at Đơn Dương",
              "One seating",
            ].map((phrase) => (
              <span
                key={phrase}
                className="mr-10 flex shrink-0 items-center gap-10 whitespace-nowrap font-display text-2xl italic text-ink/25 sm:text-3xl lg:mr-16"
              >
                {phrase}
                <span className="h-1.5 w-1.5 rotate-45 bg-claret/40" aria-hidden="true" />
              </span>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}

function FarmBand() {
  return (
    <section className="grain relative overflow-hidden bg-char text-bone">
      <div className="absolute inset-0">
        <Figure
          src={img.dishGreens}
          alt=""
          ratio="16/9"
          className="h-full w-full"
          imgClassName="opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-char via-char/85 to-char/40" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="max-w-xl">
          <div className="text-brass-2">
            <Reveal as="div">
              <Eyebrow>Đơn Dương, Lâm Đồng</Eyebrow>
            </Reveal>
          </div>
          <Reveal as="h2" delay={0.06} className="display-lg mt-7 text-balance">
            Four hectares, four hours away.
          </Reveal>
          <Reveal as="p" delay={0.12} className="mt-8 text-pretty leading-relaxed text-bone/60">
            Planted in 2022 for this kitchen alone. Two growers live on the land and send
            down whatever is ready on Tuesday morning — which is why the menu is written
            on Tuesday afternoon and not before.
          </Reveal>
          <Reveal delay={0.18} className="mt-11">
            <Button to="/reservations" variant="bone">
              Reserve a table
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

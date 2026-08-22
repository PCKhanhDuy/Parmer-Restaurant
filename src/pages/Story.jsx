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
import { meta, ui } from "../data/copy";
import { story as copy } from "../data/copyPages";
import { useI18n, useT } from "../lib/i18n";
import { breadcrumbSchema } from "../lib/seo";

export default function Story() {
  const { t, locale } = useI18n();
  usePageMeta(t(meta.story.title), t(meta.story.description), {
    image: img.chefPlating,
    path: "/story",
    type: "article",
    jsonLd: breadcrumbSchema(
      [
        { name: { en: "Home", vi: "Trang chủ" }, path: "/" },
        { name: { en: "Our Story", vi: "Câu chuyện" }, path: "/story" },
      ],
      locale
    ),
  });

  return (
    <>
      <PageHeader
        eyebrow={t(copy.eyebrow)}
        title={t(copy.title)}
        lead={t(copy.lead)}
        image={img.chefPlating}
        meta={[
          { label: t(copy.metaFounded), value: site.established },
          { label: t(copy.metaFarm), value: "Đơn Dương" },
          { label: t(copy.metaTeam), value: t(copy.metaTeamValue) },
          { label: t(copy.metaAddresses), value: t(copy.metaAddressesValue) },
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
  const t = useT();

  return (
    <section className="bg-bone py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <div className="text-claret">
              <Reveal as="div">
                <Eyebrow>{t(copy.openingEyebrow)}</Eyebrow>
              </Reveal>
            </div>
            <Reveal as="h2" delay={0.05} className="display-lg mt-6 text-balance">
              {t(copy.openingTitle)}
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal as="div" className="space-y-6 text-[1.02rem] leading-relaxed text-ink/70">
              <p className="text-pretty">{t(copy.openingP1)}</p>
              <p className="text-pretty">{t(copy.openingP2)}</p>
              <p className="text-pretty">{t(copy.openingP3)}</p>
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
  const t = useT();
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
          eyebrow={t(copy.timelineEyebrow)}
          title={t(copy.timelineTitle)}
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
                key={entry.id}
                className="relative flex flex-col gap-4 sm:pl-12 lg:flex-row lg:gap-16 lg:pl-0"
              >
                <div className="lg:w-44 lg:shrink-0 lg:pr-9 lg:text-right">
                  <span className="font-display text-2xl text-brass-2">{t(entry.year)}</span>
                </div>

                <span
                  aria-hidden="true"
                  className="absolute left-0 top-2.5 hidden h-3.5 w-3.5 rotate-45 border border-brass/70 bg-ink sm:block lg:left-[11rem]"
                />

                <div className="lg:max-w-2xl lg:pl-10">
                  <h3 className="font-display text-2xl sm:text-3xl">{t(entry.title)}</h3>
                  <p className="mt-4 text-pretty leading-relaxed text-bone/65">
                    {t(entry.body)}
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
  const t = useT();

  return (
    <section className="bg-parchment py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow={t(copy.valuesEyebrow)}
          title={t(copy.valuesTitle)}
          lead={t(copy.valuesLead)}
        />

        <RevealGroup gap={0.1} className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {values.map((value, index) => (
            <RevealItem key={value.id}>
              <span className="font-display text-sm tracking-[0.2em] text-claret">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 font-display text-2xl leading-snug">{t(value.title)}</h3>
              <p className="mt-4 text-pretty text-sm leading-relaxed text-ink/60">
                {t(value.body)}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

function Team() {
  const t = useT();

  return (
    <section className="bg-bone py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow={t(copy.teamEyebrow)}
          title={t(copy.teamTitle)}
          lead={t(copy.teamLead)}
        />

        <RevealGroup gap={0.12} className="mt-14 grid gap-10 md:grid-cols-3 lg:mt-20">
          {team.map((person) => (
            <RevealItem key={person.name} className="group">
              <Figure src={person.image} alt={person.name} ratio="3/4" zoomOnHover />
              <h3 className="mt-6 font-display text-2xl">{person.name}</h3>
              <p className="mt-2 text-[0.62rem] uppercase tracking-[0.24em] text-claret">
                {t(person.role)}
              </p>
              <p className="mt-4 text-pretty text-sm leading-relaxed text-ink/60">
                {t(person.bio)}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>

        <Ornament className="mt-20" />

        <div className="mt-10">
          <Marquee speed={40}>
            {t(copy.marquee).map((phrase) => (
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
  const t = useT();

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
              <Eyebrow>{t(copy.farmEyebrow)}</Eyebrow>
            </Reveal>
          </div>
          <Reveal as="h2" delay={0.06} className="display-lg mt-7 text-balance">
            {t(copy.farmTitle)}
          </Reveal>
          <Reveal as="p" delay={0.12} className="mt-8 text-pretty leading-relaxed text-bone/60">
            {t(copy.farmBody)}
          </Reveal>
          <Reveal delay={0.18} className="mt-11">
            <Button to="/reservations" variant="bone">
              {t(ui.reserveTable)}
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

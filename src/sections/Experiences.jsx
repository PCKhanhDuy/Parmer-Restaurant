import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Figure } from "../components/Figure";
import { SectionHeading } from "../components/UI";
import { RevealGroup, RevealItem } from "../components/Reveal";
import { experiences } from "../data/content";
import { experiences as copy } from "../data/copy";
import { useT } from "../lib/i18n";

export default function Experiences() {
  const t = useT();

  return (
    <section className="bg-bone py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow={t(copy.eyebrow)}
          title={t(copy.title)}
          lead={t(copy.lead)}
        />

        <RevealGroup gap={0.12} className="mt-14 grid gap-10 md:grid-cols-3 lg:mt-20 lg:gap-8">
          {experiences.map((experience) => (
            <RevealItem key={experience.slug}>
              <Link to={experience.to} className="group block h-full">
                <Figure
                  src={experience.image}
                  alt={experience.name}
                  ratio="4/5"
                  zoomOnHover
                  overlay={
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                  }
                />

                <div className="mt-6 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl transition-colors duration-500 group-hover:text-claret">
                    {t(experience.name)}
                  </h3>
                  <span className="shrink-0 text-[0.62rem] uppercase tracking-[0.2em] text-ink/45">
                    {t(experience.seats)}
                  </span>
                </div>

                <p className="mt-3.5 text-pretty text-sm leading-relaxed text-ink/60">
                  {t(experience.description)}
                </p>

                <span className="mt-6 inline-flex items-center gap-2.5 text-[0.68rem] uppercase tracking-[0.22em] text-claret">
                  {t(experience.action)}
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1.5"
                    strokeWidth={1.5}
                  />
                </span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

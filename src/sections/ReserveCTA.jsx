import { ArrowRight, MapPin, Phone } from "lucide-react";
import { Figure } from "../components/Figure";
import { Button, Eyebrow } from "../components/UI";
import { Reveal } from "../components/Reveal";
import { img, site } from "../data/site";

export default function ReserveCTA() {
  return (
    <section className="grain relative overflow-hidden bg-ink text-bone">
      <div className="absolute inset-0">
        <Figure
          src={img.wine}
          alt=""
          ratio="16/9"
          className="h-full w-full"
          imgClassName="opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-ink via-ink/90 to-claret/25" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <div className="text-brass-2">
              <Reveal as="div">
                <Eyebrow>Reservations</Eyebrow>
              </Reveal>
            </div>

            <Reveal as="h2" delay={0.06} className="display-lg mt-7 max-w-lg text-balance">
              The book opens sixty days ahead.
            </Reveal>

            <Reveal as="p" delay={0.12} className="mt-8 max-w-md text-pretty leading-relaxed text-bone/60">
              Tables are held for fifteen minutes. Parties of nine and over, private
              hire and anything involving a cake are best arranged by telephone —
              somebody who works here will answer.
            </Reveal>

            <Reveal delay={0.18} className="mt-11 flex flex-wrap items-center gap-4">
              <Button to="/reservations" variant="bone">
                Reserve a table
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-500 group-hover/btn:translate-x-1"
                  strokeWidth={1.5}
                />
              </Button>
              <a
                href={`tel:${site.contact.phoneHref}`}
                className="link-rule inline-flex items-center gap-2.5 text-sm tracking-[0.06em] text-bone/70"
              >
                <Phone className="h-4 w-4" strokeWidth={1.4} />
                {site.contact.phone}
              </a>
            </Reveal>

            <Reveal delay={0.24} className="mt-12 flex items-start gap-3 text-sm text-bone/50">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.4} />
              <span>
                {site.address.line1}
                <br />
                {site.address.line2}
              </span>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:pl-10">
            <div className="border border-bone/15 bg-ink/40 p-7 backdrop-blur-sm sm:p-10">
              <p className="eyebrow text-brass-2">Opening hours</p>
              <dl className="mt-8 divide-y divide-bone/10">
                {site.hours.map((entry) => (
                  <div
                    key={entry.days}
                    className="flex flex-col gap-1.5 py-5 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                  >
                    <dt>
                      <span className="block text-[0.92rem] text-bone/85">{entry.days}</span>
                      <span className="mt-1 block text-[0.6rem] uppercase tracking-[0.22em] text-bone/35">
                        {entry.service}
                      </span>
                    </dt>
                    <dd className="shrink-0 font-display text-[0.98rem] tabular-nums text-bone/70 sm:text-right">
                      {entry.time}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-8 border-t border-bone/10 pt-6 text-xs leading-relaxed text-bone/40">
                Last orders forty-five minutes before close. The bar stays open a little
                longer than the kitchen, and nobody will rush you out.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

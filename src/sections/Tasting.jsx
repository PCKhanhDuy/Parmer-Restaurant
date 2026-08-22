import { Clock, Wine } from "lucide-react";
import { Figure } from "../components/Figure";
import { Button, Eyebrow, Ornament } from "../components/UI";
import { Reveal, RevealGroup, RevealItem } from "../components/Reveal";
import { tastingMenu } from "../data/menu";
import { img } from "../data/site";
import { tasting as copy } from "../data/copy";
import { useT } from "../lib/i18n";
import { formatPrice } from "../lib/utils";

export default function Tasting() {
  const t = useT();

  return (
    <section className="relative bg-parchment py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <div className="text-claret">
                <Reveal as="div">
                  <Eyebrow>{t(copy.eyebrow)}</Eyebrow>
                </Reveal>
              </div>

              <Reveal as="h2" delay={0.05} className="display-lg mt-6 text-balance">
                {t(tastingMenu.name)}
              </Reveal>

              <Reveal as="p" delay={0.1} className="mt-8 max-w-md text-pretty leading-relaxed text-ink/70">
                {t(tastingMenu.description)}
              </Reveal>

              <Reveal delay={0.16} className="mt-10 flex flex-wrap items-end gap-x-12 gap-y-6">
                <div>
                  <p className="text-[0.62rem] uppercase tracking-[0.24em] text-ink/50">
                    {tastingMenu.courses} {t(copy.courses)}
                  </p>
                  <p className="mt-2 font-display text-4xl">
                    {formatPrice(tastingMenu.price)}
                    <span className="ml-1.5 align-super text-sm text-ink/45">K</span>
                  </p>
                </div>
                <div>
                  <p className="flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.24em] text-ink/50">
                    <Wine className="h-3.5 w-3.5" strokeWidth={1.4} />
                    {t(copy.pairing)}
                  </p>
                  <p className="mt-2 font-display text-4xl">
                    {formatPrice(tastingMenu.pairingPrice)}
                    <span className="ml-1.5 align-super text-sm text-ink/45">K</span>
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.2} className="mt-8 flex items-center gap-2 text-sm text-ink/50">
                <Clock className="h-4 w-4" strokeWidth={1.4} />
                {t(copy.allow)} {t(tastingMenu.duration)} {t(copy.atTable)}
              </Reveal>

              <Reveal delay={0.26} className="mt-10 flex flex-wrap gap-4">
                <Button to="/reservations" variant="primary">
                  {t(copy.book)}
                </Button>
                <Button to="/menu" variant="outlineDark">
                  {t(copy.alaCarte)}
                </Button>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Reveal>
              <Figure
                src={img.tableSetting}
                alt="A table laid for the tasting menu"
                ratio="16/10"
                className="border border-ink/10"
              />
            </Reveal>

            <Ornament className="mt-12" />

            <RevealGroup gap={0.07} className="mt-10">
              {t(tastingMenu.outline).map((course, index) => (
                <RevealItem
                  key={course}
                  className="group flex items-baseline gap-5 border-b border-ink/10 py-5 last:border-b-0"
                >
                  <span className="w-8 shrink-0 font-sans text-[0.62rem] tracking-[0.18em] text-claret/70">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-xl leading-snug text-ink/85 transition-transform duration-500 group-hover:translate-x-1.5 sm:text-2xl">
                    {t(course)}
                  </span>
                </RevealItem>
              ))}
            </RevealGroup>

            <Reveal className="mt-10 border-l-2 border-claret/40 pl-5 text-sm leading-relaxed text-ink/65">
              {t(copy.vegNote)}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

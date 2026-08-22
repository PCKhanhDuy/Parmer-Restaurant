import Marquee from "../components/Marquee";
import { Ornament } from "../components/UI";
import { RevealGroup, RevealItem } from "../components/Reveal";
import { testimonials } from "../data/content";
import { site } from "../data/site";
import { useT } from "../lib/i18n";

export default function Press() {
  const t = useT();

  return (
    <section className="bg-parchment py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <RevealGroup gap={0.12} className="grid gap-12 md:grid-cols-3 lg:gap-16">
          {testimonials.map((entry) => (
            <RevealItem key={entry.author} className="flex flex-col">
              <span aria-hidden="true" className="font-display text-5xl leading-none text-claret/30">
                &ldquo;
              </span>
              <blockquote className="mt-4 flex-1 text-pretty font-display text-lg leading-relaxed text-ink/85 sm:text-xl">
                {t(entry.quote)}
              </blockquote>
              <footer className="mt-7 border-t border-ink/12 pt-5">
                <p className="text-sm text-ink/75">{entry.author}</p>
                <p className="mt-1.5 text-[0.62rem] uppercase tracking-[0.24em] text-ink/45">
                  {entry.source}
                </p>
              </footer>
            </RevealItem>
          ))}
        </RevealGroup>

        <Ornament className="mt-20" />
      </div>

      <div className="mt-12">
        <Marquee speed={38}>
          {site.press.map((name) => (
            <span
              key={name}
              className="mr-16 shrink-0 whitespace-nowrap font-display text-xl uppercase tracking-[0.22em] text-ink/25 sm:text-2xl lg:mr-24"
            >
              {name}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}

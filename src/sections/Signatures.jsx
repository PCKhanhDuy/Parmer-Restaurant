import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Figure } from "../components/Figure";
import { SectionHeading } from "../components/UI";
import { RevealGroup, RevealItem } from "../components/Reveal";
import { signatureDishes, priceNote } from "../data/menu";
import { formatPrice } from "../lib/utils";

export default function Signatures() {
  return (
    <section className="grain relative overflow-hidden bg-ink py-20 text-bone sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <SectionHeading
            tone="light"
            eyebrow="Four plates"
            title="The ones people come back for"
            lead="The card changes weekly, but these four have earned tenure. Everything else on it is written on a Tuesday and may not survive to Sunday."
          />

          <Link
            to="/menu"
            className="link-rule inline-flex shrink-0 items-center gap-2 text-[0.7rem] uppercase tracking-[0.24em] text-brass-2"
          >
            Full menu
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>
        </div>

        <RevealGroup gap={0.1} className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {signatureDishes.map((dish) => (
            <RevealItem key={dish.name}>
              <Link to="/menu" className="group block">
                <Figure
                  src={dish.image}
                  alt={dish.name}
                  ratio="3/4"
                  zoomOnHover
                  className="bg-char"
                  overlay={
                    <>
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-70 transition-opacity duration-700 group-hover:opacity-95" />
                      <span className="absolute left-4 top-4 border border-bone/25 bg-ink/30 px-2.5 py-1 text-[0.55rem] uppercase tracking-[0.24em] text-bone/80 backdrop-blur-sm">
                        {dish.course}
                      </span>
                      <span className="absolute bottom-4 right-4 flex h-9 w-9 translate-y-2 items-center justify-center border border-bone/30 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.4} />
                      </span>
                    </>
                  }
                />

                <div className="mt-5 flex items-start justify-between gap-4 border-t border-bone/15 pt-4">
                  <div>
                    <h3 className="font-display text-xl leading-snug transition-colors duration-500 group-hover:text-brass-2">
                      {dish.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-bone/50">{dish.note}</p>
                  </div>
                  <span className="shrink-0 font-display text-lg tabular-nums text-bone/75">
                    {formatPrice(dish.price)}
                  </span>
                </div>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>

        <p className="mt-16 text-[0.68rem] uppercase tracking-[0.18em] text-bone/30 lg:mt-32">
          {priceNote}
        </p>
      </div>
    </section>
  );
}

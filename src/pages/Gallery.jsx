import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Expand } from "lucide-react";
import PageHeader from "../components/PageHeader";
import Lightbox from "../components/Lightbox";
import { Figure } from "../components/Figure";
import { Button } from "../components/UI";
import { RevealGroup, RevealItem } from "../components/Reveal";
import { gallery, galleryFilters } from "../data/gallery";
import { img } from "../data/site";
import { cx } from "../lib/utils";
import { usePageMeta } from "../lib/usePageMeta";
import { breadcrumbSchema } from "../lib/seo";
import { EASE } from "../lib/motion";

export default function Gallery() {
  usePageMeta(
    "Gallery — Parmer Restaurants",
    "The room, the kitchen, the plates and the cellar at Parmer, District 1, Saigon. Photographs taken across service.",
    {
      image: img.heroRoom,
      path: "/gallery",
      jsonLd: breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Gallery", path: "/gallery" },
      ]),
    }
  );

  const [filter, setFilter] = useState("all");
  const [lightbox, setLightbox] = useState(null);

  const shown = useMemo(
    () => (filter === "all" ? gallery : gallery.filter((item) => item.category === filter)),
    [filter]
  );

  function changeFilter(next) {
    setFilter(next);
    setLightbox(null); // indices belong to `shown`, so never carry them across
  }

  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="No stylists, no props"
        lead="Photographs taken across service by whoever had a hand free. Nothing here was plated twice for a camera."
        image={img.dishPork}
        meta={[
          { label: "Frames", value: gallery.length },
          { label: "Shot", value: "In service" },
          { label: "Room", value: "48 seats" },
          { label: "Retouching", value: "None" },
        ]}
      />

      <section className="bg-bone py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center gap-2">
            {galleryFilters.map((entry) => {
              const active = filter === entry.key;
              const count =
                entry.key === "all"
                  ? gallery.length
                  : gallery.filter((item) => item.category === entry.key).length;

              return (
                <button
                  key={entry.key}
                  type="button"
                  onClick={() => changeFilter(entry.key)}
                  aria-pressed={active}
                  className={cx(
                    "relative border px-5 py-3 text-[0.66rem] uppercase tracking-[0.2em] transition-colors duration-500",
                    active
                      ? "border-claret bg-claret text-bone"
                      : "border-ink/15 text-ink/60 hover:border-ink/40"
                  )}
                >
                  {entry.label}
                  <span className={cx("ml-2.5 tabular-nums", active ? "text-bone/60" : "text-ink/35")}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Auto-flowing masonry: tall tiles claim two rows, wide tiles two
              columns, and `grid-auto-flow: dense` back-fills the holes. */}
          <RevealGroup
            gap={0.05}
            className="mt-10 grid auto-rows-[190px] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[220px] sm:grid-cols-3 sm:gap-4 lg:auto-rows-[250px] lg:grid-cols-4"
          >
            {shown.map((item, index) => (
              <RevealItem
                key={item.src + index}
                className={cx(
                  item.span === "tall" && "row-span-2",
                  item.span === "wide" && "col-span-2"
                )}
              >
                <button
                  type="button"
                  onClick={() => setLightbox(index)}
                  className="group relative block h-full w-full overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-claret focus-visible:ring-offset-2"
                >
                  <Figure
                    src={item.src}
                    alt={item.caption}
                    ratio="auto"
                    zoomOnHover
                    className="h-full w-full"
                    overlay={
                      <>
                        <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                        <span className="absolute right-3 top-3 grid h-9 w-9 translate-y-1.5 place-items-center border border-bone/40 text-bone opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                          <Expand className="h-3.5 w-3.5" strokeWidth={1.4} />
                        </span>
                        <span className="absolute inset-x-4 bottom-4 translate-y-2 text-left text-xs leading-relaxed text-bone opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                          {item.caption}
                        </span>
                      </>
                    }
                  />
                </button>
              </RevealItem>
            ))}
          </RevealGroup>

          {shown.length === 0 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="py-24 text-center text-ink/50"
            >
              Nothing filed under that yet.
            </motion.p>
          )}

          <div className="mt-16 flex flex-col items-start gap-5 border-t border-ink/12 pt-10 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-md text-sm leading-relaxed text-ink/60">
              Photographs are free to use for press and editorial. Higher resolution
              files and a full press kit are a single email away.
            </p>
            <Button to="/contact" variant="outlineDark" className="shrink-0">
              Request the press kit
            </Button>
          </div>
        </div>
      </section>

      <Lightbox
        items={shown}
        index={lightbox}
        onClose={() => setLightbox(null)}
        onIndex={setLightbox}
      />
    </>
  );
}

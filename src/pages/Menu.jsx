import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { Flame, Leaf, Star, Wheat } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { Figure } from "../components/Figure";
import { Button, Eyebrow, Ornament } from "../components/UI";
import { Reveal } from "../components/Reveal";
import { getMenu, getTastingMenu } from "../lib/api";
import { dietaryLegend, priceNote } from "../data/menu";
import { img } from "../data/site";
import { cx, formatPrice, useAsync, useMediaQuery } from "../lib/utils";
import { scrollToTarget } from "../components/SmoothScroll";
import { usePageMeta } from "../lib/usePageMeta";
import { meta, ui } from "../data/copy";
import { menuPage as copy } from "../data/copyPages";
import { useI18n, useT } from "../lib/i18n";
import { menuSchema } from "../lib/seo";
import { EASE } from "../lib/motion";

// Icons only; the readable labels live on dietaryLegend in the data file.
const TAG_ICON = {
  signature: Star,
  v: Leaf,
  vg: Leaf,
  gf: Wheat,
  spicy: Flame,
};

const TAG_LABEL = Object.fromEntries(
  dietaryLegend.map((entry) => [entry.key, entry.label])
);

export default function Menu() {
  const { t, locale } = useI18n();
  const { data: categories, loading } = useAsync(getMenu, [], []);
  const { data: tasting } = useAsync(getTastingMenu, []);

  usePageMeta(t(meta.menu.title), t(meta.menu.description), {
    image: img.tableSetting,
    path: "/menu",
    jsonLd: categories?.length ? menuSchema(categories, tasting, locale) : null,
  });
  const [active, setActive] = useState(null);
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  const list = categories ?? [];

  // Highlight the category currently under the header.
  useEffect(() => {
    if (!list.length) return undefined;
    const sections = list
      .map((category) => document.getElementById(`course-${category.slug}`))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id.replace("course-", ""));
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [list]);

  useEffect(() => {
    if (!active && list.length) setActive(list[0].slug);
  }, [active, list]);

  return (
    <>
      <PageHeader
        eyebrow={t(copy.eyebrow)}
        title={t(copy.title)}
        lead={t(copy.lead)}
        image={img.tableSetting}
        meta={[
          {
            label: t(copy.metaTasting),
            value: `${tasting?.courses ?? 7} ${t(copy.metaCourses)}`,
          },
          { label: t(copy.metaPairing), value: t(copy.metaOptional) },
          { label: t(copy.metaRewritten), value: t(copy.metaWeekly) },
          { label: t(copy.metaCellar), value: t(copy.metaLabels) },
        ]}
      />

      {tasting && <TastingBanner tasting={tasting} />}

      <CategoryRail categories={list} active={active} />

      <div className="bg-bone pb-24 pt-16 sm:pb-32 lg:pb-40">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          {loading && <MenuSkeleton />}

          {!loading &&
            list.map((category) => (
              <Course key={category.slug} category={category} isDesktop={isDesktop} />
            ))}

          <Ornament className="mt-8" />

          <div className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="eyebrow text-ink/50">{t(copy.legend)}</p>
              <ul className="mt-5 flex flex-wrap gap-x-7 gap-y-3">
                {dietaryLegend.map((entry) => {
                  const Icon = TAG_ICON[entry.key];
                  return (
                    <li
                      key={entry.key}
                      className="flex items-center gap-2 text-xs text-ink/65"
                    >
                      <Icon
                        className={cx(
                          "h-3.5 w-3.5",
                          entry.key === "signature" ? "text-claret" : "text-sage"
                        )}
                        strokeWidth={1.5}
                      />
                      {t(entry.label)}
                    </li>
                  );
                })}
              </ul>
            </div>

            <Button to="/reservations" variant="primary" className="shrink-0">
              {t(ui.reserveTable)}
            </Button>
          </div>

          <p className="mt-12 max-w-2xl text-[0.7rem] uppercase leading-relaxed tracking-[0.16em] text-ink/35">
            {t(priceNote)} {t(copy.allergyNote)}
          </p>
        </div>
      </div>
    </>
  );
}

/* ── Tasting banner ─────────────────────────────────────────────────────── */

function TastingBanner({ tasting }) {
  const t = useT();

  return (
    <section className="grain bg-char py-14 text-bone sm:py-16">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
        <div className="max-w-2xl">
          <div className="text-brass-2">
            <Eyebrow>{t(tasting.name)}</Eyebrow>
          </div>
          <h2 className="display-md mt-5">
            {tasting.courses} {t(copy.bannerMiddle)} {t(tasting.duration)}{" "}
            {t(copy.bannerTail)}
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-bone/65">
            {t(tasting.description)}
          </p>
        </div>

        <div className="flex shrink-0 items-end gap-10">
          <div>
            <p className="text-[0.6rem] uppercase tracking-[0.24em] text-bone/55">
              {t(copy.bannerMenu)}
            </p>
            <p className="mt-2 font-display text-3xl">{formatPrice(tasting.price)}</p>
          </div>
          <div>
            <p className="text-[0.6rem] uppercase tracking-[0.24em] text-bone/55">
              {t(copy.bannerPairing)}
            </p>
            <p className="mt-2 font-display text-3xl">{formatPrice(tasting.pairingPrice)}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Sticky category rail ───────────────────────────────────────────────── */

function CategoryRail({ categories, active }) {
  const t = useT();
  if (!categories.length) return null;

  return (
    <nav className="sticky top-[3.75rem] z-30 border-b border-ink/10 bg-bone/92 backdrop-blur-md lg:top-[4.25rem]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <ul className="-mx-1 flex gap-1 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {categories.map((category) => (
            <li key={category.slug}>
              <button
                type="button"
                onClick={() =>
                  scrollToTarget(`#course-${category.slug}`, { offset: -140 })
                }
                className={cx(
                  "relative whitespace-nowrap px-4 py-2 text-[0.68rem] uppercase tracking-[0.2em] transition-colors",
                  active === category.slug
                    ? "text-claret"
                    : "text-ink/50 hover:text-ink/80"
                )}
              >
                {t(category.name)}
                {active === category.slug && (
                  <motion.span
                    layoutId="menu-rail-underline"
                    className="absolute inset-x-3 -bottom-[13px] h-px bg-claret"
                    transition={{ duration: 0.45, ease: EASE }}
                  />
                )}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

/* ── One course ─────────────────────────────────────────────────────────── */

function Course({ category, isDesktop }) {
  const t = useT();
  const [preview, setPreview] = useState(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 28, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 220, damping: 28, mass: 0.4 });

  function onPointerMove(event) {
    x.set(event.clientX + 28);
    y.set(event.clientY - 110);
  }

  return (
    <section
      id={`course-${category.slug}`}
      className="scroll-mt-40 border-t border-ink/10 py-16 first:border-t-0 first:pt-4 sm:py-20"
      onPointerMove={isDesktop ? onPointerMove : undefined}
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <header className="lg:col-span-4">
          <div className="lg:sticky lg:top-40">
            <p className="eyebrow text-claret">{t(category.kicker)}</p>
            <h2 className="display-md mt-5">{t(category.name)}</h2>
            <p className="mt-5 max-w-sm text-pretty text-sm leading-relaxed text-ink/65">
              {t(category.description)}
            </p>
          </div>
        </header>

        <div className="lg:col-span-8">
          {category.items.map((item, index) => (
            <MenuRow
              key={`${category.slug}-${index}`}
              item={item}
              index={index}
              onEnter={() => isDesktop && item.image && setPreview(item)}
              onLeave={() => setPreview(null)}
            />
          ))}
        </div>
      </div>

      {/* Cursor-following plate preview — desktop only, images only */}
      <AnimatePresence>
        {preview && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.35, ease: EASE }}
            style={{ x: springX, y: springY, position: "fixed", top: 0, left: 0 }}
            className="pointer-events-none z-40 hidden w-56 lg:block"
          >
            <Figure src={preview.image} alt="" ratio="4/5" className="shadow-2xl" />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function MenuRow({ item, index, onEnter, onLeave }) {
  const t = useT();

  return (
    <Reveal
      as="article"
      delay={Math.min(index * 0.05, 0.25)}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className="group border-b border-ink/10 py-7 first:pt-0 last:border-b-0"
    >
      <div className="flex flex-wrap items-baseline gap-y-1">
        <h3 className="font-display text-xl leading-snug transition-colors duration-500 group-hover:text-claret sm:text-2xl">
          {t(item.name)}
        </h3>

        {item.tags?.length > 0 && (
          <span className="ml-3 flex items-center gap-1.5">
            {item.tags.map((tag) => {
              const Icon = TAG_ICON[tag];
              if (!Icon) return null;
              const label = t(TAG_LABEL[tag]);
              return (
                <span key={tag} title={label} className="inline-flex">
                  <Icon
                    className={cx(
                      "h-3.5 w-3.5",
                      tag === "signature" ? "text-claret" : "text-sage/80"
                    )}
                    strokeWidth={1.5}
                  />
                  <span className="sr-only">{label}</span>
                </span>
              );
            })}
          </span>
        )}

        <span className="leader hidden text-ink sm:block" />

        <span className="ml-auto shrink-0 pl-4 font-display text-lg tabular-nums text-ink/70 sm:ml-0 sm:pl-0">
          {item.price === 0 ? (
            <span className="text-[0.7rem] uppercase tracking-[0.2em] text-sage">
              {t(copy.onTheHouse)}
            </span>
          ) : (
            formatPrice(item.price)
          )}
        </span>
      </div>

      <p className="mt-2.5 max-w-xl text-pretty text-sm leading-relaxed text-ink/65">
        {t(item.description)}
      </p>
    </Reveal>
  );
}

function MenuSkeleton() {
  return (
    <div className="space-y-6 py-10">
      {Array.from({ length: 5 }).map((_, index) => (
        <div key={index} className="animate-shimmer space-y-3">
          <div className="h-5 w-1/3 bg-ink/10" />
          <div className="h-3 w-2/3 bg-ink/[0.07]" />
        </div>
      ))}
    </div>
  );
}

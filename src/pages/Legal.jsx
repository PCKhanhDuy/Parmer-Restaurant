import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import { Ornament } from "../components/UI";
import { Reveal } from "../components/Reveal";
import { legalSections, lastUpdated } from "../data/legal";
import { img, site } from "../data/site";
import { cx } from "../lib/utils";
import { scrollToHash, scrollToTarget } from "../components/SmoothScroll";
import { usePageMeta } from "../lib/usePageMeta";
import { meta } from "../data/copy";
import { legalPage as copy } from "../data/copyPages";
import { useI18n } from "../lib/i18n";
import { breadcrumbSchema } from "../lib/seo";

export default function Legal() {
  const { t, locale } = useI18n();
  usePageMeta(t(meta.legal.title), t(meta.legal.description), {
    image: img.tableSetting,
    path: "/legal",
    jsonLd: breadcrumbSchema(
      [
        { name: { en: "Home", vi: "Trang chủ" }, path: "/" },
        { name: { en: "Policies", vi: "Chính sách" }, path: "/legal" },
      ],
      locale
    ),
  });

  const { hash } = useLocation();
  const [active, setActive] = useState(legalSections[0].id);

  // Deep links from the footer land on the right section.
  useEffect(() => {
    if (!hash) return;
    const id = hash.slice(1);
    if (!legalSections.some((section) => section.id === id)) return;
    return scrollToHash(`#${id}`);
  }, [hash]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-25% 0px -65% 0px" }
    );
    legalSections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <PageHeader
        eyebrow={t(copy.eyebrow)}
        title={t(copy.title)}
        lead={t(copy.lead)}
        image={img.tableSetting}
        meta={[
          { label: t(copy.metaUpdated), value: t(lastUpdated) },
          { label: t(copy.metaCookies), value: t(copy.metaCookiesValue) },
          { label: t(copy.metaDataSold), value: t(copy.metaDataSoldValue) },
          { label: t(copy.metaTarget), value: "WCAG 2.1 AA" },
        ]}
      />

      <div className="bg-bone py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <nav className="lg:col-span-3">
              <div className="lg:sticky lg:top-32">
                <p className="eyebrow text-ink/45">{t(copy.contents)}</p>
                <ul className="mt-6 space-y-1">
                  {legalSections.map((section) => (
                    <li key={section.id}>
                      <button
                        type="button"
                        onClick={() => scrollToTarget(`#${section.id}`, { offset: -130 })}
                        className={cx(
                          "block w-full border-l py-2.5 pl-4 text-left text-sm transition-colors duration-500",
                          active === section.id
                            ? "border-claret text-claret"
                            : "border-ink/15 text-ink/55 hover:border-ink/45 hover:text-ink"
                        )}
                      >
                        {t(section.title)}
                      </button>
                    </li>
                  ))}
                </ul>

                <p className="mt-8 border-t border-ink/12 pt-6 text-xs leading-relaxed text-ink/45">
                  {t(copy.questionsGoTo)}{" "}
                  <a className="link-rule text-ink/70" href={`mailto:${site.contact.press}`}>
                    {site.contact.press}
                  </a>
                  .
                </p>
              </div>
            </nav>

            <div className="lg:col-span-9">
              {legalSections.map((section, index) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-36 border-t border-ink/12 py-12 first:border-t-0 first:pt-0 sm:py-16"
                >
                  <Reveal>
                    <p className="eyebrow text-claret">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h2 className="display-md mt-5">{t(section.title)}</h2>
                    <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-ink/70">
                      {t(section.intro)}
                    </p>
                  </Reveal>

                  <div className="mt-10 space-y-9">
                    {section.blocks.map((block) => (
                      <Reveal key={block.id} className="max-w-2xl">
                        <h3 className="font-display text-xl">{t(block.heading)}</h3>
                        <div className="mt-3.5 space-y-3.5">
                          {block.body.map((paragraph, index) => (
                            <p
                              key={index}
                              className="text-pretty text-sm leading-relaxed text-ink/65"
                            >
                              {t(paragraph)}
                            </p>
                          ))}
                        </div>
                      </Reveal>
                    ))}
                  </div>
                </section>
              ))}

              <Ornament className="mt-4" />
              <p className="mt-8 text-[0.7rem] uppercase tracking-[0.18em] text-ink/40">
                {t(copy.lastUpdatedLabel)} {t(lastUpdated)} · {site.fullName},{" "}
                {site.address.line1}, {t(site.address.line2)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

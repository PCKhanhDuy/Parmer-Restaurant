import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import Logo from "./Logo";
import LanguageToggle from "./LanguageToggle";
import { Ornament } from "./UI";
import { nav, site } from "../data/site";
import { footer as copy, ui } from "../data/copy";
import { subscribe } from "../lib/api";
import { useT } from "../lib/i18n";
import { cx, emailPattern } from "../lib/utils";

export default function Footer() {
  const t = useT();

  const explore = nav.concat([
    { label: ui.reservations, to: "/reservations" },
    { label: ui.manageBooking, to: "/reservations/manage" },
    { label: ui.giftCards, to: "/gift-cards" },
  ]);

  return (
    <footer className="grain relative bg-ink text-bone">
      <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-20 sm:px-8 lg:px-12 lg:pb-12 lg:pt-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-3">
            <Logo markClassName="h-11" />
            <p className="mt-8 max-w-xs text-pretty text-sm leading-relaxed text-bone/65">
              {t(site.intro)}
            </p>
            <div className="mt-8 flex gap-5">
              {site.social.map((channel) => (
                <a
                  key={channel.label}
                  href={channel.href}
                  target="_blank"
                  rel="noreferrer"
                  className="link-rule text-[0.68rem] uppercase tracking-[0.22em] text-bone/60 hover:text-bone"
                >
                  {channel.label}
                </a>
              ))}
            </div>
            <LanguageToggle tone="light" className="mt-7" />
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-6">
            <FooterColumn title={t(copy.visit)}>
              <p>{site.address.line1}</p>
              <p>{t(site.address.line2)}</p>
              <p className="text-bone/40">{t(site.address.country)}</p>
              <a
                className="link-rule mt-4 inline-block text-bone"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  site.address.mapsQuery
                )}`}
                target="_blank"
                rel="noreferrer"
              >
                {t(copy.openInMaps)}
              </a>
            </FooterColumn>

            <FooterColumn title={t(copy.contact)}>
              <a className="link-rule block" href={`tel:${site.contact.phoneHref}`}>
                {site.contact.phone}
              </a>
              <a className="link-rule block" href={`mailto:${site.contact.reservations}`}>
                {site.contact.reservations}
              </a>
              <a className="link-rule block" href={`mailto:${site.contact.press}`}>
                {site.contact.press}
              </a>
            </FooterColumn>

            <FooterColumn title={t(copy.explore)}>
              {explore.map((item) => (
                <Link key={item.to} to={item.to} className="link-rule block">
                  {t(item.label)}
                </Link>
              ))}
            </FooterColumn>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow text-brass-2">{t(copy.newsletterTitle)}</p>
            <p className="mt-5 text-sm leading-relaxed text-bone/65">
              {t(copy.newsletterBody)}
            </p>
            <NewsletterForm />
          </div>
        </div>

        <Ornament tone="light" className="mt-14" />

        <div className="mt-8 flex flex-col gap-4 text-[0.68rem] uppercase tracking-[0.18em] text-bone/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.fullName}
          </p>
          <div className="flex flex-wrap gap-x-8 gap-y-2">
            <Link to="/legal#privacy" className="link-rule">
              {t(copy.privacy)}
            </Link>
            <Link to="/legal#terms" className="link-rule">
              {t(copy.terms)}
            </Link>
            <Link to="/legal#accessibility" className="link-rule">
              {t(copy.accessibility)}
            </Link>
            <Link to="/contact?subject=Careers" className="link-rule">
              {t(copy.careers)}
            </Link>
          </div>
        </div>
      </div>

      {/* An oversized wordmark bleeding off the bottom edge — the one piece of
          pure typographic decoration on the site. */}
      <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden px-4">
        <p className="translate-y-[30%] text-center font-display text-[16vw] leading-[0.66] tracking-[0.05em] text-bone/[0.06]">
          PARMER
        </p>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }) {
  return (
    <div>
      <p className="eyebrow text-brass-2">{title}</p>
      <div className="mt-5 space-y-1.5 text-sm text-bone/65">{children}</div>
    </div>
  );
}

function NewsletterForm() {
  const t = useT();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);

  async function onSubmit(event) {
    event.preventDefault();
    if (!emailPattern.test(email)) {
      setError(copy.newsletterBadEmail);
      return;
    }
    setError(null);
    setStatus("sending");
    try {
      await subscribe(email);
      setStatus("done");
      setEmail("");
    } catch {
      setStatus("idle");
      setError(copy.newsletterError);
    }
  }

  if (status === "done") {
    return (
      <p className="mt-7 flex items-center gap-2.5 border border-brass/30 px-4 py-4 text-sm text-brass-2">
        <Check className="h-4 w-4" strokeWidth={1.5} />
        {t(copy.newsletterDone)}
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-7" noValidate>
      <div
        className={cx(
          "flex items-center border-b transition-colors",
          error ? "border-claret-2" : "border-bone/25 focus-within:border-brass-2"
        )}
      >
        <label htmlFor="footer-email" className="sr-only">
          {t(copy.newsletterTitle)}
        </label>
        <input
          id="footer-email"
          type="email"
          value={email}
          placeholder="your@email.com"
          onChange={(event) => setEmail(event.target.value)}
          className="w-full bg-transparent py-3 text-sm text-bone placeholder:text-bone/30 focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === "sending"}
          aria-label={t(copy.subscribe)}
          className="grid h-9 w-9 shrink-0 place-items-center text-bone/60 transition-colors hover:text-brass-2 disabled:opacity-50"
        >
          {status === "sending" ? (
            <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.5} />
          ) : (
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          )}
        </button>
      </div>
      {error && <p className="mt-2 text-xs text-claret-2">{t(error)}</p>}
    </form>
  );
}

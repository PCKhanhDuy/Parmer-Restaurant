import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import Logo from "./Logo";
import { Ornament } from "./UI";
import { nav, site } from "../data/site";
import { subscribe } from "../lib/api";
import { cx, emailPattern } from "../lib/utils";

export default function Footer() {
  return (
    <footer className="grain relative bg-ink text-bone">
      <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-20 sm:px-8 lg:px-12 lg:pb-12 lg:pt-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-3">
            <Logo markClassName="h-11" />
            <p className="mt-8 max-w-xs text-pretty text-sm leading-relaxed text-bone/65">
              {site.intro}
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
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-6">
            <FooterColumn title="Visit">
              <p>{site.address.line1}</p>
              <p>{site.address.line2}</p>
              <p className="text-bone/40">{site.address.country}</p>
              <a
                className="link-rule mt-4 inline-block text-bone"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  site.address.mapsQuery
                )}`}
                target="_blank"
                rel="noreferrer"
              >
                Open in maps
              </a>
            </FooterColumn>

            <FooterColumn title="Contact">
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

            <FooterColumn title="Explore">
              {nav.concat({ label: "Reservations", to: "/reservations" }).map((item) => (
                <Link key={item.to} to={item.to} className="link-rule block">
                  {item.label}
                </Link>
              ))}
            </FooterColumn>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow text-brass-2">The Weekly Card</p>
            <p className="mt-5 text-sm leading-relaxed text-bone/65">
              Each Tuesday we send that week's menu, what came off the boat, and any
              tables we have released. Nothing else.
            </p>
            <NewsletterForm />
          </div>
        </div>

        <Ornament tone="light" className="mt-14" />

        <div className="mt-8 flex flex-col gap-4 text-[0.68rem] uppercase tracking-[0.18em] text-bone/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.fullName}
          </p>
          <div className="flex flex-wrap gap-x-8 gap-y-2">
            <a href="#" className="link-rule">
              Privacy
            </a>
            <a href="#" className="link-rule">
              Terms
            </a>
            <a href="#" className="link-rule">
              Gift cards
            </a>
            <a href="#" className="link-rule">
              Careers
            </a>
          </div>
        </div>
      </div>

      {/* An oversized wordmark bleeding off the bottom edge — the one piece of
          pure typographic decoration on the site. */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden px-4"
      >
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
      <div className="mt-5 space-y-1.5 text-sm text-bone/60">{children}</div>
    </div>
  );
}

function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  async function onSubmit(event) {
    event.preventDefault();
    if (!emailPattern.test(email)) {
      setError("That address does not look right.");
      return;
    }
    setError("");
    setStatus("sending");
    try {
      await subscribe(email);
      setStatus("done");
      setEmail("");
    } catch {
      setStatus("idle");
      setError("Something went wrong. Try again in a moment.");
    }
  }

  if (status === "done") {
    return (
      <p className="mt-7 flex items-center gap-2.5 border border-brass/30 px-4 py-4 text-sm text-brass-2">
        <Check className="h-4 w-4" strokeWidth={1.5} />
        You are on the list. See you Tuesday.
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
          Email address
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
          aria-label="Subscribe"
          className="grid h-9 w-9 shrink-0 place-items-center text-bone/60 transition-colors hover:text-brass-2 disabled:opacity-50"
        >
          {status === "sending" ? (
            <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.5} />
          ) : (
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          )}
        </button>
      </div>
      {error && <p className="mt-2 text-xs text-claret-2">{error}</p>}
    </form>
  );
}

import { useState } from "react";
import { Check, Loader2, Phone } from "lucide-react";
import PageHeader from "../components/PageHeader";
import Accordion from "../components/Accordion";
import { Figure } from "../components/Figure";
import { Button, Eyebrow, Ornament, SectionHeading } from "../components/UI";
import { Reveal, RevealGroup, RevealItem } from "../components/Reveal";
import { eventFormats, eventMenus, privateFaqs, privateSpaces } from "../data/content";
import { img, site } from "../data/site";
import { sendEnquiry } from "../lib/api";
import { faqSchema } from "../lib/seo";
import {
  addDays,
  cx,
  emailPattern,
  formatPrice,
  phonePattern,
  toISODate,
} from "../lib/utils";
import { usePageMeta } from "../lib/usePageMeta";

export default function PrivateDining() {
  usePageMeta(
    "Private Dining & Events — Parmer Restaurants",
    "Salon Parmer, the cellar table, or the whole forty-eight-seat room. Private dining and event hire in District 1, Saigon.",
    { image: img.privateRoom, path: "/private-dining", jsonLd: faqSchema(privateFaqs) }
  );

  return (
    <>
      <PageHeader
        eyebrow="Private dining & events"
        title="Take the room for the night"
        lead="Three ways to have Parmer to yourself — a private salon, one table underground, or the whole forty-eight seats with the door closed behind you."
        image={img.privateRoom}
        meta={[
          { label: "Seated", value: "Up to 48" },
          { label: "Standing", value: "Up to 80" },
          { label: "Spaces", value: "Three" },
          { label: "Notice", value: "3 weeks" },
        ]}
      />

      <Formats />
      <Spaces />
      <Menus />
      <Enquiry />

      <section className="bg-bone py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <div className="text-claret">
                <Eyebrow>The practical part</Eyebrow>
              </div>
              <h2 className="display-md mt-6">Before you enquire</h2>
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-ink/65">
                Anything not covered here, telephone the restaurant and ask for Vy —
                she runs every event in the building.
              </p>
              <a
                href={`tel:${site.contact.phoneHref}`}
                className="link-rule mt-7 inline-flex items-center gap-2.5 text-sm text-ink/75"
              >
                <Phone className="h-4 w-4 text-claret" strokeWidth={1.4} />
                {site.contact.phone}
              </a>
            </div>

            <div className="lg:col-span-8">
              <Accordion items={privateFaqs} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* ── Formats ────────────────────────────────────────────────────────────── */

function Formats() {
  return (
    <section className="grain bg-char py-16 text-bone sm:py-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <RevealGroup gap={0.08} className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {eventFormats.map((format, index) => (
            <RevealItem key={format.name}>
              <span className="font-display text-sm tracking-[0.2em] text-brass-2">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h2 className="mt-4 font-display text-2xl">{format.name}</h2>
              <p className="mt-3 text-pretty text-sm leading-relaxed text-bone/60">
                {format.detail}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

/* ── Spaces ─────────────────────────────────────────────────────────────── */

function Spaces() {
  return (
    <section className="bg-bone py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Three rooms"
          title="Pick the one that fits the evening"
          lead="Every space is cooked for by the same kitchen and the same hearth. What changes is how many of you there are and how private you want to be."
        />

        <div className="mt-14 space-y-20 lg:mt-20 lg:space-y-28">
          {privateSpaces.map((space, index) => (
            <Reveal
              key={space.slug}
              className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16"
            >
              <div
                className={cx(
                  "lg:col-span-6",
                  index % 2 === 1 && "lg:order-2"
                )}
              >
                <Figure src={space.image} alt={space.name} ratio="4/3" zoomOnHover />
              </div>

              <div className={cx("lg:col-span-6", index % 2 === 1 && "lg:order-1")}>
                {/* The one-liner reads as a subhead, not as a letterspaced
                    eyebrow — a full sentence in caps is unreadable. */}
                <p className="eyebrow text-claret">
                  Room {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="display-md mt-5">{space.name}</h3>
                <p className="mt-3 font-display text-lg italic text-ink/55">{space.lead}</p>
                <p className="mt-5 max-w-lg text-pretty leading-relaxed text-ink/70">
                  {space.description}
                </p>

                <dl className="mt-8 grid grid-cols-2 gap-6 border-y border-ink/12 py-6 sm:grid-cols-3">
                  <Stat label="Seated" value={space.seated} />
                  <Stat label="Standing" value={space.standing} />
                  <Stat label="Minimum spend" value={space.minimum} suffix="K" />
                </dl>

                <ul className="mt-7 space-y-2.5">
                  {space.includes.map((line) => (
                    <li key={line} className="flex items-start gap-3 text-sm text-ink/65">
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-claret"
                        strokeWidth={2}
                      />
                      {line}
                    </li>
                  ))}
                </ul>

                <div className="mt-9">
                  <Button href="#enquire" variant="outlineDark">
                    Enquire about {space.name}
                  </Button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value, suffix }) {
  return (
    <div>
      <dt className="text-[0.58rem] uppercase tracking-[0.24em] text-ink/45">{label}</dt>
      <dd className="mt-2 font-display text-lg">
        {value}
        {suffix && value !== "—" && (
          <span className="ml-1 align-super text-[0.6rem] text-ink/40">{suffix}</span>
        )}
      </dd>
    </div>
  );
}

/* ── Menus ──────────────────────────────────────────────────────────────── */

function Menus() {
  return (
    <section className="bg-parchment py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="What you eat"
          title="Three starting points"
          lead="None of these is fixed. Tell us the occasion and the kitchen drafts something within three days — these are simply the shapes most evenings settle into."
        />

        <RevealGroup gap={0.1} className="mt-14 grid gap-6 md:grid-cols-3 lg:mt-20">
          {eventMenus.map((menu) => (
            <RevealItem
              key={menu.name}
              className="flex flex-col border border-ink/12 bg-bone/50 p-8"
            >
              <p className="text-[0.6rem] uppercase tracking-[0.24em] text-claret">
                {menu.courses}
              </p>
              <h3 className="mt-4 font-display text-2xl">{menu.name}</h3>
              <p className="mt-4 flex-1 text-pretty text-sm leading-relaxed text-ink/65">
                {menu.note}
              </p>
              <p className="mt-7 border-t border-ink/12 pt-5 font-display text-3xl">
                {formatPrice(menu.price)}
                <span className="ml-1.5 align-super text-xs text-ink/40">K</span>
                <span className="ml-2 align-baseline text-[0.6rem] uppercase tracking-[0.2em] text-ink/40">
                  per guest
                </span>
              </p>
            </RevealItem>
          ))}
        </RevealGroup>

        <Ornament className="mt-14" />

        <p className="mt-8 max-w-2xl text-[0.7rem] uppercase leading-relaxed tracking-[0.16em] text-ink/40">
          Prices in thousands of VND per guest, before a 5% service charge and VAT.
          Minimum spends are food and beverage, never a hire fee.
        </p>
      </div>
    </section>
  );
}

/* ── Enquiry ────────────────────────────────────────────────────────────── */

const GUEST_BANDS = ["2 — 8", "9 — 22", "23 — 48", "48+"];

function Enquiry() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    date: toISODate(addDays(new Date(), 28)),
    guests: GUEST_BANDS[1],
    space: privateSpaces[0].name,
    format: eventFormats[0].name,
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  const update = (patch) => setValues((prev) => ({ ...prev, ...patch }));

  async function onSubmit(event) {
    event.preventDefault();
    const next = {};
    if (!values.name.trim()) next.name = "Required";
    if (!emailPattern.test(values.email)) next.email = "Enter a valid email address";
    if (!phonePattern.test(values.phone)) next.phone = "Enter a contactable number";
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("sending");
    try {
      // Folded into the shared enquiries table rather than a second endpoint —
      // the events manager reads one inbox, not two.
      await sendEnquiry({
        name: values.name,
        email: values.email,
        subject: "Private dining",
        message: [
          `Space: ${values.space}`,
          `Format: ${values.format}`,
          `Preferred date: ${values.date}`,
          `Party size: ${values.guests}`,
          `Telephone: ${values.phone}`,
          "",
          values.message.trim() || "(no further detail)",
        ].join("\n"),
      });
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <section id="enquire" className="scroll-mt-32 bg-ink py-20 text-bone sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-xl">
            <div className="grid h-14 w-14 place-items-center rounded-full border border-brass/50 text-brass-2">
              <Check className="h-6 w-6" strokeWidth={1.5} />
            </div>
            <h2 className="display-md mt-8">Enquiry received.</h2>
            <p className="mt-6 leading-relaxed text-bone/65">
              Thank you, {values.name.split(" ")[0]}. Vy will write to {values.email}{" "}
              within the day with availability for {values.space} and a first draft of
              what the kitchen would cook. If it is urgent, telephone —{" "}
              <a className="link-rule text-bone" href={`tel:${site.contact.phoneHref}`}>
                {site.contact.phone}
              </a>
              .
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Button to="/menu" variant="bone">
                Read this week's menu
              </Button>
              <Button to="/gallery" variant="outlineLight">
                See the rooms
              </Button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="enquire"
      className="grain scroll-mt-32 bg-ink py-20 text-bone sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="text-brass-2">
              <Eyebrow>Enquire</Eyebrow>
            </div>
            <h2 className="display-lg mt-6 text-balance">Tell us about the evening</h2>
            <p className="mt-7 max-w-sm text-pretty leading-relaxed text-bone/65">
              A date, a rough number and a sentence about the occasion is enough to
              start. Nothing is committed until you have seen a menu and a number you
              are happy with.
            </p>
            <Ornament tone="light" className="my-9" />
            <a
              href={`tel:${site.contact.phoneHref}`}
              className="flex items-center gap-2.5 text-sm text-bone/70 transition-colors hover:text-bone"
            >
              <Phone className="h-4 w-4 text-brass-2" strokeWidth={1.4} />
              {site.contact.phone}
            </a>
          </div>

          <form onSubmit={onSubmit} noValidate className="lg:col-span-8">
            <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
              <DarkField label="Name" error={errors.name}>
                <input
                  type="text"
                  value={values.name}
                  autoComplete="name"
                  onChange={(event) => update({ name: event.target.value })}
                  className={darkInput(errors.name)}
                />
              </DarkField>

              <DarkField label="Email" error={errors.email}>
                <input
                  type="email"
                  value={values.email}
                  autoComplete="email"
                  onChange={(event) => update({ email: event.target.value })}
                  className={darkInput(errors.email)}
                />
              </DarkField>

              <DarkField label="Telephone" error={errors.phone}>
                <input
                  type="tel"
                  value={values.phone}
                  autoComplete="tel"
                  onChange={(event) => update({ phone: event.target.value })}
                  className={darkInput(errors.phone)}
                />
              </DarkField>

              <DarkField label="Preferred date">
                <input
                  type="date"
                  value={values.date}
                  min={toISODate(new Date())}
                  onChange={(event) => update({ date: event.target.value })}
                  className={cx(darkInput(false), "[color-scheme:dark]")}
                />
              </DarkField>
            </div>

            <ChipRow
              label="Which room"
              options={privateSpaces.map((space) => space.name)}
              value={values.space}
              onChange={(space) => update({ space })}
            />

            <ChipRow
              label="Party size"
              options={GUEST_BANDS}
              value={values.guests}
              onChange={(guests) => update({ guests })}
            />

            <ChipRow
              label="Format"
              options={eventFormats.map((format) => format.name)}
              value={values.format}
              onChange={(format) => update({ format })}
            />

            <div className="mt-9">
              <p className="text-[0.6rem] uppercase tracking-[0.22em] text-bone/45">
                Anything else
              </p>
              <textarea
                rows={4}
                value={values.message}
                onChange={(event) => update({ message: event.target.value })}
                placeholder="Twelve of us, a fiftieth birthday, two vegetarians and one coeliac. We would like to keep going past midnight."
                className="mt-3 w-full border border-bone/20 bg-transparent p-4 text-sm leading-relaxed text-bone placeholder:text-bone/25 focus:border-brass-2 focus:outline-none"
              />
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <Button type="submit" variant="bone" disabled={status === "sending"}>
                {status === "sending" ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={1.6} />
                    Sending
                  </>
                ) : (
                  "Send enquiry"
                )}
              </Button>
              {status === "error" && (
                <p className="text-sm text-brass-2">
                  That did not go through. Please try again, or telephone us.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function darkInput(error) {
  return cx(
    "mt-2 w-full border-b bg-transparent py-2.5 text-[0.95rem] text-bone transition-colors focus:outline-none",
    error ? "border-brass-2" : "border-bone/25 focus:border-brass-2"
  );
}

function DarkField({ label, error, children }) {
  return (
    <label className="block">
      <span className="text-[0.6rem] uppercase tracking-[0.22em] text-bone/45">{label}</span>
      {children}
      {error && <span className="mt-2 block text-xs text-brass-2">{error}</span>}
    </label>
  );
}

function ChipRow({ label, options, value, onChange }) {
  return (
    <div className="mt-9">
      <p className="text-[0.6rem] uppercase tracking-[0.22em] text-bone/45">{label}</p>
      <div className="mt-3.5 flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            className={cx(
              "border px-4 py-2.5 text-[0.64rem] uppercase tracking-[0.16em] transition-colors duration-500",
              value === option
                ? "border-brass-2 bg-brass-2/15 text-bone"
                : "border-bone/20 text-bone/55 hover:border-bone/50"
            )}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

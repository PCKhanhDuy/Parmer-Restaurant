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
import { meta, ui } from "../data/copy";
import { privateDining as copy } from "../data/copyPages";
import { useI18n, useT } from "../lib/i18n";

export default function PrivateDining() {
  const { t, locale } = useI18n();
  usePageMeta(t(meta.privateDining.title), t(meta.privateDining.description), {
    image: img.privateRoom,
    path: "/private-dining",
    jsonLd: faqSchema(privateFaqs, locale),
  });

  return (
    <>
      <PageHeader
        eyebrow={t(copy.eyebrow)}
        title={t(copy.title)}
        lead={t(copy.lead)}
        image={img.privateRoom}
        meta={[
          { label: t(copy.metaSeated), value: t(copy.metaSeatedValue) },
          { label: t(copy.metaStanding), value: t(copy.metaStandingValue) },
          { label: t(copy.metaSpaces), value: t(copy.metaSpacesValue) },
          { label: t(copy.metaNotice), value: t(copy.metaNoticeValue) },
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
                <Eyebrow>{t(copy.faqEyebrow)}</Eyebrow>
              </div>
              <h2 className="display-md mt-6">{t(copy.faqTitle)}</h2>
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-ink/65">
                {t(copy.faqLead)}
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
  const t = useT();

  return (
    <section className="grain bg-char py-16 text-bone sm:py-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <RevealGroup gap={0.08} className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {eventFormats.map((format, index) => (
            <RevealItem key={format.id}>
              <span className="font-display text-sm tracking-[0.2em] text-brass-2">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h2 className="mt-4 font-display text-2xl">{t(format.name)}</h2>
              <p className="mt-3 text-pretty text-sm leading-relaxed text-bone/60">
                {t(format.detail)}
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
  const t = useT();

  return (
    <section className="bg-bone py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow={t(copy.roomsEyebrow)}
          title={t(copy.roomsTitle)}
          lead={t(copy.roomsLead)}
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
                <Figure src={space.image} alt={t(space.name)} ratio="4/3" zoomOnHover />
              </div>

              <div className={cx("lg:col-span-6", index % 2 === 1 && "lg:order-1")}>
                {/* The one-liner reads as a subhead, not as a letterspaced
                    eyebrow — a full sentence in caps is unreadable. */}
                <p className="eyebrow text-claret">
                  {t(copy.room)} {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="display-md mt-5">{t(space.name)}</h3>
                <p className="mt-3 font-display text-lg italic text-ink/55">{t(space.lead)}</p>
                <p className="mt-5 max-w-lg text-pretty leading-relaxed text-ink/70">
                  {t(space.description)}
                </p>

                <dl className="mt-8 grid grid-cols-2 gap-6 border-y border-ink/12 py-6 sm:grid-cols-3">
                  <Stat label={t(copy.statSeated)} value={t(space.seated)} />
                  <Stat label={t(copy.statStanding)} value={t(space.standing)} />
                  <Stat label={t(copy.statMinimum)} value={space.minimum} suffix="K" />
                </dl>

                <ul className="mt-7 space-y-2.5">
                  {t(space.includes).map((line) => (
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
                    {t(copy.enquireAbout)} {t(space.name)}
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
  const t = useT();

  return (
    <section className="bg-parchment py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow={t(copy.menusEyebrow)}
          title={t(copy.menusTitle)}
          lead={t(copy.menusLead)}
        />

        <RevealGroup gap={0.1} className="mt-14 grid gap-6 md:grid-cols-3 lg:mt-20">
          {eventMenus.map((menu) => (
            <RevealItem
              key={menu.id}
              className="flex flex-col border border-ink/12 bg-bone/50 p-8"
            >
              <p className="text-[0.6rem] uppercase tracking-[0.24em] text-claret">
                {t(menu.courses)}
              </p>
              <h3 className="mt-4 font-display text-2xl">{t(menu.name)}</h3>
              <p className="mt-4 flex-1 text-pretty text-sm leading-relaxed text-ink/65">
                {t(menu.note)}
              </p>
              <p className="mt-7 border-t border-ink/12 pt-5 font-display text-3xl">
                {formatPrice(menu.price)}
                <span className="ml-1.5 align-super text-xs text-ink/40">K</span>
                <span className="ml-2 align-baseline text-[0.6rem] uppercase tracking-[0.2em] text-ink/40">
                  {t(ui.perGuest)}
                </span>
              </p>
            </RevealItem>
          ))}
        </RevealGroup>

        <Ornament className="mt-14" />

        <p className="mt-8 max-w-2xl text-[0.7rem] uppercase leading-relaxed tracking-[0.16em] text-ink/40">
          {t(copy.menusNote)}
        </p>
      </div>
    </section>
  );
}

/* ── Enquiry ────────────────────────────────────────────────────────────── */

const GUEST_BANDS = ["2 — 8", "9 — 22", "23 — 48", "48+"];

// The enquiry email is read by staff in English, so resolve the slug there.
const spaceName = (slug) =>
  privateSpaces.find((space) => space.slug === slug)?.name.en ?? slug;
const formatName = (id) =>
  eventFormats.find((format) => format.id === id)?.name.en ?? id;

function Enquiry() {
  const t = useT();
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    date: toISODate(addDays(new Date(), 28)),
    guests: GUEST_BANDS[1],
    space: privateSpaces[0].slug,
    format: eventFormats[0].id,
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  const update = (patch) => setValues((prev) => ({ ...prev, ...patch }));

  async function onSubmit(event) {
    event.preventDefault();
    const next = {};
    if (!values.name.trim()) next.name = ui.required;
    if (!emailPattern.test(values.email)) next.email = ui.invalidEmail;
    if (!phonePattern.test(values.phone)) next.phone = ui.invalidPhone;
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
          `Space: ${spaceName(values.space)}`,
          `Format: ${formatName(values.format)}`,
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
            <h2 className="display-md mt-8">{t(copy.doneTitle)}</h2>
            <p className="mt-6 leading-relaxed text-bone/65">
              {t(copy.doneBodyA)}, {values.name.split(" ")[0]}. {t(copy.doneBodyB)}{" "}
              {values.email} {t(copy.doneBodyC)} {spaceName(values.space)}{" "}
              {t(copy.doneBodyD)}{" "}
              <a className="link-rule text-bone" href={`tel:${site.contact.phoneHref}`}>
                {site.contact.phone}
              </a>
              .
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Button to="/menu" variant="bone">
                {t(ui.seeMenu)}
              </Button>
              <Button to="/gallery" variant="outlineLight">
                {t(copy.seeRooms)}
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
              <Eyebrow>{t(copy.enquireEyebrow)}</Eyebrow>
            </div>
            <h2 className="display-lg mt-6 text-balance">{t(copy.enquireTitle)}</h2>
            <p className="mt-7 max-w-sm text-pretty leading-relaxed text-bone/65">
              {t(copy.enquireLead)}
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
              <DarkField label={t(copy.fieldName)} error={t(errors.name)}>
                <input
                  type="text"
                  value={values.name}
                  autoComplete="name"
                  onChange={(event) => update({ name: event.target.value })}
                  className={darkInput(errors.name)}
                />
              </DarkField>

              <DarkField label={t(copy.fieldEmail)} error={t(errors.email)}>
                <input
                  type="email"
                  value={values.email}
                  autoComplete="email"
                  onChange={(event) => update({ email: event.target.value })}
                  className={darkInput(errors.email)}
                />
              </DarkField>

              <DarkField label={t(copy.fieldPhone)} error={t(errors.phone)}>
                <input
                  type="tel"
                  value={values.phone}
                  autoComplete="tel"
                  onChange={(event) => update({ phone: event.target.value })}
                  className={darkInput(errors.phone)}
                />
              </DarkField>

              <DarkField label={t(copy.fieldDate)}>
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
              label={t(copy.whichRoom)}
              options={privateSpaces.map((space) => ({
                key: space.slug,
                label: space.name,
              }))}
              value={values.space}
              onChange={(space) => update({ space })}
            />

            <ChipRow
              label={t(copy.partySize)}
              options={GUEST_BANDS.map((band) => ({ key: band, label: band }))}
              value={values.guests}
              onChange={(guests) => update({ guests })}
            />

            <ChipRow
              label={t(copy.format)}
              options={eventFormats.map((format) => ({
                key: format.id,
                label: format.name,
              }))}
              value={values.format}
              onChange={(format) => update({ format })}
            />

            <div className="mt-9">
              <p className="text-[0.6rem] uppercase tracking-[0.22em] text-bone/45">
                {t(copy.anythingElse)}
              </p>
              <textarea
                rows={4}
                value={values.message}
                onChange={(event) => update({ message: event.target.value })}
                placeholder={t(copy.messagePlaceholder)}
                className="mt-3 w-full border border-bone/20 bg-transparent p-4 text-sm leading-relaxed text-bone placeholder:text-bone/25 focus:border-brass-2 focus:outline-none"
              />
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <Button type="submit" variant="bone" disabled={status === "sending"}>
                {status === "sending" ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={1.6} />
                    {t(ui.sending)}
                  </>
                ) : (
                  t(copy.send)
                )}
              </Button>
              {status === "error" && (
                <p className="text-sm text-brass-2">
                  {t(ui.sendFailed)}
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

// Options are { key, label } so the value that reaches the inbox stays
// stable while the visible label follows the language.
function ChipRow({ label, options, value, onChange }) {
  const t = useT();

  return (
    <div className="mt-9">
      <p className="text-[0.6rem] uppercase tracking-[0.22em] text-bone/45">{label}</p>
      <div className="mt-3.5 flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.key}
            type="button"
            onClick={() => onChange(option.key)}
            className={cx(
              "border px-4 py-2.5 text-[0.64rem] uppercase tracking-[0.16em] transition-colors duration-500",
              value === option.key
                ? "border-brass-2 bg-brass-2/15 text-bone"
                : "border-bone/20 text-bone/55 hover:border-bone/50"
            )}
          >
            {t(option.label)}
          </button>
        ))}
      </div>
    </div>
  );
}

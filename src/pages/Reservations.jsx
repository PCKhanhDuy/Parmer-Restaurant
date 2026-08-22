import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Loader2,
  Phone,
  Users,
} from "lucide-react";
import PageHeader from "../components/PageHeader";
import Accordion from "../components/Accordion";
import { Button, Eyebrow, Ornament } from "../components/UI";
import {
  SERVICES,
  createReservation,
  getAvailability,
  isClosed,
  servicesForDate,
} from "../lib/api";
import { faqs } from "../data/content";
import { img, site } from "../data/site";
import {
  addDays,
  cx,
  emailPattern,
  formatLongDate,
  formatShortDate,
  phonePattern,
  toISODate,
} from "../lib/utils";
import { usePageMeta } from "../lib/usePageMeta";
import { meta, ui } from "../data/copy";
import { booking as copy } from "../data/copyPages";
import { useI18n, useT } from "../lib/i18n";
import { faqSchema } from "../lib/seo";
import { scrollToTarget } from "../components/SmoothScroll";
import { EASE } from "../lib/motion";

const STEPS = [copy.stepWhen, copy.stepTime, copy.stepDetails];

// `key` is what is stored and emailed, so it stays English whichever
// language the guest booked in; only the label follows the locale.
const OCCASIONS = [
  { key: "No occasion", label: copy.occasionNone },
  { key: "Birthday", label: copy.occasionBirthday },
  { key: "Anniversary", label: copy.occasionAnniversary },
  { key: "Business", label: copy.occasionBusiness },
  { key: "Celebration", label: copy.occasionCelebration },
];

const SEATINGS = [
  {
    value: "dining-room",
    label: copy.seatingDiningRoom,
    note: copy.seatingDiningRoomNote,
  },
  { value: "counter", label: copy.seatingCounter, note: copy.seatingCounterNote },
  { value: "cellar", label: copy.seatingCellar, note: copy.seatingCellarNote },
];

const emptyForm = {
  date: toISODate(addDays(new Date(), 1)),
  partySize: 2,
  service: "dinner",
  time: "",
  occasion: OCCASIONS[0].key,
  seating: "dining-room",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  notes: "",
  marketingOptIn: false,
};

export default function Reservations() {
  const { t, locale } = useI18n();
  usePageMeta(t(meta.reservations.title), t(meta.reservations.description), {
    image: img.diningRoom,
    path: "/reservations",
    jsonLd: faqSchema(faqs, locale),
  });

  const { state } = useLocation();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(() => ({ ...emptyForm, ...(state ?? {}) }));
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [confirmation, setConfirmation] = useState(null);
  const flowRef = useRef(null);

  const update = (patch) => setForm((prev) => ({ ...prev, ...patch }));

  // Keep the service valid whenever the date moves to a day we do not run it.
  useEffect(() => {
    const available = servicesForDate(form.date);
    if (available.length && !available.includes(form.service)) {
      update({ service: available[0], time: "" });
    }
  }, [form.date]); // eslint-disable-line react-hooks/exhaustive-deps

  function goTo(next) {
    setStep(next);
    if (flowRef.current) scrollToTarget(flowRef.current, { offset: -110 });
  }

  function validateDetails() {
    const next = {};
    if (!form.firstName.trim()) next.firstName = ui.required;
    if (!form.lastName.trim()) next.lastName = ui.required;
    if (!emailPattern.test(form.email)) next.email = ui.invalidEmail;
    if (!phonePattern.test(form.phone)) next.phone = ui.invalidPhone;
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(event) {
    event.preventDefault();
    if (!validateDetails()) return;

    setStatus("sending");
    try {
      const saved = await createReservation(form);
      setConfirmation(saved);
      setStatus("done");
      goTo(3);
    } catch (error) {
      setStatus("error");
    }
  }

  return (
    <>
      <PageHeader
        eyebrow={t(copy.eyebrow)}
        title={t(copy.title)}
        lead={t(copy.lead)}
        image={img.diningRoom}
        meta={[
          { label: t(copy.metaAhead), value: t(copy.metaAheadValue) },
          { label: t(copy.metaLargest), value: t(copy.metaLargestValue) },
          { label: t(copy.metaHold), value: t(copy.metaHoldValue) },
          { label: t(copy.metaClosed), value: t(copy.metaClosedValue) },
        ]}
      />

      <div ref={flowRef} className="bg-bone py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7 xl:col-span-8">
              {step < 3 && <Stepper step={step} onSelect={goTo} />}

              <form onSubmit={onSubmit} noValidate className="mt-12">
                <AnimatePresence mode="wait">
                  {step === 0 && (
                    <StepPanel key="when">
                      <StepWhen form={form} update={update} />
                    </StepPanel>
                  )}
                  {step === 1 && (
                    <StepPanel key="time">
                      <StepTime form={form} update={update} />
                    </StepPanel>
                  )}
                  {step === 2 && (
                    <StepPanel key="details">
                      <StepDetails form={form} update={update} errors={errors} />
                    </StepPanel>
                  )}
                  {step === 3 && confirmation && (
                    <StepPanel key="done">
                      <Confirmation booking={confirmation} form={form} />
                    </StepPanel>
                  )}
                </AnimatePresence>

                {step < 3 && (
                  <div className="mt-14 flex flex-wrap items-center gap-4">
                    {step > 0 && (
                      <Button
                        variant="outlineDark"
                        onClick={() => goTo(step - 1)}
                        className="px-6"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
                        {t(ui.back)}
                      </Button>
                    )}

                    {step < 2 && (
                      <Button
                        variant="primary"
                        onClick={() => goTo(step + 1)}
                        disabled={
                          (step === 0 && isClosed(form.date)) || (step === 1 && !form.time)
                        }
                      >
                        {t(ui.continue)}
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </Button>
                    )}

                    {step === 2 && (
                      <Button variant="primary" type="submit" disabled={status === "sending"}>
                        {status === "sending" ? (
                          <>
                            <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={1.6} />
                            {t(ui.sending)}
                          </>
                        ) : (
                          <>
                            {t(copy.confirm)}
                            <Check className="h-3.5 w-3.5" strokeWidth={1.8} />
                          </>
                        )}
                      </Button>
                    )}

                    {status === "error" && (
                      <p className="text-sm text-claret">
                        {t(copy.saveFailed)}
                      </p>
                    )}
                  </div>
                )}
              </form>
            </div>

            <aside className="lg:col-span-5 xl:col-span-4">
              <Summary form={form} step={step} confirmation={confirmation} />
            </aside>
          </div>
        </div>
      </div>

      <FaqSection />
    </>
  );
}

/* ── Chrome ─────────────────────────────────────────────────────────────── */

function StepPanel({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -24 }}
      transition={{ duration: 0.45, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

function Stepper({ step, onSelect }) {
  const t = useT();

  return (
    <ol className="flex items-center gap-3 sm:gap-6">
      {STEPS.map((label, index) => {
        const done = index < step;
        const active = index === step;
        return (
          <li key={index} className="flex flex-1 items-center gap-3">
            <button
              type="button"
              disabled={index > step}
              onClick={() => onSelect(index)}
              className="flex items-center gap-3 disabled:cursor-default"
            >
              <span
                className={cx(
                  "grid h-9 w-9 shrink-0 place-items-center border text-[0.68rem] transition-colors duration-500",
                  active && "border-claret bg-claret text-bone",
                  done && "border-claret/40 text-claret",
                  !active && !done && "border-ink/20 text-ink/35"
                )}
              >
                {done ? <Check className="h-3.5 w-3.5" strokeWidth={2} /> : index + 1}
              </span>
              <span
                className={cx(
                  "hidden text-[0.66rem] uppercase tracking-[0.24em] sm:block",
                  active ? "text-ink" : "text-ink/45"
                )}
              >
                {t(label)}
              </span>
            </button>
            {index < STEPS.length - 1 && (
              <span
                className={cx(
                  "h-px flex-1 transition-colors duration-700",
                  done ? "bg-claret/40" : "bg-ink/15"
                )}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}

function FieldLabel({ children, hint }) {
  return (
    <div className="mb-5 flex items-baseline justify-between gap-4">
      <p className="eyebrow text-ink/50">{children}</p>
      {hint && <p className="text-xs text-ink/45">{hint}</p>}
    </div>
  );
}

/* ── Step 1 — when ──────────────────────────────────────────────────────── */

function StepWhen({ form, update }) {
  const { t, dateTag } = useI18n();
  const days = useMemo(
    () => Array.from({ length: 14 }, (_, index) => toISODate(addDays(new Date(), index))),
    []
  );
  const available = servicesForDate(form.date);
  const closed = available.length === 0;

  return (
    <div className="space-y-14">
      <section>
        <FieldLabel hint={t(copy.chooseDateHint)}>{t(copy.chooseDate)}</FieldLabel>

        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-3 [scrollbar-width:thin]">
          {days.map((day) => {
            const dayClosed = isClosed(day);
            const selected = form.date === day;
            return (
              <button
                key={day}
                type="button"
                disabled={dayClosed}
                onClick={() => update({ date: day, time: "" })}
                className={cx(
                  "group relative flex w-[4.7rem] shrink-0 flex-col items-center gap-1 border py-4 transition-all duration-400",
                  selected
                    ? "border-claret bg-claret text-bone"
                    : dayClosed
                      ? "border-ink/10 text-ink/25"
                      : "border-ink/15 text-ink/70 hover:border-ink/45"
                )}
              >
                <span className="text-[0.58rem] uppercase tracking-[0.18em] opacity-70">
                  {new Date(`${day}T12:00:00`).toLocaleDateString(dateTag, {
                    weekday: "short",
                  })}
                </span>
                <span className="font-display text-2xl leading-none">
                  {new Date(`${day}T12:00:00`).getDate()}
                </span>
                <span className="text-[0.55rem] uppercase tracking-[0.14em] opacity-60">
                  {dayClosed
                    ? t(copy.closedShort)
                    : new Date(`${day}T12:00:00`).toLocaleDateString(dateTag, {
                        month: "short",
                      })}
                </span>
              </button>
            );
          })}
        </div>

        <label className="mt-5 inline-flex items-center gap-3 border-b border-ink/20 pb-2 text-sm text-ink/60 focus-within:border-claret">
          <Calendar className="h-4 w-4" strokeWidth={1.4} />
          <span className="sr-only">{t(copy.pickAnotherDate)}</span>
          <input
            type="date"
            value={form.date}
            min={toISODate(new Date())}
            max={toISODate(addDays(new Date(), 60))}
            onChange={(event) => update({ date: event.target.value, time: "" })}
            className="bg-transparent text-sm text-ink focus:outline-none"
          />
        </label>
      </section>

      <section>
        <FieldLabel hint={t(copy.howManyHint)}>{t(copy.howMany)}</FieldLabel>
        <div className="flex flex-wrap gap-2">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((count) => (
            <button
              key={count}
              type="button"
              onClick={() => update({ partySize: count })}
              className={cx(
                "h-12 w-12 border font-display text-lg transition-all duration-400",
                form.partySize === count
                  ? "border-claret bg-claret text-bone"
                  : "border-ink/15 text-ink/70 hover:border-ink/45"
              )}
            >
              {count}
            </button>
          ))}
          <button
            type="button"
            onClick={() => update({ partySize: 9 })}
            className={cx(
              "h-12 border px-5 text-[0.68rem] uppercase tracking-[0.18em] transition-all duration-400",
              form.partySize >= 9
                ? "border-claret bg-claret text-bone"
                : "border-ink/15 text-ink/70 hover:border-ink/45"
            )}
          >
            {t(copy.nineOrMore)}
          </button>
        </div>

        {form.partySize >= 9 && (
          <motion.p
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 border-l-2 border-brass/50 pl-4 text-sm leading-relaxed text-ink/65"
          >
            {t(copy.largePartyNote)} {site.contact.phone}.
          </motion.p>
        )}
      </section>

      <section>
        <FieldLabel>{t(copy.lunchOrDinner)}</FieldLabel>
        {closed ? (
          <p className="border border-ink/12 bg-parchment/60 p-5 text-sm text-ink/60">
            {t(copy.darkMonday)}
          </p>
        ) : (
          <div className="flex flex-wrap gap-3">
            {available.map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => update({ service: key, time: "" })}
                className={cx(
                  "border px-7 py-4 text-[0.68rem] uppercase tracking-[0.22em] transition-all duration-400",
                  form.service === key
                    ? "border-claret bg-claret text-bone"
                    : "border-ink/15 text-ink/70 hover:border-ink/45"
                )}
              >
                {t(SERVICES[key].label)}
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

/* ── Step 2 — time ──────────────────────────────────────────────────────── */

function StepTime({ form, update }) {
  const t = useT();
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    getAvailability(form.date, form.service)
      .then((data) => alive && setSlots(data))
      .catch(() => alive && setSlots([]))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [form.date, form.service]);

  return (
    <div>
      <FieldLabel
        hint={`${t(SERVICES[form.service]?.label)} · ${formatShortDate(form.date)}`}
      >
        {t(copy.pickTime)}
      </FieldLabel>

      {loading ? (
        <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="h-[4.6rem] animate-shimmer bg-ink/[0.06]" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
          {slots.map((slot) => {
            const full = slot.seatsLeft < form.partySize;
            const scarce = !full && slot.seatsLeft <= 10;
            const selected = form.time === slot.time;
            return (
              <button
                key={slot.time}
                type="button"
                disabled={full}
                onClick={() => update({ time: slot.time })}
                className={cx(
                  "flex flex-col items-center gap-1 border py-4 transition-all duration-400",
                  selected
                    ? "border-claret bg-claret text-bone"
                    : full
                      ? "border-ink/10 text-ink/25 line-through"
                      : "border-ink/15 text-ink/75 hover:border-ink/45"
                )}
              >
                <span className="font-display text-xl tabular-nums">{slot.time}</span>
                <span
                  className={cx(
                    "text-[0.53rem] uppercase tracking-[0.16em]",
                    selected ? "text-bone/70" : scarce ? "text-claret" : "text-ink/35"
                  )}
                >
                  {full
                    ? t(copy.full)
                    : scarce
                      ? `${slot.seatsLeft} ${t(copy.seatsLeft)}`
                      : t(copy.available)}
                </span>
              </button>
            );
          })}
        </div>
      )}

      <p className="mt-8 flex items-start gap-2.5 text-sm leading-relaxed text-ink/50">
        <Clock className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.4} />
        {t(copy.durationNote)}
      </p>
    </div>
  );
}

/* ── Step 3 — details ───────────────────────────────────────────────────── */

function StepDetails({ form, update, errors }) {
  const t = useT();

  return (
    <div className="space-y-12">
      <section>
        <FieldLabel>{t(copy.whoExpect)}</FieldLabel>
        <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
          <TextField
            label={t(copy.firstName)}
            value={form.firstName}
            onChange={(value) => update({ firstName: value })}
            error={t(errors.firstName)}
            autoComplete="given-name"
          />
          <TextField
            label={t(copy.lastName)}
            value={form.lastName}
            onChange={(value) => update({ lastName: value })}
            error={t(errors.lastName)}
            autoComplete="family-name"
          />
          <TextField
            label={t(copy.email)}
            type="email"
            value={form.email}
            onChange={(value) => update({ email: value })}
            error={t(errors.email)}
            autoComplete="email"
          />
          <TextField
            label={t(copy.telephone)}
            type="tel"
            value={form.phone}
            onChange={(value) => update({ phone: value })}
            error={t(errors.phone)}
            autoComplete="tel"
          />
        </div>
      </section>

      <section>
        <FieldLabel hint={t(ui.optional)}>{t(copy.whereSit)}</FieldLabel>
        <div className="grid gap-3 sm:grid-cols-3">
          {SEATINGS.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => update({ seating: option.value })}
              className={cx(
                "border p-5 text-left transition-all duration-400",
                form.seating === option.value
                  ? "border-claret bg-claret/[0.06]"
                  : "border-ink/15 hover:border-ink/40"
              )}
            >
              <span className="block font-display text-lg">{t(option.label)}</span>
              <span className="mt-1.5 block text-xs leading-relaxed text-ink/50">
                {t(option.note)}
              </span>
            </button>
          ))}
        </div>
      </section>

      <section>
        <FieldLabel hint={t(ui.optional)}>{t(copy.occasionQuestion)}</FieldLabel>
        <div className="flex flex-wrap gap-2">
          {OCCASIONS.map((entry) => (
            <button
              key={entry.key}
              type="button"
              onClick={() => update({ occasion: entry.key })}
              className={cx(
                "border px-5 py-3 text-[0.66rem] uppercase tracking-[0.18em] transition-all duration-400",
                form.occasion === entry.key
                  ? "border-claret bg-claret text-bone"
                  : "border-ink/15 text-ink/70 hover:border-ink/45"
              )}
            >
              {t(entry.label)}
            </button>
          ))}
        </div>
      </section>

      <section>
        <FieldLabel hint={t(copy.anythingElseHint)}>{t(copy.anythingElse)}</FieldLabel>
        <textarea
          rows={4}
          value={form.notes}
          onChange={(event) => update({ notes: event.target.value })}
          placeholder={t(copy.notesPlaceholder)}
          className="w-full border border-ink/15 bg-transparent p-4 text-sm leading-relaxed text-ink placeholder:text-ink/30 focus:border-claret focus:outline-none"
        />
      </section>

      <label className="flex cursor-pointer items-start gap-3.5 text-sm leading-relaxed text-ink/60">
        <input
          type="checkbox"
          checked={form.marketingOptIn}
          onChange={(event) => update({ marketingOptIn: event.target.checked })}
          className="mt-1 h-4 w-4 shrink-0 accent-[#6e2639]"
        />
        {t(copy.marketingOptIn)}
      </label>

      <p className="border-t border-ink/10 pt-6 text-xs leading-relaxed text-ink/50">
        {t(copy.terms)}
      </p>
    </div>
  );
}

function TextField({ label, value, onChange, error, type = "text", autoComplete }) {
  return (
    <label className="block">
      <span className="text-[0.62rem] uppercase tracking-[0.22em] text-ink/50">{label}</span>
      <input
        type={type}
        value={value}
        autoComplete={autoComplete}
        onChange={(event) => onChange(event.target.value)}
        className={cx(
          "mt-2 w-full border-b bg-transparent py-2.5 text-[0.95rem] text-ink transition-colors focus:outline-none",
          error ? "border-claret" : "border-ink/20 focus:border-claret"
        )}
      />
      {error && <span className="mt-2 block text-xs text-claret">{error}</span>}
    </label>
  );
}

/* ── Summary & confirmation ─────────────────────────────────────────────── */

function Summary({ form, step, confirmation }) {
  const t = useT();
  const service = t(SERVICES[form.service]?.label);
  const rows = [
    { icon: Calendar, label: t(copy.summaryDate), value: formatLongDate(form.date) },
    {
      icon: Clock,
      label: t(copy.summaryTime),
      value: form.time ? `${form.time} · ${service}` : service ?? "—",
    },
    {
      icon: Users,
      label: t(copy.summaryParty),
      value:
        form.partySize >= 9
          ? t(copy.summaryNineOrMore)
          : `${form.partySize} ${t(form.partySize === 1 ? ui.guest : ui.guests)}`,
    },
  ];

  return (
    <div className="lg:sticky lg:top-32">
      <div className="grain relative bg-ink p-7 text-bone sm:p-9">
        <p className="eyebrow text-brass-2">
          {t(confirmation ? copy.summaryConfirmed : copy.summaryYourTable)}
        </p>

        <h2 className="display-md mt-5">
          {confirmation ? confirmation.reference : "Parmer"}
        </h2>

        <dl className="mt-8 space-y-5">
          {rows.map((row) => (
            <div key={row.label} className="flex items-start gap-3.5">
              <row.icon className="mt-0.5 h-4 w-4 shrink-0 text-brass-2" strokeWidth={1.4} />
              <div>
                <dt className="text-[0.58rem] uppercase tracking-[0.24em] text-bone/40">
                  {row.label}
                </dt>
                <dd className="mt-1 text-[0.95rem] text-bone/85">{row.value}</dd>
              </div>
            </div>
          ))}
        </dl>

        <Ornament tone="light" className="my-8" />

        <p className="text-xs leading-relaxed text-bone/55">
          {t(step < 3 ? copy.summaryNote : copy.summaryDone)}
        </p>

        <a
          href={`tel:${site.contact.phoneHref}`}
          className="mt-7 flex items-center gap-2.5 border-t border-bone/12 pt-6 text-sm text-bone/70 transition-colors hover:text-bone"
        >
          <Phone className="h-4 w-4 text-brass-2" strokeWidth={1.4} />
          {site.contact.phone}
        </a>
      </div>

      <div className="mt-6 space-y-2.5 text-xs leading-relaxed text-ink/50">
        <p>{site.address.line1}</p>
        <p>{t(site.address.line2)}</p>
      </div>
    </div>
  );
}

function Confirmation({ booking, form }) {
  const t = useT();

  return (
    <div className="border border-ink/12 bg-parchment/50 p-8 sm:p-12">
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7, ease: EASE }}
        className="grid h-14 w-14 place-items-center rounded-full border border-claret/40 text-claret"
      >
        <Check className="h-6 w-6" strokeWidth={1.5} />
      </motion.div>

      <h2 className="display-md mt-8">{t(copy.doneTitle)}</h2>

      <p className="mt-6 max-w-md text-pretty leading-relaxed text-ink/70">
        {t(copy.doneThanks)}, {form.firstName}. {t(copy.doneWeHaveYou)}{" "}
        <strong className="font-normal text-ink">
          {form.partySize >= 9 ? t(copy.doneNineOrMore) : form.partySize}
        </strong>{" "}
        {t(copy.doneOn)}{" "}
        <strong className="font-normal text-ink">{formatLongDate(form.date)}</strong>{" "}
        {t(copy.doneAt)} <strong className="font-normal text-ink">{form.time}</strong>.{" "}
        {t(copy.doneSentTo)} {form.email}.
      </p>

      <dl className="mt-10 grid gap-6 border-t border-ink/12 pt-8 sm:grid-cols-3">
        <div>
          <dt className="text-[0.58rem] uppercase tracking-[0.24em] text-ink/45">
            {t(copy.reference)}
          </dt>
          <dd className="mt-2 font-display text-xl">{booking.reference}</dd>
        </div>
        <div>
          <dt className="text-[0.58rem] uppercase tracking-[0.24em] text-ink/45">{t(copy.seating)}</dt>
          <dd className="mt-2 font-display text-xl">
            {t(SEATINGS.find((option) => option.value === form.seating)?.label)}
          </dd>
        </div>
        <div>
          <dt className="text-[0.58rem] uppercase tracking-[0.24em] text-ink/45">{t(copy.occasion)}</dt>
          <dd className="mt-2 font-display text-xl">
            {t(OCCASIONS.find((entry) => entry.key === form.occasion)?.label)}
          </dd>
        </div>
      </dl>

      <div className="mt-10 flex flex-wrap gap-4">
        <Button to="/reservations/manage" variant="primary">
          {t(copy.manageThis)}
        </Button>
        <Button to="/menu" variant="outlineDark">
          {t(copy.readMenu)}
        </Button>
        <Button
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            site.address.mapsQuery
          )}`}
          target="_blank"
          rel="noreferrer"
          variant="outlineDark"
        >
          {t(ui.directions)}
        </Button>
      </div>

      <p className="mt-7 text-sm text-ink/55">
        {t(copy.keepReference)}
      </p>
    </div>
  );
}

/* ── FAQs ───────────────────────────────────────────────────────────────── */

function FaqSection() {
  const t = useT();

  return (
    <section className="bg-parchment py-20 sm:py-24 lg:py-28">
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
          </div>

          <div className="lg:col-span-8">
            <Accordion items={faqs} />
          </div>
        </div>
      </div>
    </section>
  );
}

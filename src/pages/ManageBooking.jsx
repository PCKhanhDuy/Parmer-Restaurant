import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  Calendar,
  Check,
  Clock,
  Loader2,
  Phone,
  Search,
  Users,
} from "lucide-react";
import PageHeader from "../components/PageHeader";
import { Button, Eyebrow, Ornament } from "../components/UI";
import { SERVICES, cancelReservation, lookupReservation } from "../lib/api";
import { img, site } from "../data/site";
import { cx, emailPattern, formatLongDate } from "../lib/utils";
import { usePageMeta } from "../lib/usePageMeta";
import { meta, ui } from "../data/copy";
import { booking as bookingCopy, manage as copy } from "../data/copyPages";
import { useI18n, useT } from "../lib/i18n";
import { breadcrumbSchema } from "../lib/seo";
import { EASE } from "../lib/motion";

const SEATING_LABEL = {
  "dining-room": bookingCopy.seatingDiningRoom,
  counter: bookingCopy.seatingCounter,
  cellar: bookingCopy.seatingCellar,
};

const STATUS = {
  pending: { label: copy.statusPending, tone: "text-brass" },
  confirmed: { label: copy.statusConfirmed, tone: "text-sage" },
  seated: { label: copy.statusSeated, tone: "text-sage" },
  cancelled: { label: copy.statusCancelled, tone: "text-claret" },
  "no-show": { label: copy.statusNoShow, tone: "text-claret" },
};

export default function ManageBooking() {
  const { t, locale } = useI18n();
  usePageMeta(t(meta.manage.title), t(meta.manage.description), {
    image: img.diningRoom,
    path: "/reservations/manage",
    jsonLd: breadcrumbSchema(
      [
        { name: { en: "Home", vi: "Trang chủ" }, path: "/" },
        { name: ui.reservations, path: "/reservations" },
        { name: ui.manageBooking, path: "/reservations/manage" },
      ],
      locale
    ),
  });

  const [form, setForm] = useState({ reference: "", email: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | searching | found | missing | error
  const [booking, setBooking] = useState(null);

  async function onSubmit(event) {
    event.preventDefault();
    const next = {};
    if (!form.reference.trim()) next.reference = ui.required;
    if (!emailPattern.test(form.email)) next.email = copy.emailError;
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("searching");
    try {
      const found = await lookupReservation(form.reference, form.email);
      setBooking(found);
      setStatus(found ? "found" : "missing");
    } catch {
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
          { label: t(copy.metaFreeChanges), value: t(copy.metaUntil) },
          { label: t(copy.refLabel), value: "PR-XXXXXX" },
          { label: t(copy.metaByPhone), value: site.contact.phone },
          { label: t(copy.metaClosed), value: t(copy.metaClosedValue) },
        ]}
      />

      <section className="bg-bone py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <form onSubmit={onSubmit} noValidate>
                <div className="text-claret">
                  <Eyebrow>{t(copy.findIt)}</Eyebrow>
                </div>
                <h2 className="display-md mt-6">{t(copy.findTitle)}</h2>

                <div className="mt-10 space-y-7">
                  <Field label={t(copy.refLabel)} error={t(errors.reference)}>
                    <input
                      type="text"
                      value={form.reference}
                      placeholder="PR-XXXXXX"
                      autoComplete="off"
                      spellCheck="false"
                      onChange={(event) =>
                        setForm((prev) => ({
                          ...prev,
                          // References are stored upper-case; do not make the
                          // guest match the casing by hand.
                          reference: event.target.value.toUpperCase(),
                        }))
                      }
                      className={input(errors.reference)}
                    />
                  </Field>

                  <Field label={t(copy.emailLabel)} error={t(errors.email)}>
                    <input
                      type="email"
                      value={form.email}
                      autoComplete="email"
                      onChange={(event) =>
                        setForm((prev) => ({ ...prev, email: event.target.value }))
                      }
                      className={input(errors.email)}
                    />
                  </Field>
                </div>

                <div className="mt-9">
                  <Button type="submit" variant="primary" disabled={status === "searching"}>
                    {status === "searching" ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={1.6} />
                        {t(copy.looking)}
                      </>
                    ) : (
                      <>
                        {t(copy.submit)}
                        <Search className="h-3.5 w-3.5" strokeWidth={1.6} />
                      </>
                    )}
                  </Button>
                </div>

                <Ornament className="my-10" />

                <p className="text-sm leading-relaxed text-ink/60">
                  {t(copy.lostNote)}
                </p>
                <a
                  href={`tel:${site.contact.phoneHref}`}
                  className="link-rule mt-5 inline-flex items-center gap-2.5 text-sm text-ink/75"
                >
                  <Phone className="h-4 w-4 text-claret" strokeWidth={1.4} />
                  {site.contact.phone}
                </a>
              </form>
            </div>

            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                {status === "found" && booking && (
                  <Panel key="found">
                    <BookingCard booking={booking} email={form.email} />
                  </Panel>
                )}

                {status === "missing" && (
                  <Panel key="missing">
                    <Notice
                      icon={AlertTriangle}
                      title={t(copy.missingTitle)}
                      body={t(copy.missingBody)}
                    />
                  </Panel>
                )}

                {status === "error" && (
                  <Panel key="error">
                    <Notice
                      icon={AlertTriangle}
                      title={t(copy.errorTitle)}
                      body={t(copy.errorBody)}
                    />
                  </Panel>
                )}

                {(status === "idle" || status === "searching") && (
                  <Panel key="idle">
                    <div className="flex h-full min-h-[320px] flex-col justify-center border border-dashed border-ink/15 p-10 text-center">
                      <p className="font-display text-2xl text-ink/40">
                        {t(copy.idleTitle)}
                      </p>
                      <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-ink/45">
                        {t(copy.idleBody)}
                      </p>
                    </div>
                  </Panel>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Panel({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.4, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

function BookingCard({ booking, email }) {
  const t = useT();
  const [state, setState] = useState(
    booking.status === "cancelled" ? "cancelled" : "active"
  );
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState(null);

  const statusMeta =
    STATUS[state === "cancelled" ? "cancelled" : booking.status] ?? STATUS.pending;
  const time = String(booking.time ?? "").slice(0, 5);
  const past = new Date(`${booking.date}T23:59:59`) < new Date();

  async function onCancel() {
    setState("cancelling");
    setError(null);
    try {
      const ok = await cancelReservation(booking.reference, email);
      if (ok) {
        setState("cancelled");
      } else {
        setState("active");
        setError(copy.cancelBlocked);
      }
    } catch {
      setState("active");
      setError(copy.cancelFailed);
    }
  }

  return (
    <div className="grain relative bg-ink p-8 text-bone sm:p-12">
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div>
          <p className="eyebrow text-brass-2">{t(bookingCopy.reference)}</p>
          <p className="display-md mt-4">{booking.reference}</p>
        </div>
        <span
          className={cx(
            "border border-current px-3.5 py-1.5 text-[0.6rem] uppercase tracking-[0.2em]",
            state === "cancelled"
              ? "text-claret-2"
              : statusMeta.tone.replace("text-sage", "text-brass-2")
          )}
        >
          {t(state === "cancelled" ? copy.statusCancelled : statusMeta.label)}
        </span>
      </div>

      <dl className="mt-10 grid gap-7 sm:grid-cols-2">
        <Row icon={Calendar} label={t(bookingCopy.summaryDate)} value={formatLongDate(booking.date)} />
        <Row
          icon={Clock}
          label={t(bookingCopy.summaryTime)}
          value={`${time} · ${t(SERVICES[booking.service]?.label) ?? booking.service}`}
        />
        <Row
          icon={Users}
          label={t(bookingCopy.summaryParty)}
          value={`${booking.party_size} ${t(booking.party_size === 1 ? ui.guest : ui.guests)}`}
        />
        <Row
          icon={Check}
          label={t(bookingCopy.seating)}
          value={t(SEATING_LABEL[booking.seating]) ?? booking.seating}
        />
      </dl>

      {booking.occasion && booking.occasion !== "No occasion" && (
        <p className="mt-8 border-l-2 border-brass/50 pl-4 text-sm text-bone/65">
          {t(copy.occasionNoted)} {booking.occasion.toLowerCase()}. {t(copy.occasionNotedTail)}
        </p>
      )}

      <Ornament tone="light" className="my-9" />

      {state === "cancelled" ? (
        <div>
          <p className="text-sm leading-relaxed text-bone/65">
            {t(copy.cancelledBody)}
          </p>
          <div className="mt-7 flex flex-wrap gap-4">
            <Button to="/reservations" variant="bone">
              {t(ui.bookAnother)}
            </Button>
          </div>
        </div>
      ) : past ? (
        <div>
          <p className="text-sm leading-relaxed text-bone/65">
            {t(copy.pastBody)}
          </p>
          <div className="mt-7">
            <Button to="/reservations" variant="bone">
              {t(copy.bookAgain)}
            </Button>
          </div>
        </div>
      ) : (
        <div>
          <p className="text-sm leading-relaxed text-bone/65">
            {t(copy.changesNote)}
          </p>

          {!confirming ? (
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Button
                variant="outlineLight"
                onClick={() => setConfirming(true)}
                className="px-6"
              >
                {t(copy.cancelButton)}
              </Button>
              <Link
                to="/reservations"
                className="link-rule text-[0.7rem] uppercase tracking-[0.2em] text-bone/60"
              >
                {t(copy.bookAdditional)}
              </Link>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-7 border border-claret-2/50 bg-claret/10 p-6"
            >
              <p className="text-sm text-bone/85">
                {t(copy.confirmCancel)}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button
                  variant="primary"
                  onClick={onCancel}
                  disabled={state === "cancelling"}
                  className="px-6"
                >
                  {state === "cancelling" ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={1.6} />
                      {t(copy.cancelling)}
                    </>
                  ) : (
                    t(copy.yesCancel)
                  )}
                </Button>
                <Button
                  variant="outlineLight"
                  onClick={() => setConfirming(false)}
                  className="px-6"
                >
                  {t(copy.keepTable)}
                </Button>
              </div>
            </motion.div>
          )}

          {error && <p className="mt-5 text-sm text-claret-2">{t(error)}</p>}
        </div>
      )}
    </div>
  );
}

function Row({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3.5">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-brass-2" strokeWidth={1.4} />
      <div>
        <dt className="text-[0.58rem] uppercase tracking-[0.24em] text-bone/40">{label}</dt>
        <dd className="mt-1.5 text-[0.95rem] text-bone/85">{value}</dd>
      </div>
    </div>
  );
}

function Notice({ icon: Icon, title, body }) {
  return (
    <div className="border border-ink/12 bg-parchment/50 p-8 sm:p-12">
      <div className="grid h-12 w-12 place-items-center rounded-full border border-claret/40 text-claret">
        <Icon className="h-5 w-5" strokeWidth={1.5} />
      </div>
      <h2 className="display-md mt-7">{title}</h2>
      <p className="mt-5 max-w-md text-pretty leading-relaxed text-ink/65">{body}</p>
    </div>
  );
}

function input(error) {
  return cx(
    "mt-2 w-full border-b bg-transparent py-2.5 text-[0.95rem] tracking-[0.04em] text-ink transition-colors placeholder:text-ink/25 focus:outline-none",
    error ? "border-claret" : "border-ink/20 focus:border-claret"
  );
}

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="text-[0.62rem] uppercase tracking-[0.22em] text-ink/50">{label}</span>
      {children}
      {error && <span className="mt-2 block text-xs text-claret">{error}</span>}
    </label>
  );
}

import { useState } from "react";
import { Check, Loader2, Mail, Package } from "lucide-react";
import PageHeader from "../components/PageHeader";
import Accordion from "../components/Accordion";
import { Figure } from "../components/Figure";
import { Button, Eyebrow, Ornament, SectionHeading } from "../components/UI";
import { Reveal, RevealGroup, RevealItem } from "../components/Reveal";
import { giftCardFaqs, giftCardSteps, giftCardValues } from "../data/content";
import { img, site } from "../data/site";
import { sendEnquiry } from "../lib/api";
import { faqSchema } from "../lib/seo";
import { cx, emailPattern, formatPrice, phonePattern } from "../lib/utils";
import { usePageMeta } from "../lib/usePageMeta";
import { meta, ui } from "../data/copy";
import { giftCards as copy } from "../data/copyPages";
import { useI18n, useT } from "../lib/i18n";

const DELIVERY = [
  { key: "post", label: copy.deliveryPost, icon: Package, note: copy.deliveryPostNote },
  {
    key: "collect",
    label: copy.deliveryCollect,
    icon: Package,
    note: copy.deliveryCollectNote,
  },
  { key: "email", label: copy.deliveryEmail, icon: Mail, note: copy.deliveryEmailNote },
];

export default function GiftCards() {
  const { t, locale } = useI18n();
  usePageMeta(t(meta.giftCards.title), t(meta.giftCards.description), {
    image: img.dishDessert,
    path: "/gift-cards",
    jsonLd: faqSchema(giftCardFaqs, locale),
  });

  return (
    <>
      <PageHeader
        eyebrow={t(copy.eyebrow)}
        title={t(copy.title)}
        lead={t(copy.lead)}
        image={img.dishDessert}
        meta={[
          { label: t(copy.metaValid), value: t(copy.metaValidValue) },
          { label: t(copy.metaCovers), value: t(copy.metaCoversValue) },
          { label: t(copy.metaDelivery), value: t(copy.metaDeliveryValue) },
          { label: t(copy.metaPartSpend), value: t(copy.metaPartSpendValue) },
        ]}
      />

      <Values />
      <HowItWorks />
      <Order />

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
              <Accordion items={giftCardFaqs} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* ── Denominations ──────────────────────────────────────────────────────── */

function Values() {
  const t = useT();

  return (
    <section className="bg-bone py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <Figure
                src={img.tableSetting}
                alt={t(copy.title)}
                ratio="4/5"
                className="border border-ink/10"
              />
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow={t(copy.valuesEyebrow)}
              title={t(copy.valuesTitle)}
              lead={t(copy.valuesLead)}
            />

            <RevealGroup gap={0.08} className="mt-10">
              {giftCardValues.map((entry) => (
                <RevealItem
                  key={entry.value}
                  className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-ink/12 py-5 first:border-t"
                >
                  <span className="font-display text-3xl tabular-nums">
                    {formatPrice(entry.value)}
                    <span className="ml-1.5 align-super text-xs text-ink/40">K</span>
                  </span>
                  <span className="leader hidden text-ink sm:block" />
                  <span className="text-sm text-ink/60">{t(entry.note)}</span>
                </RevealItem>
              ))}
            </RevealGroup>

            <p className="mt-7 text-[0.7rem] uppercase leading-relaxed tracking-[0.16em] text-ink/40">
              {t(copy.valuesNote)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── How it works ───────────────────────────────────────────────────────── */

function HowItWorks() {
  const t = useT();

  return (
    <section className="grain bg-ink py-20 text-bone sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          tone="light"
          eyebrow={t(copy.stepsEyebrow)}
          title={t(copy.stepsTitle)}
        />

        <RevealGroup gap={0.1} className="mt-14 grid gap-10 md:grid-cols-3 lg:mt-20">
          {giftCardSteps.map((step, index) => (
            <RevealItem key={step.id}>
              <span className="font-display text-sm tracking-[0.2em] text-brass-2">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-display text-2xl">{t(step.title)}</h3>
              <p className="mt-3.5 text-pretty text-sm leading-relaxed text-bone/60">
                {t(step.body)}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>

        <Ornament tone="light" className="mt-16" />
      </div>
    </section>
  );
}

/* ── Order form ─────────────────────────────────────────────────────────── */

function Order() {
  const t = useT();
  const [values, setValues] = useState({
    amount: String(giftCardValues[1].value),
    custom: "",
    delivery: "post",
    buyerName: "",
    buyerEmail: "",
    buyerPhone: "",
    recipient: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  const update = (patch) => setValues((prev) => ({ ...prev, ...patch }));
  const amount = values.amount === "custom" ? values.custom : values.amount;

  async function onSubmit(event) {
    event.preventDefault();
    const next = {};
    if (!values.buyerName.trim()) next.buyerName = ui.required;
    if (!emailPattern.test(values.buyerEmail)) next.buyerEmail = ui.invalidEmail;
    if (!phonePattern.test(values.buyerPhone)) next.buyerPhone = ui.invalidPhone;
    if (!values.recipient.trim()) next.recipient = copy.recipientError;
    if (values.amount === "custom" && !/^\d{3,6}$/.test(values.custom.trim())) {
      next.custom = copy.amountError;
    }
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("sending");
    try {
      // No card is charged online — the restaurant rings back to take payment,
      // so this is an order request rather than a checkout.
      await sendEnquiry({
        name: values.buyerName,
        email: values.buyerEmail,
        subject: "Gift card",
        message: [
          `Amount: ${amount} thousand VND`,
          `Delivery: ${DELIVERY.find((d) => d.key === values.delivery)?.label.en}`,
          `Recipient: ${values.recipient}`,
          `Telephone: ${values.buyerPhone}`,
          "",
          values.message.trim() || "(no message for the card)",
        ].join("\n"),
      });
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <section className="bg-bone py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-xl border border-ink/12 bg-parchment/50 p-8 sm:p-12">
            <div className="grid h-14 w-14 place-items-center rounded-full border border-claret/40 text-claret">
              <Check className="h-6 w-6" strokeWidth={1.5} />
            </div>
            <h2 className="display-md mt-8">{t(copy.doneTitle)}</h2>
            <p className="mt-6 leading-relaxed text-ink/65">
              {t(copy.doneBodyA)}, {values.buyerName.split(" ")[0]}.{" "}
              {t(copy.doneBodyB)} {values.buyerPhone} {t(copy.doneBodyC)}
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Button to="/menu" variant="primary">
                {t(copy.seeWhatTheyEat)}
              </Button>
              <Button to="/" variant="outlineDark">
                {t(copy.backHome)}
              </Button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="order" className="scroll-mt-32 bg-bone py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="text-claret">
              <Eyebrow>{t(copy.orderEyebrow)}</Eyebrow>
            </div>
            <h2 className="display-lg mt-6 text-balance">{t(copy.orderTitle)}</h2>
            <p className="mt-7 max-w-sm text-pretty leading-relaxed text-ink/70">
              {t(copy.orderLead)}
            </p>
            <Ornament className="my-9" />
            <p className="text-sm text-ink/60">
              {t(copy.orderEmailNote)}{" "}
              <a className="link-rule text-ink/80" href={`mailto:${site.contact.reservations}`}>
                {site.contact.reservations}
              </a>
            </p>
          </div>

          <form onSubmit={onSubmit} noValidate className="lg:col-span-8">
            <p className="text-[0.62rem] uppercase tracking-[0.22em] text-ink/50">
              {t(copy.amount)}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {giftCardValues.map((entry) => (
                <button
                  key={entry.value}
                  type="button"
                  onClick={() => update({ amount: String(entry.value) })}
                  className={cx(
                    "border px-5 py-3.5 font-display text-lg tabular-nums transition-colors duration-500",
                    values.amount === String(entry.value)
                      ? "border-claret bg-claret text-bone"
                      : "border-ink/15 text-ink/70 hover:border-ink/45"
                  )}
                >
                  {formatPrice(entry.value)}
                </button>
              ))}
              <button
                type="button"
                onClick={() => update({ amount: "custom" })}
                className={cx(
                  "border px-5 py-3.5 text-[0.66rem] uppercase tracking-[0.18em] transition-colors duration-500",
                  values.amount === "custom"
                    ? "border-claret bg-claret text-bone"
                    : "border-ink/15 text-ink/70 hover:border-ink/45"
                )}
              >
                {t(copy.anotherAmount)}
              </button>
            </div>

            {values.amount === "custom" && (
              <div className="mt-5 max-w-xs">
                <Field label={t(copy.amountLabel)} error={t(errors.custom)}>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={values.custom}
                    placeholder="4000"
                    onChange={(event) => update({ custom: event.target.value })}
                    className={input(errors.custom)}
                  />
                </Field>
              </div>
            )}

            <p className="mt-9 text-[0.62rem] uppercase tracking-[0.22em] text-ink/50">
              {t(copy.howArrive)}
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {DELIVERY.map((option) => (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => update({ delivery: option.key })}
                  className={cx(
                    "border p-5 text-left transition-colors duration-500",
                    values.delivery === option.key
                      ? "border-claret bg-claret/[0.06]"
                      : "border-ink/15 hover:border-ink/40"
                  )}
                >
                  <option.icon className="h-4 w-4 text-claret" strokeWidth={1.4} />
                  <span className="mt-3 block font-display text-lg">{t(option.label)}</span>
                  <span className="mt-1 block text-xs text-ink/50">{t(option.note)}</span>
                </button>
              ))}
            </div>

            <div className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
              <Field label={t(copy.yourName)} error={t(errors.buyerName)}>
                <input
                  type="text"
                  value={values.buyerName}
                  autoComplete="name"
                  onChange={(event) => update({ buyerName: event.target.value })}
                  className={input(errors.buyerName)}
                />
              </Field>
              <Field label={t(copy.yourEmail)} error={t(errors.buyerEmail)}>
                <input
                  type="email"
                  value={values.buyerEmail}
                  autoComplete="email"
                  onChange={(event) => update({ buyerEmail: event.target.value })}
                  className={input(errors.buyerEmail)}
                />
              </Field>
              <Field label={t(copy.yourPhone)} error={t(errors.buyerPhone)}>
                <input
                  type="tel"
                  value={values.buyerPhone}
                  autoComplete="tel"
                  onChange={(event) => update({ buyerPhone: event.target.value })}
                  className={input(errors.buyerPhone)}
                />
              </Field>
              <Field label={t(copy.recipient)} error={t(errors.recipient)}>
                <input
                  type="text"
                  value={values.recipient}
                  placeholder={t(copy.recipientPlaceholder)}
                  onChange={(event) => update({ recipient: event.target.value })}
                  className={input(errors.recipient)}
                />
              </Field>
            </div>

            <div className="mt-9">
              <p className="text-[0.62rem] uppercase tracking-[0.22em] text-ink/50">
                {t(copy.messageLabel)}
              </p>
              <textarea
                rows={3}
                value={values.message}
                onChange={(event) => update({ message: event.target.value })}
                placeholder={t(copy.messagePlaceholder)}
                className="mt-3 w-full border border-ink/15 bg-transparent p-4 text-sm leading-relaxed text-ink placeholder:text-ink/30 focus:border-claret focus:outline-none"
              />
              <p className="mt-2 text-xs text-ink/45">
                {t(copy.messageNote)}
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <Button type="submit" variant="primary" disabled={status === "sending"}>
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
                <p className="text-sm text-claret">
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

function input(error) {
  return cx(
    "mt-2 w-full border-b bg-transparent py-2.5 text-[0.95rem] text-ink transition-colors placeholder:text-ink/25 focus:outline-none",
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

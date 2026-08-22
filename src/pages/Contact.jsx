import { useState } from "react";
import { Check, Loader2, Mail, MapPin, Phone } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { Button, Eyebrow, Ornament } from "../components/UI";
import { Reveal } from "../components/Reveal";
import { sendEnquiry } from "../lib/api";
import { img, site } from "../data/site";
import { cx, emailPattern } from "../lib/utils";
import { usePageMeta } from "../lib/usePageMeta";
import { breadcrumbSchema } from "../lib/seo";

const SUBJECTS = [
  "General enquiry",
  "Private dining",
  "Large party",
  "Press",
  "Careers",
];

export default function Contact() {
  usePageMeta(
    "Contact & Find Us — Parmer Restaurants",
    "17 Nguyễn Huệ, District 1, Ho Chi Minh City. Telephone, email, opening hours and private dining enquiries.",
    {
      image: img.privateRoom,
      path: "/contact",
      jsonLd: breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Contact", path: "/contact" },
      ]),
    }
  );

  return (
    <>
      <PageHeader
        eyebrow="Find us"
        title="Nguyễn Huệ, District 1"
        lead="The door is the unmarked black one between the flower seller and the bank. Push it — that is the right one."
        image={img.privateRoom}
        meta={[
          { label: "Telephone", value: site.contact.phone },
          { label: "Closed", value: "Mondays" },
          { label: "Parking", value: "Valet" },
          { label: "Nearest", value: "Bến Thành" },
        ]}
      />

      <section className="bg-bone py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="text-claret">
                <Reveal as="div">
                  <Eyebrow>Speak to us</Eyebrow>
                </Reveal>
              </div>

              <Reveal as="h2" delay={0.05} className="display-md mt-6">
                However you prefer
              </Reveal>

              <div className="mt-10 space-y-8">
                <ContactRow icon={Phone} label="Telephone" hint="Answered during service">
                  <a className="link-rule" href={`tel:${site.contact.phoneHref}`}>
                    {site.contact.phone}
                  </a>
                </ContactRow>

                <ContactRow icon={Mail} label="Reservations" hint="Replies within the day">
                  <a className="link-rule" href={`mailto:${site.contact.reservations}`}>
                    {site.contact.reservations}
                  </a>
                </ContactRow>

                <ContactRow icon={Mail} label="Press & partnerships">
                  <a className="link-rule" href={`mailto:${site.contact.press}`}>
                    {site.contact.press}
                  </a>
                </ContactRow>

                <ContactRow icon={MapPin} label="Address">
                  {site.address.line1}
                  <br />
                  {site.address.line2}
                  <br />
                  <span className="text-ink/50">{site.address.country}</span>
                </ContactRow>
              </div>

              <Ornament className="my-10" />

              <div>
                <p className="eyebrow text-ink/50">Opening hours</p>
                <dl className="mt-6 divide-y divide-ink/10">
                  {site.hours.map((entry) => (
                    <div
                      key={entry.days}
                      className="flex flex-col gap-1 py-4 first:pt-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                    >
                      <dt className="text-sm text-ink/75">{entry.days}</dt>
                      <dd className="text-sm tabular-nums text-ink/50">{entry.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>

      <MapBand />
    </>
  );
}

function ContactRow({ icon: Icon, label, hint, children }) {
  return (
    <div className="flex gap-4">
      <Icon className="mt-1 h-4 w-4 shrink-0 text-claret" strokeWidth={1.4} />
      <div>
        <p className="text-[0.6rem] uppercase tracking-[0.24em] text-ink/45">{label}</p>
        <div className="mt-2 text-[0.95rem] leading-relaxed text-ink/75">{children}</div>
        {hint && <p className="mt-1.5 text-xs text-ink/45">{hint}</p>}
      </div>
    </div>
  );
}

function EnquiryForm() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    subject: SUBJECTS[0],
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
    if (values.message.trim().length < 10) next.message = "Tell us a little more";
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("sending");
    try {
      await sendEnquiry(values);
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="flex h-full flex-col justify-center border border-ink/12 bg-parchment/50 p-10 sm:p-14">
        <div className="grid h-14 w-14 place-items-center rounded-full border border-claret/40 text-claret">
          <Check className="h-6 w-6" strokeWidth={1.5} />
        </div>
        <h2 className="display-md mt-8">Message received.</h2>
        <p className="mt-5 max-w-md leading-relaxed text-ink/60">
          Thank you, {values.name.split(" ")[0]}. Somebody from the restaurant will write
          back to {values.email} — usually the same day, always within two.
        </p>
        <div className="mt-9">
          <Button to="/reservations" variant="primary">
            Book a table meanwhile
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="border border-ink/12 bg-parchment/40 p-7 sm:p-10 lg:p-12"
    >
      <p className="eyebrow text-claret">Write to us</p>
      <h2 className="display-md mt-5">Private dining, press, or anything else</h2>
      <p className="mt-5 max-w-md text-sm leading-relaxed text-ink/65">
        For a table on a specific evening the booking form is faster. For everything
        else, this reaches the restaurant directly.
      </p>

      <div className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
        <Field label="Name" error={errors.name}>
          <input
            type="text"
            value={values.name}
            autoComplete="name"
            onChange={(event) => update({ name: event.target.value })}
            className={inputClass(errors.name)}
          />
        </Field>

        <Field label="Email" error={errors.email}>
          <input
            type="email"
            value={values.email}
            autoComplete="email"
            onChange={(event) => update({ email: event.target.value })}
            className={inputClass(errors.email)}
          />
        </Field>
      </div>

      <div className="mt-9">
        <p className="text-[0.62rem] uppercase tracking-[0.22em] text-ink/50">Subject</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {SUBJECTS.map((subject) => (
            <button
              key={subject}
              type="button"
              onClick={() => update({ subject })}
              className={cx(
                "border px-4 py-2.5 text-[0.64rem] uppercase tracking-[0.16em] transition-all duration-400",
                values.subject === subject
                  ? "border-claret bg-claret text-bone"
                  : "border-ink/15 text-ink/60 hover:border-ink/40"
              )}
            >
              {subject}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-9">
        <Field label="Message" error={errors.message}>
          <textarea
            rows={5}
            value={values.message}
            onChange={(event) => update({ message: event.target.value })}
            className={cx(
              "mt-2 w-full border bg-transparent p-4 text-sm leading-relaxed text-ink focus:outline-none",
              errors.message ? "border-claret" : "border-ink/15 focus:border-claret"
            )}
          />
        </Field>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-5">
        <Button type="submit" variant="primary" disabled={status === "sending"}>
          {status === "sending" ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={1.6} />
              Sending
            </>
          ) : (
            "Send message"
          )}
        </Button>
        {status === "error" && (
          <p className="text-sm text-claret">
            That did not go through. Please try again, or telephone us.
          </p>
        )}
      </div>
    </form>
  );
}

function inputClass(error) {
  return cx(
    "mt-2 w-full border-b bg-transparent py-2.5 text-[0.95rem] text-ink transition-colors focus:outline-none",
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

function MapBand() {
  const query = encodeURIComponent(site.address.mapsQuery);

  return (
    <section className="relative bg-ink">
      <div className="relative h-[420px] w-full sm:h-[520px]">
        <iframe
          title="Map to Parmer Restaurants"
          src={`https://www.google.com/maps?q=${query}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full grayscale-[0.85] contrast-[1.1]"
          style={{ border: 0 }}
        />
        <div className="pointer-events-none absolute inset-0 bg-ink/20 mix-blend-multiply" />
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0">
        <div className="mx-auto max-w-[1440px] px-5 pb-8 sm:px-8 lg:px-12">
          <div className="pointer-events-auto inline-flex flex-col gap-4 border border-bone/15 bg-ink/90 p-6 text-bone backdrop-blur-sm sm:flex-row sm:items-center sm:gap-8 sm:p-7">
            <div>
              <p className="eyebrow text-brass-2">Getting here</p>
              <p className="mt-3 text-sm leading-relaxed text-bone/70">
                {site.address.line1}, {site.address.line2}
              </p>
            </div>
            <Button
              href={`https://www.google.com/maps/search/?api=1&query=${query}`}
              target="_blank"
              rel="noreferrer"
              variant="bone"
              className="shrink-0"
            >
              Directions
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

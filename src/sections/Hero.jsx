import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Figure } from "../components/Figure";
import { Button, Eyebrow } from "../components/UI";
import { img, site } from "../data/site";
import { hero as copy, ui } from "../data/copy";
import { useT } from "../lib/i18n";
import { servicesForDate, SERVICES } from "../lib/api";
import { addDays, toISODate } from "../lib/utils";
import { EASE } from "../lib/motion";

export default function Hero() {
  const t = useT();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    // min-h rather than a fixed height: on a short phone the content grows the
    // section instead of colliding with the header.
    <section
      ref={ref}
      className="grain relative flex min-h-[100svh] flex-col overflow-hidden bg-ink text-bone"
    >
      <motion.div style={{ y: imageY }} className="absolute inset-0 -top-[8%] h-[116%]">
        <Figure
          src={img.heroRoom}
          alt="The dining room at Parmer, lit low"
          ratio="16/9"
          eager
          className="h-full w-full"
          imgClassName="animate-kenburns opacity-55"
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/35 to-ink" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/15 to-transparent" />

      {/* Vertical rule + year, desktop only */}
      <div className="pointer-events-none absolute right-8 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-6 xl:flex">
        <span className="h-20 w-px bg-bone/20" />
        <span className="writing-vertical text-[0.58rem] uppercase tracking-[0.4em] text-bone/55">
          {t(copy.established)}
        </span>
        <span className="h-20 w-px bg-bone/20" />
      </div>

      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative flex flex-1 items-end"
      >
        <div className="mx-auto w-full max-w-[1440px] px-5 pb-12 pt-32 sm:px-8 sm:pb-16 sm:pt-36 lg:px-12 lg:pb-20">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.35 }}
              className="text-brass-2"
            >
              <Eyebrow>{t(copy.eyebrow)}</Eyebrow>
            </motion.div>

            <h1 className="display-xl mt-7 text-balance sm:mt-9">
              <MaskLine delay={0.45}>{t(copy.lineOne)}</MaskLine>
              <MaskLine delay={0.56}>
                {t(copy.lineTwoBefore)}
                <em className="font-light italic text-brass-2">{t(copy.lineTwoAccent)}</em>
                {t(copy.lineTwoAfter)}
              </MaskLine>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: 0.82 }}
              className="mt-7 max-w-md text-pretty text-[0.95rem] leading-relaxed text-bone/70 sm:mt-9 sm:text-base"
            >
              {t(site.intro)}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: 0.95 }}
              className="mt-9 flex flex-col gap-3 sm:mt-11 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
            >
              <Button to="/reservations" variant="bone">
                {t(ui.reserveTable)}
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-500 group-hover/btn:translate-x-1"
                  strokeWidth={1.5}
                />
              </Button>
              <Button to="/menu" variant="outlineLight">
                {t(ui.seeMenu)}
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <QuickReserve />
    </section>
  );
}

function MaskLine({ children, delay }) {
  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <motion.span
        initial={{ y: "108%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1.1, ease: EASE, delay }}
        className="block"
      >
        {children}
      </motion.span>
    </span>
  );
}

/**
 * The booking bar welded to the bottom of the hero. It does no availability
 * work itself — it hands its values to /reservations, which owns the flow.
 * Below `sm` it collapses to date + guests; the service picker lives on the
 * booking page anyway and was eating half a phone screen.
 */
function QuickReserve() {
  const t = useT();
  const navigate = useNavigate();
  const tomorrow = toISODate(addDays(new Date(), 1));
  const [date, setDate] = useState(tomorrow);
  const [partySize, setPartySize] = useState("2");

  const available = servicesForDate(date);
  const [service, setService] = useState("dinner");
  const activeService = available.includes(service) ? service : available[0];

  function onSubmit(event) {
    event.preventDefault();
    navigate("/reservations", {
      state: { date, partySize: Number(partySize), service: activeService ?? "dinner" },
    });
  }

  return (
    <motion.form
      onSubmit={onSubmit}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: EASE, delay: 1.15 }}
      className="relative z-10 shrink-0 border-t border-bone/15 bg-ink/60 backdrop-blur-md"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 items-stretch px-5 sm:px-8 lg:grid-cols-[1fr_0.8fr_0.9fr_auto] lg:px-12">
        <Field label={t(copy.quickDate)}>
          <input
            type="date"
            value={date}
            min={toISODate(new Date())}
            max={toISODate(addDays(new Date(), 60))}
            onChange={(event) => setDate(event.target.value)}
            className="w-full bg-transparent text-sm text-bone focus:outline-none [color-scheme:dark]"
          />
        </Field>

        <Field label={t(copy.quickGuests)} className="border-r-0 lg:border-r">
          <select
            value={partySize}
            onChange={(event) => setPartySize(event.target.value)}
            className="w-full bg-transparent text-sm text-bone focus:outline-none"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((count) => (
              <option key={count} value={count} className="bg-ink">
                {count} {t(count === 1 ? ui.guest : ui.guests)}
              </option>
            ))}
            <option value="9" className="bg-ink">
              {t(copy.quickEnquire)}
            </option>
          </select>
        </Field>

        <Field
          label={t(available.length === 0 ? copy.quickClosed : copy.quickService)}
          className="hidden lg:flex"
        >
          <select
            value={activeService ?? ""}
            disabled={available.length === 0}
            onChange={(event) => setService(event.target.value)}
            className="w-full bg-transparent text-sm text-bone focus:outline-none disabled:text-bone/30"
          >
            {available.length === 0 && <option className="bg-ink">—</option>}
            {available.map((key) => (
              <option key={key} value={key} className="bg-ink">
                {t(SERVICES[key].label)}
              </option>
            ))}
          </select>
        </Field>

        <div className="col-span-2 flex items-center border-t border-bone/10 py-4 lg:col-span-1 lg:border-t-0 lg:py-5 lg:pl-8">
          <Button
            type="submit"
            variant="bone"
            full
            disabled={available.length === 0}
            className="py-3.5 lg:px-10"
          >
            {t(copy.quickSubmit)}
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Button>
        </div>
      </div>
    </motion.form>
  );
}

function Field({ label, children, className = "" }) {
  return (
    <label
      className={`flex flex-col justify-center gap-2 py-4 pr-6 lg:border-r lg:border-bone/10 lg:py-5 ${className}`}
    >
      <span className="text-[0.56rem] uppercase tracking-[0.26em] text-bone/55">
        {label}
      </span>
      {children}
    </label>
  );
}

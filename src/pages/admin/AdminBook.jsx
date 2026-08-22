import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Download, Loader2, Mail, Phone, Search } from "lucide-react";
import {
  AdminButton,
  Empty,
  Field,
  Loading,
  Panel,
  Segmented,
  StatusPill,
  STATUS_LABEL,
  inputClass,
} from "../../components/admin/AdminUI";
import { admin as copy } from "../../data/copyAdmin";
import { booking as guestCopy } from "../../data/copyPages";
import {
  STATUSES,
  downloadCsv,
  listReservations,
  toCsv,
  updateReservationStatus,
} from "../../lib/admin";
import { useI18n } from "../../lib/i18n";
import { addDays, cx, formatLongDate, formatShortDate, toISODate } from "../../lib/utils";
import { EASE } from "../../lib/motion";

const OCCASION_LABEL = {
  "No occasion": guestCopy.occasionNone,
  Birthday: guestCopy.occasionBirthday,
  Anniversary: guestCopy.occasionAnniversary,
  Business: guestCopy.occasionBusiness,
  Celebration: guestCopy.occasionCelebration,
};

const SEATING_LABEL = {
  "dining-room": { en: "Dining room", vi: "Phòng ăn" },
  counter: { en: "Counter", vi: "Quầy bếp" },
  cellar: { en: "Cellar", vi: "Hầm rượu" },
};

export default function AdminBook() {
  const { t } = useI18n();
  const [params, setParams] = useSearchParams();

  const [range, setRange] = useState(() => ({
    from: toISODate(new Date()),
    to: toISODate(addDays(new Date(), 13)),
  }));
  const [status, setStatus] = useState(params.get("status") ?? "all");
  const [search, setSearch] = useState("");
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [open, setOpen] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      setRows(await listReservations({ ...range, status, search }));
    } catch {
      setError(true);
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, [range, status, search]);

  // Debounced so typing in the search box does not fire a query per keystroke.
  useEffect(() => {
    const timer = setTimeout(load, search ? 300 : 0);
    return () => clearTimeout(timer);
  }, [load, search]);

  useEffect(() => {
    const next = new URLSearchParams(params);
    if (status === "all") next.delete("status");
    else next.set("status", status);
    setParams(next, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  const counts = useMemo(() => {
    const tally = { all: rows.length };
    STATUSES.forEach((key) => {
      tally[key] = rows.filter((row) => row.status === key).length;
    });
    return tally;
  }, [rows]);

  const covers = rows
    .filter((row) => row.status !== "cancelled")
    .reduce((total, row) => total + (row.party_size ?? 0), 0);

  async function changeStatus(row, next) {
    const id = row.id ?? row.reference;
    // Optimistic: the floor is usually doing this with a guest in front of them.
    setRows((current) =>
      current.map((entry) => (entry === row ? { ...entry, status: next, saving: true } : entry))
    );
    try {
      await updateReservationStatus(id, next);
      setRows((current) =>
        current.map((entry) =>
          (entry.id ?? entry.reference) === id ? { ...entry, status: next, saving: false } : entry
        )
      );
    } catch {
      setRows((current) =>
        current.map((entry) =>
          (entry.id ?? entry.reference) === id
            ? { ...entry, status: row.status, saving: false, failed: true }
            : entry
        )
      );
    }
  }

  function exportCsv() {
    downloadCsv(
      `parmer-book-${range.from}-to-${range.to}.csv`,
      toCsv(rows, [
        { key: "reference", label: "Reference" },
        { key: "date", label: "Date" },
        { key: "time", label: "Time" },
        { key: "service", label: "Service" },
        { key: "party_size", label: "Party" },
        { key: "seating", label: "Seating" },
        { key: "status", label: "Status" },
        { key: "first_name", label: "First name" },
        { key: "last_name", label: "Last name" },
        { key: "email", label: "Email" },
        { key: "phone", label: "Phone" },
        { key: "occasion", label: "Occasion" },
        { key: "notes", label: "Notes" },
      ])
    );
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="display-md">{t(copy.bookTitle)}</h1>
          <p className="mt-2 max-w-2xl text-sm text-ink/55">{t(copy.bookLead)}</p>
        </div>
        <AdminButton onClick={exportCsv} disabled={!rows.length}>
          <Download className="h-3 w-3" strokeWidth={1.8} />
          {t(copy.exportCsv)}
        </AdminButton>
      </header>

      <Panel>
        <div className="flex flex-wrap items-end gap-4 px-5 py-4 sm:px-6">
          <Field label={t(copy.from)}>
            <input
              type="date"
              value={range.from}
              onChange={(event) =>
                setRange((current) => ({ ...current, from: event.target.value }))
              }
              className={inputClass}
            />
          </Field>
          <Field label={t(copy.to)}>
            <input
              type="date"
              value={range.to}
              onChange={(event) => setRange((current) => ({ ...current, to: event.target.value }))}
              className={inputClass}
            />
          </Field>

          <div className="flex flex-wrap gap-1.5 pb-0.5">
            <AdminButton
              onClick={() =>
                setRange({ from: toISODate(new Date()), to: toISODate(new Date()) })
              }
            >
              {t(copy.quickToday)}
            </AdminButton>
            <AdminButton
              onClick={() =>
                setRange({
                  from: toISODate(new Date()),
                  to: toISODate(addDays(new Date(), 6)),
                })
              }
            >
              {t(copy.quickWeek)}
            </AdminButton>
            <AdminButton
              onClick={() =>
                setRange({
                  from: toISODate(addDays(new Date(), -30)),
                  to: toISODate(new Date()),
                })
              }
            >
              {t(copy.quickPast)}
            </AdminButton>
          </div>

          <Field label={t(copy.search)} className="min-w-[15rem] flex-1">
            <span className="relative block">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink/35"
                strokeWidth={1.6}
              />
              <input
                type="search"
                value={search}
                placeholder={t(copy.searchPlaceholder)}
                onChange={(event) => setSearch(event.target.value)}
                className={cx(inputClass, "pl-9")}
              />
            </span>
          </Field>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 px-5 py-3.5 sm:px-6">
          <Segmented
            value={status}
            onChange={setStatus}
            options={[
              { key: "all", label: copy.all, count: counts.all },
              ...STATUSES.map((key) => ({
                key,
                label: STATUS_LABEL[key],
                count: counts[key],
              })),
            ]}
          />
          <p className="text-xs tabular-nums text-ink/50">
            {covers} {t(copy.covers)} · {rows.length} {t(copy.bookings)}
          </p>
        </div>
      </Panel>

      <Panel>
        {loading ? (
          <Loading />
        ) : error ? (
          <Empty label={t(copy.loadFailed)} />
        ) : rows.length === 0 ? (
          <Empty />
        ) : (
          <ul className="divide-y divide-ink/10">
            {rows.map((row) => {
              const id = row.id ?? row.reference;
              const isOpen = open === id;
              return (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : id)}
                    aria-expanded={isOpen}
                    className="flex w-full flex-wrap items-center gap-x-5 gap-y-2 px-5 py-3.5 text-left transition-colors hover:bg-parchment/50 sm:px-6"
                  >
                    <span className="w-[8.5rem] shrink-0 text-xs uppercase tracking-[0.12em] text-ink/45">
                      {formatShortDate(row.date)}
                    </span>
                    <span className="w-12 shrink-0 font-display text-lg tabular-nums">
                      {String(row.time).slice(0, 5)}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-sm">
                      {row.last_name}, {row.first_name}
                    </span>
                    <span className="w-10 shrink-0 text-right text-sm tabular-nums text-ink/60">
                      {row.party_size}
                    </span>
                    <span className="hidden w-24 shrink-0 text-xs text-ink/45 md:block">
                      {t(SEATING_LABEL[row.seating]) ?? row.seating}
                    </span>
                    {row.saving ? (
                      <Loader2 className="h-4 w-4 animate-spin text-ink/40" strokeWidth={1.6} />
                    ) : (
                      <StatusPill status={row.status} />
                    )}
                    <ChevronDown
                      className={cx(
                        "h-4 w-4 shrink-0 text-ink/35 transition-transform duration-300",
                        isOpen && "rotate-180"
                      )}
                      strokeWidth={1.6}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        className="overflow-hidden bg-parchment/40"
                      >
                        <Detail row={row} onStatus={(next) => changeStatus(row, next)} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        )}
      </Panel>
    </div>
  );
}

function Detail({ row, onStatus }) {
  const { t } = useI18n();

  return (
    <div className="grid gap-6 border-t border-ink/10 px-5 py-6 sm:px-6 lg:grid-cols-3">
      <dl className="space-y-4 text-sm">
        <Line label={t(copy.reference)} value={row.reference} mono />
        <Line label={t(copy.when)} value={`${formatLongDate(row.date)} · ${String(row.time).slice(0, 5)}`} />
        <Line label={t(copy.party)} value={`${row.party_size} ${t(copy.covers)}`} />
        <Line
          label={t(copy.occasion)}
          value={t(OCCASION_LABEL[row.occasion]) ?? row.occasion ?? "—"}
        />
      </dl>

      <div className="space-y-4 text-sm">
        <div>
          <p className="text-[0.58rem] uppercase tracking-[0.2em] text-ink/45">{t(copy.contact)}</p>
          <a
            href={`mailto:${row.email}`}
            className="mt-2 flex items-center gap-2 text-ink/75 hover:text-claret"
          >
            <Mail className="h-3.5 w-3.5" strokeWidth={1.5} />
            {row.email}
          </a>
          <a
            href={`tel:${String(row.phone).replace(/\s/g, "")}`}
            className="mt-1.5 flex items-center gap-2 text-ink/75 hover:text-claret"
          >
            <Phone className="h-3.5 w-3.5" strokeWidth={1.5} />
            {row.phone}
          </a>
        </div>

        <div>
          <p className="text-[0.58rem] uppercase tracking-[0.2em] text-ink/45">{t(copy.notes)}</p>
          <p
            className={cx(
              "mt-2 leading-relaxed",
              row.notes ? "border-l-2 border-claret/40 pl-3 text-ink/80" : "text-ink/35"
            )}
          >
            {row.notes || "—"}
          </p>
        </div>
      </div>

      <div>
        <p className="text-[0.58rem] uppercase tracking-[0.2em] text-ink/45">{t(copy.markAs)}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {STATUSES.map((key) => (
            <AdminButton
              key={key}
              onClick={() => onStatus(key)}
              disabled={row.status === key || row.saving}
              variant={key === "cancelled" || key === "no-show" ? "danger" : "quiet"}
            >
              {t(STATUS_LABEL[key])}
            </AdminButton>
          ))}
        </div>
        {row.failed && <p className="mt-3 text-xs text-claret">{t(copy.updateFailed)}</p>}
      </div>
    </div>
  );
}

function Line({ label, value, mono }) {
  return (
    <div>
      <dt className="text-[0.58rem] uppercase tracking-[0.2em] text-ink/45">{label}</dt>
      <dd className={cx("mt-1.5 text-ink/80", mono && "font-display text-base tracking-wide")}>
        {value}
      </dd>
    </div>
  );
}

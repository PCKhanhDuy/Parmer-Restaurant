import { useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, RefreshCw } from "lucide-react";
import {
  AdminButton,
  Empty,
  Loading,
  Panel,
  Stat,
  StatusPill,
} from "../../components/admin/AdminUI";
import { admin as copy } from "../../data/copyAdmin";
import { getServiceSummary, listEnquiries, listReservations } from "../../lib/admin";
import { useI18n } from "../../lib/i18n";
import { isClosed } from "../../lib/api";
import { addDays, formatShortDate, toISODate, useAsync } from "../../lib/utils";

const CAPACITY = 48;

export default function AdminDashboard() {
  const { t } = useI18n();

  const today = toISODate(new Date());
  const weekEnd = toISODate(addDays(new Date(), 6));

  const book = useAsync(() => listReservations({ from: today, to: weekEnd }), [today], []);
  const summary = useAsync(() => getServiceSummary(today, weekEnd), [today], []);
  const inbox = useAsync(() => listEnquiries({ handled: "open" }), [], []);

  const rows = book.data ?? [];
  const days = summary.data ?? [];

  const todayRows = useMemo(
    () =>
      rows
        .filter((row) => row.date === today && row.status !== "cancelled")
        .sort((a, b) => String(a.time).localeCompare(String(b.time))),
    [rows, today]
  );

  const coversToday = todayRows.reduce((total, row) => total + (row.party_size ?? 0), 0);
  const pending = rows.filter((row) => row.status === "pending");
  const coversWeek = days.reduce((total, day) => total + (day.covers ?? 0), 0);
  const busiest = Math.max(CAPACITY, ...days.map((day) => day.covers ?? 0));
  const openMessages = inbox.data?.length ?? 0;

  const loading = book.loading || summary.loading;

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="display-md">{t(copy.service)}</h1>
          <p className="mt-2 max-w-xl text-sm text-ink/55">{t(copy.serviceLead)}</p>
        </div>
        <AdminButton onClick={() => window.location.reload()}>
          <RefreshCw className="h-3 w-3" strokeWidth={1.8} />
          {t(copy.refresh)}
        </AdminButton>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat
          label={t(copy.coversToday)}
          value={coversToday}
          sub={`${t(copy.ofCapacity)} · ${formatShortDate(today)}`}
        />
        <Stat label={t(copy.bookingsToday)} value={todayRows.length} />
        <Stat
          label={t(copy.awaiting)}
          value={pending.length}
          tone={pending.length ? "claret" : "ink"}
          sub={t(copy.nextSeven)}
        />
        <Stat label={t(copy.coversWeek)} value={coversWeek} sub={t(copy.nextSeven)} />
      </div>

      {/* Seven-day load. A bar per day against the 48-seat room. */}
      <Panel title={t(copy.nextSeven)}>
        {summary.loading ? (
          <Loading />
        ) : (
          <ol className="grid grid-cols-2 gap-px bg-ink/10 sm:grid-cols-4 lg:grid-cols-7">
            {Array.from({ length: 7 }).map((_, index) => {
              const date = toISODate(addDays(new Date(), index));
              const day = days.find((entry) => entry.date === date);
              const covers = day?.covers ?? 0;
              const share = Math.round((covers / busiest) * 100);
              const closed = isClosed(date);
              return (
                <li key={date} className="flex flex-col justify-between gap-4 bg-bone p-4">
                  <div>
                    <p className="text-[0.6rem] uppercase tracking-[0.16em] text-ink/45">
                      {formatShortDate(date)}
                    </p>
                    {closed ? (
                      <p className="mt-2 font-display text-2xl text-ink/25">—</p>
                    ) : (
                      <p className="mt-2 font-display text-2xl tabular-nums">{covers}</p>
                    )}
                    <p className="text-[0.6rem] uppercase tracking-[0.14em] text-ink/35">
                      {t(closed ? copy.closedDay : copy.covers)}
                    </p>
                  </div>
                  <div className="h-1.5 w-full bg-ink/10">
                    {!closed && (
                      <div
                        className={covers >= CAPACITY ? "h-full bg-claret" : "h-full bg-sage"}
                        style={{ width: `${Math.min(100, share)}%` }}
                      />
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </Panel>

      <div className="grid gap-6 lg:grid-cols-5">
        <Panel
          className="lg:col-span-3"
          title={t(copy.today)}
          lead={formatShortDate(today)}
          action={
            <AdminButton as={Link} to="/admin/book">
              {t(copy.openBook)}
              <ArrowRight className="h-3 w-3" strokeWidth={1.8} />
            </AdminButton>
          }
        >
          {loading ? (
            <Loading />
          ) : todayRows.length === 0 ? (
            <Empty label={t(copy.noBookingsToday)} />
          ) : (
            <ul className="divide-y divide-ink/10">
              {todayRows.map((row) => (
                <li
                  key={row.id ?? row.reference}
                  className="flex flex-wrap items-center gap-x-5 gap-y-2 px-5 py-3.5 sm:px-6"
                >
                  <span className="w-14 font-display text-lg tabular-nums">
                    {String(row.time).slice(0, 5)}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-sm">
                    {row.last_name}, {row.first_name}
                  </span>
                  <span className="text-sm tabular-nums text-ink/55">
                    {row.party_size} {t(copy.covers)}
                  </span>
                  <StatusPill status={row.status} />
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel
          className="lg:col-span-2"
          title={t(copy.needsAttention)}
          lead={t(copy.needsAttentionLead)}
        >
          {loading || inbox.loading ? (
            <Loading />
          ) : pending.length === 0 && openMessages === 0 ? (
            <Empty label={t(copy.allClear)} />
          ) : (
            <div className="divide-y divide-ink/10">
              <AttentionRow
                label={t(copy.awaiting)}
                count={pending.length}
                to="/admin/book?status=pending"
                cta={t(copy.openBook)}
              />
              <AttentionRow
                label={t(copy.open)}
                count={openMessages}
                to="/admin/inbox"
                cta={t(copy.openInbox)}
              />
            </div>
          )}
        </Panel>
      </div>
    </div>
  );
}

function AttentionRow({ label, count, to, cta }) {
  return (
    <div className="flex items-center justify-between gap-4 px-5 py-5 sm:px-6">
      <div>
        <p className="font-display text-3xl tabular-nums">{count}</p>
        <p className="mt-1 text-xs uppercase tracking-[0.16em] text-ink/45">{label}</p>
      </div>
      <AdminButton as={Link} to={to} variant={count ? "solid" : "quiet"}>
        {cta}
        <ArrowRight className="h-3 w-3" strokeWidth={1.8} />
      </AdminButton>
    </div>
  );
}

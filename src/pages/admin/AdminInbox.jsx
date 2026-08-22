import { useCallback, useEffect, useState } from "react";
import { Check, Mail, RotateCcw } from "lucide-react";
import {
  AdminButton,
  Empty,
  Loading,
  Panel,
  Segmented,
} from "../../components/admin/AdminUI";
import { admin as copy } from "../../data/copyAdmin";
import { listEnquiries, setEnquiryHandled } from "../../lib/admin";
import { useI18n } from "../../lib/i18n";
import { cx } from "../../lib/utils";

const FILTERS = [
  { key: "open", label: copy.open },
  { key: "handled", label: copy.handled },
  { key: "all", label: copy.all },
];

export default function AdminInbox() {
  const { t, dateTag } = useI18n();
  const [filter, setFilter] = useState("open");
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      setRows(await listEnquiries({ handled: filter }));
    } catch {
      setError(true);
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    load();
  }, [load]);

  async function toggle(row) {
    const next = !row.handled;
    setRows((current) =>
      current.map((entry) => (entry.id === row.id ? { ...entry, handled: next } : entry))
    );
    try {
      await setEnquiryHandled(row.id, next);
      // The open/handled views are mutually exclusive, so drop it from view.
      if (filter !== "all") {
        setRows((current) => current.filter((entry) => entry.id !== row.id));
      }
    } catch {
      setRows((current) =>
        current.map((entry) =>
          entry.id === row.id ? { ...entry, handled: row.handled, failed: true } : entry
        )
      );
    }
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="display-md">{t(copy.inboxTitle)}</h1>
        <p className="mt-2 max-w-2xl text-sm text-ink/55">{t(copy.inboxLead)}</p>
      </header>

      <Panel>
        <div className="px-5 py-3.5 sm:px-6">
          <Segmented options={FILTERS} value={filter} onChange={setFilter} />
        </div>
      </Panel>

      {loading ? (
        <Panel>
          <Loading />
        </Panel>
      ) : error ? (
        <Panel>
          <Empty label={t(copy.loadFailed)} />
        </Panel>
      ) : rows.length === 0 ? (
        <Panel>
          <Empty />
        </Panel>
      ) : (
        <ul className="grid gap-4 lg:grid-cols-2">
          {rows.map((row) => (
            <li key={row.id}>
              <article
                className={cx(
                  "flex h-full flex-col border bg-bone p-5 sm:p-6",
                  row.handled ? "border-ink/10 opacity-70" : "border-ink/15"
                )}
              >
                <header className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-lg">{row.name}</p>
                    <a
                      href={`mailto:${row.email}`}
                      className="link-rule text-xs text-ink/55 hover:text-claret"
                    >
                      {row.email}
                    </a>
                  </div>
                  <span className="border border-ink/15 px-2.5 py-1 text-[0.58rem] uppercase tracking-[0.14em] text-ink/55">
                    {row.subject}
                  </span>
                </header>

                <p className="mt-4 flex-1 whitespace-pre-line text-sm leading-relaxed text-ink/75">
                  {row.message}
                </p>

                <footer className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 pt-4">
                  <time className="text-[0.6rem] uppercase tracking-[0.14em] text-ink/40">
                    {new Date(row.created_at).toLocaleDateString(dateTag, {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </time>
                  <div className="flex gap-2">
                    <AdminButton
                      as="a"
                      href={`mailto:${row.email}?subject=${encodeURIComponent(
                        `Parmer — ${row.subject}`
                      )}`}
                    >
                      <Mail className="h-3 w-3" strokeWidth={1.8} />
                      {t(copy.reply)}
                    </AdminButton>
                    <AdminButton
                      onClick={() => toggle(row)}
                      variant={row.handled ? "quiet" : "solid"}
                    >
                      {row.handled ? (
                        <>
                          <RotateCcw className="h-3 w-3" strokeWidth={1.8} />
                          {t(copy.markOpen)}
                        </>
                      ) : (
                        <>
                          <Check className="h-3 w-3" strokeWidth={2} />
                          {t(copy.markHandled)}
                        </>
                      )}
                    </AdminButton>
                  </div>
                </footer>

                {row.failed && <p className="mt-3 text-xs text-claret">{t(copy.updateFailed)}</p>}
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

import { useCallback, useEffect, useState } from "react";
import { Download, Trash2 } from "lucide-react";
import { AdminButton, Empty, Loading, Panel } from "../../components/admin/AdminUI";
import { admin as copy } from "../../data/copyAdmin";
import { downloadCsv, listSubscribers, removeSubscriber, toCsv } from "../../lib/admin";
import { useI18n } from "../../lib/i18n";
import { toISODate } from "../../lib/utils";

export default function AdminList() {
  const { t, dateTag } = useI18n();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      setRows(await listSubscribers());
    } catch {
      setError(true);
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function remove(row) {
    // eslint-disable-next-line no-alert
    if (!window.confirm(t(copy.removeConfirm))) return;
    const previous = rows;
    setRows((current) => current.filter((entry) => entry.id !== row.id));
    try {
      await removeSubscriber(row.id);
    } catch {
      setRows(previous);
    }
  }

  function exportCsv() {
    downloadCsv(
      `parmer-mailing-list-${toISODate(new Date())}.csv`,
      toCsv(rows, [
        { key: "email", label: "Email" },
        { key: "source", label: "Source" },
        { key: "created_at", label: "Subscribed" },
      ])
    );
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="display-md">{t(copy.listTitle)}</h1>
          <p className="mt-2 max-w-2xl text-sm text-ink/55">{t(copy.listLead)}</p>
        </div>
        <AdminButton onClick={exportCsv} disabled={!rows.length}>
          <Download className="h-3 w-3" strokeWidth={1.8} />
          {t(copy.exportCsv)}
        </AdminButton>
      </header>

      <Panel
        title={`${rows.length} ${t(copy.total)}`}
        action={
          <span className="text-xs text-ink/45">
            {t(copy.subscribed)} · {t(copy.source)}
          </span>
        }
      >
        {loading ? (
          <Loading />
        ) : error ? (
          <Empty label={t(copy.loadFailed)} />
        ) : rows.length === 0 ? (
          <Empty />
        ) : (
          <ul className="divide-y divide-ink/10">
            {rows.map((row) => (
              <li
                key={row.id ?? row.email}
                className="flex flex-wrap items-center gap-x-5 gap-y-2 px-5 py-3.5 sm:px-6"
              >
                <a
                  href={`mailto:${row.email}`}
                  className="link-rule min-w-0 flex-1 truncate text-sm text-ink/80 hover:text-claret"
                >
                  {row.email}
                </a>
                <span className="text-[0.6rem] uppercase tracking-[0.14em] text-ink/40">
                  {row.source ?? "—"}
                </span>
                <time className="w-28 text-right text-xs tabular-nums text-ink/45">
                  {row.created_at
                    ? new Date(row.created_at).toLocaleDateString(dateTag, {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })
                    : "—"}
                </time>
                <AdminButton variant="danger" onClick={() => remove(row)}>
                  <Trash2 className="h-3 w-3" strokeWidth={1.8} />
                  {t(copy.remove)}
                </AdminButton>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </div>
  );
}

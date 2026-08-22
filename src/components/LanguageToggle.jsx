import { LOCALES, useI18n } from "../lib/i18n";
import { cx } from "../lib/utils";

/**
 * EN / VI switch. Both options are always visible rather than hidden behind a
 * dropdown — with two languages a reader should be able to see the other one
 * and hit it in a single click.
 */
export default function LanguageToggle({ tone = "dark", className }) {
  const { locale, setLocale } = useI18n();

  const idle = tone === "light" ? "text-bone/45 hover:text-bone/80" : "text-ink/40 hover:text-ink/75";
  const on = tone === "light" ? "text-bone" : "text-ink";
  const rule = tone === "light" ? "bg-bone/25" : "bg-ink/20";

  return (
    <div
      className={cx("flex items-center gap-2", className)}
      role="group"
      aria-label="Language"
    >
      {Object.entries(LOCALES).map(([key, entry], index) => (
        <span key={key} className="flex items-center gap-2">
          {index > 0 && <span aria-hidden="true" className={cx("h-3 w-px", rule)} />}
          <button
            type="button"
            onClick={() => setLocale(key)}
            aria-pressed={locale === key}
            lang={entry.htmlLang}
            title={entry.name}
            className={cx(
              "text-[0.68rem] uppercase tracking-[0.18em] transition-colors duration-500",
              locale === key ? on : idle
            )}
          >
            {entry.label}
            <span className="sr-only"> — {entry.name}</span>
          </button>
        </span>
      ))}
    </div>
  );
}

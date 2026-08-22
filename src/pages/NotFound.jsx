import { Button, Ornament } from "../components/UI";
import { Monogram } from "../components/Logo";
import { usePageMeta } from "../lib/usePageMeta";
import { meta, ui } from "../data/copy";
import { notFound as copy } from "../data/copyPages";
import { useT } from "../lib/i18n";

export default function NotFound() {
  const t = useT();
  usePageMeta(t(meta.notFound.title));

  return (
    <section className="grain flex min-h-screen flex-col items-center justify-center bg-ink px-5 py-32 text-center text-bone">
      <Monogram className="h-16 text-brass" />
      <p className="eyebrow mt-10 text-brass-2">{t(copy.error)}</p>
      <h1 className="display-lg mt-6 max-w-lg text-balance">
        {t(copy.title)}
      </h1>
      <p className="mt-7 max-w-sm text-pretty leading-relaxed text-bone/65">
        {t(copy.body)}
      </p>
      <Ornament tone="light" className="my-10 w-56" />
      <div className="flex flex-wrap justify-center gap-4">
        <Button to="/" variant="bone">
          {t(copy.home)}
        </Button>
        <Button to="/reservations" variant="outlineLight">
          {t(ui.reserveTable)}
        </Button>
      </div>
    </section>
  );
}

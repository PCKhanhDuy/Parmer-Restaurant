import { Button, Ornament } from "../components/UI";
import { Monogram } from "../components/Logo";
import { usePageMeta } from "../lib/usePageMeta";

export default function NotFound() {
  usePageMeta("Page not found — Parmer Restaurants");

  return (
    <section className="grain flex min-h-screen flex-col items-center justify-center bg-ink px-5 py-32 text-center text-bone">
      <Monogram className="h-16 text-brass" />
      <p className="eyebrow mt-10 text-brass-2">Error 404</p>
      <h1 className="display-lg mt-6 max-w-lg text-balance">
        This table does not exist.
      </h1>
      <p className="mt-7 max-w-sm text-pretty leading-relaxed text-bone/65">
        The page you were after has been taken off the card. The kitchen suggests one of
        these instead.
      </p>
      <Ornament tone="light" className="my-10 w-56" />
      <div className="flex flex-wrap justify-center gap-4">
        <Button to="/" variant="bone">
          Back to the door
        </Button>
        <Button to="/reservations" variant="outlineLight">
          Reserve a table
        </Button>
      </div>
    </section>
  );
}

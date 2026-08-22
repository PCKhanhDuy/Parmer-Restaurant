import Hero from "../sections/Hero";
import Intro from "../sections/Intro";
import Signatures from "../sections/Signatures";
import Tasting from "../sections/Tasting";
import Experiences from "../sections/Experiences";
import ChefQuote from "../sections/ChefQuote";
import GalleryStrip from "../sections/GalleryStrip";
import Press from "../sections/Press";
import ReserveCTA from "../sections/ReserveCTA";
import { usePageMeta } from "../lib/usePageMeta";
import { restaurantSchema } from "../lib/seo";
import { img } from "../data/site";
import { meta } from "../data/copy";
import { useI18n } from "../lib/i18n";

export default function Home() {
  const { t, locale } = useI18n();
  usePageMeta(t(meta.home.title), t(meta.home.description), {
    image: img.heroRoom,
    path: "/",
    jsonLd: restaurantSchema(locale),
  });

  return (
    <>
      <Hero />
      <Intro />
      <Signatures />
      <Tasting />
      <Experiences />
      <ChefQuote />
      <GalleryStrip />
      <Press />
      <ReserveCTA />
    </>
  );
}

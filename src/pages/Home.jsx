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

export default function Home() {
  usePageMeta(
    "Parmer Restaurants — Modern Fine Dining in Saigon",
    "Forty-eight seats, one hearth, one menu rewritten every Tuesday. Reserve a table at Parmer, District 1, Ho Chi Minh City.",
    { image: img.heroRoom, path: "/", jsonLd: restaurantSchema }
  );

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

import Marquee from "../components/Marquee";
import { Figure } from "../components/Figure";
import { SectionHeading } from "../components/UI";
import { gallery } from "../data/gallery";
import { galleryStrip as copy } from "../data/copy";
import { useT } from "../lib/i18n";

// One curated list, two rows drifting in opposite directions.
const rowOne = gallery.slice(0, 5).map((item) => item.src);
const rowTwo = gallery.slice(5, 10).map((item) => item.src);

export default function GalleryStrip() {
  const t = useT();

  return (
    <section className="overflow-hidden bg-bone py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          align="center"
          eyebrow={t(copy.eyebrow)}
          title={t(copy.title)}
          lead={t(copy.lead)}
        />
      </div>

      <div className="mt-16 space-y-5 lg:mt-20 lg:space-y-6">
        <Marquee speed={64}>
          {rowOne.map((src, index) => (
            <GalleryTile key={`${src}-${index}`} src={src} />
          ))}
        </Marquee>
        <Marquee speed={72} reverse>
          {rowTwo.map((src, index) => (
            <GalleryTile key={`${src}-${index}`} src={src} tall />
          ))}
        </Marquee>
      </div>
    </section>
  );
}

function GalleryTile({ src, tall = false }) {
  return (
    <div
      className={`mr-5 shrink-0 lg:mr-6 ${
        tall ? "w-[62vw] sm:w-[38vw] lg:w-[26vw]" : "w-[70vw] sm:w-[42vw] lg:w-[30vw]"
      }`}
    >
      <Figure
        src={src}
        alt=""
        ratio={tall ? "3/4" : "4/3"}
        className="transition-transform duration-700 hover:scale-[1.02]"
      />
    </div>
  );
}

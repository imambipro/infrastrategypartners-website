import { backgrounds } from "@/lib/site";
import { media } from "@/lib/media";

/** The full-width photo band above the footer. */
export function QuoteStrip() {
  return (
    <section className="relative h-[220px] overflow-hidden sm:h-[294px]" aria-hidden>
      <div className="absolute inset-0 bg-cover bg-fixed bg-center"
        style={backgrounds.quote ? { backgroundImage: `url(${media(backgrounds.quote)})` } : { background: "linear-gradient(180deg,#c9876b 0%,#6e4a3f 55%,#2c2624 100%)" }} />
    </section>
  );
}

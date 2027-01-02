import { V2PageHero } from "@/components/v2/PageHero";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { backgrounds, lorem, successPhotos } from "@/lib/site";
import { media } from "@/lib/media";

export const metadata = { title: "Client Success Stories" };

export default function SuccessV2() {
  return (
    <>
      <V2PageHero title="Client Success Stories" image={backgrounds.heroSlides[0]} />
      <section className="bg-white py-24">
        <div className="container grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <span className="block h-1 w-16 rounded-full bg-leaf-500" />
            <h2 className="mt-8 font-display text-[40px] font-bold capitalize leading-tight text-ink sm:text-[52px]">our success stories</h2>
            <p className="mt-6 text-xl leading-relaxed text-ink/65">{lorem}</p>
          </Reveal>
          <Stagger className="grid grid-cols-2 gap-5">
            {successPhotos.map((src, n) => (
              <StaggerItem key={src} className={`overflow-hidden rounded-[1.75rem] ${n % 2 ? "translate-y-10" : ""}`}>
                <img src={media(src)} alt="" className="aspect-[4/5] w-full object-cover transition duration-700 hover:scale-105" />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}

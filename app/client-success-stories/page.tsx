import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { lorem, successPhotos } from "@/lib/site";
import { media } from "@/lib/media";

export const metadata = { title: "Client Success Stories" };

export default function SuccessStories() {
  return (
    <section className="py-16 sm:py-[64px]">
      <div className="mx-auto grid max-w-[1320px] items-start gap-12 px-5 lg:grid-cols-2 lg:px-[70px]">
        <Reveal>
          <span className="block h-px w-[105px] bg-black" />
          <h1 className="mt-11 text-[28px] uppercase text-black">our success stories</h1>
          <p className="mt-8 max-w-[600px] text-[19px] leading-[30px] text-black">{lorem}</p>
        </Reveal>
        <Stagger className="grid grid-cols-2 gap-5 lg:ml-auto lg:w-[507px]">
          {successPhotos.map((src) => (
            <StaggerItem key={src} className="overflow-hidden">
              <img src={media(src)} alt="" className="aspect-[243/294] w-full object-cover transition duration-700 hover:scale-105" />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

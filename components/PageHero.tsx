import { media } from "@/lib/media";

/** The title band at the top of inner pages: a plain light band, or a photo with a dark overlay. */
export function PageHero({ title, image }: { title: string; image?: string }) {
  const photo = image !== undefined;
  return (
    <section className={`relative flex h-[260px] items-center justify-center overflow-hidden sm:h-[328px] ${photo ? "bg-[#2b2f33]" : "bg-mist"}`}>
      {photo && image && (
        <div className="absolute inset-0 animate-kenburns bg-cover bg-center" style={{ backgroundImage: `url(${media(image)})` }} aria-hidden />
      )}
      {photo && <div className="absolute inset-0 bg-black/45" aria-hidden />}
      <h1 className={`hero-rise relative px-4 text-center text-[34px] font-bold uppercase sm:text-[46px] ${photo ? "text-white" : "text-black"}`}>{title}</h1>
    </section>
  );
}

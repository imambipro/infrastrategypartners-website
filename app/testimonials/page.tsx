import { Star } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { testimonialsPage } from "@/lib/site";
import { media } from "@/lib/media";

export const metadata = { title: "Testimonials" };

export default function TestimonialsPage() {
  return (
    <section className="pb-28 pt-16 sm:pt-[70px]">
      <Reveal className="container text-center">
        <h2 className="text-[19px] text-black">Our Success Stories</h2>
        <h1 className="mx-auto mt-4 max-w-[640px] text-[34px] uppercase leading-[40px] text-black sm:text-[40px]">Don’t just take our word for it</h1>
      </Reveal>
      <div className="container mt-20 grid max-w-[720px] gap-14 sm:grid-cols-2 sm:gap-16">
        {testimonialsPage.map((t, n) => (
          <Reveal key={t.name} delay={n * 0.15} className="group flex flex-col items-center text-center">
            <div className="overflow-hidden">
              <img src={media(t.image)} alt="" className="h-[200px] w-[200px] object-cover transition duration-700 group-hover:scale-105" />
            </div>
            <div className="mt-7 flex gap-[10px]" role="img" aria-label="Rated 5 out of 5">
              {[0, 1, 2, 3, 4].map((s) => (
                <Star key={s} className="h-[28px] w-[28px] fill-black text-black transition duration-300 group-hover:scale-110" style={{ transitionDelay: `${s * 50}ms` }} strokeWidth={1} />
              ))}
            </div>
            <p className="mt-7 text-[15px] leading-[20px] text-black">{t.text}</p>
            <p className="sr-only">{t.name}, {t.role}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

import { Star } from "lucide-react";
import { V2PageHero } from "@/components/v2/PageHero";
import { Reveal } from "@/components/Reveal";
import { backgrounds, testimonialsPage } from "@/lib/site";
import { media } from "@/lib/media";

export const metadata = { title: "Testimonials" };

export default function TestimonialsV2() {
  return (
    <>
      <V2PageHero title="Testimonials" image={backgrounds.heroSlides[1]} />
      <section className="bg-paper py-24">
        <Reveal className="container text-center">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-leaf-600">Our Success Stories</p>
          <h2 className="mx-auto mt-4 max-w-[720px] font-display text-[40px] font-bold leading-tight text-ink sm:text-[52px]">Don’t just take our word for it</h2>
        </Reveal>
        <div className="container mt-16 grid max-w-[980px] gap-6 md:grid-cols-2">
          {testimonialsPage.map((t, n) => (
            <Reveal key={t.name} delay={n * 0.15} className="group rounded-[2rem] bg-white p-8 shadow-[0_20px_50px_-30px_rgba(8,19,14,.35)] ring-1 ring-ink/5 transition duration-500 hover:-translate-y-1.5">
              <div className="flex items-center gap-5">
                <img src={media(t.image)} alt="" className="h-20 w-20 rounded-2xl object-cover" />
                <div className="flex gap-1" role="img" aria-label="Rated 5 out of 5">
                  {[0, 1, 2, 3, 4].map((s) => <Star key={s} className="h-5 w-5 fill-ember-400 text-ember-400 transition group-hover:scale-110" style={{ transitionDelay: `${s * 60}ms` }} />)}
                </div>
              </div>
              <p className="mt-6 text-lg leading-relaxed text-ink/70">{t.text}</p>
              <p className="sr-only">{t.name}, {t.role}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}

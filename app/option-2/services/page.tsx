import { V2PageHero } from "@/components/v2/PageHero";
import { ServiceIcon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { backgrounds, services } from "@/lib/site";

export const metadata = { title: "Services" };

export default function ServicesV2() {
  return (
    <>
      <V2PageHero title="services" image={backgrounds.servicesHero} />
      <section className="bg-paper py-24">
        <div className="container grid gap-6 md:grid-cols-2">
          {services.map((s, n) => (
            <Reveal key={s.icon} delay={(n % 2) * 0.1}
              className="group relative h-full overflow-hidden rounded-[2rem] bg-white p-10 shadow-[0_20px_50px_-30px_rgba(8,19,14,.35)] ring-1 ring-ink/5 transition duration-500 hover:-translate-y-1.5 hover:ring-leaf-500/40">
              <span className="absolute right-8 top-6 font-display text-7xl font-bold text-ink/[0.04] transition group-hover:text-leaf-500/15">{String(n + 1).padStart(2, "0")}</span>
              <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-ink-800 to-ink text-leaf-300 transition duration-500 group-hover:rotate-[-8deg] group-hover:from-leaf-500 group-hover:to-leaf-600 group-hover:text-ink">
                <ServiceIcon name={s.icon} className="h-7 w-7" strokeWidth={1.6} />
              </span>
              <h3 className="relative mt-8 font-display text-2xl font-bold text-ink">{s.title.join(" ")}</h3>
              <p className="relative mt-4 text-[16px] leading-relaxed text-ink/65">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}

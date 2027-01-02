import { PageHero } from "@/components/PageHero";
import { ServiceIcon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { backgrounds, services } from "@/lib/site";

export const metadata = { title: "Services" };

export default function Services() {
  return (
    <>
      <PageHero title="services" image={backgrounds.servicesHero} />
      <section className="bg-navy py-16 text-white sm:py-[60px]">
        <div className="container grid max-w-[1180px] gap-x-10 gap-y-16 md:grid-cols-2 md:gap-y-[90px]">
          {services.map((s, n) => (
            <Reveal key={s.icon} delay={(n % 2) * 0.12} className="group flex flex-col items-center text-center">
              <span className="relative flex h-[66px] w-[66px] items-center justify-center">
                <span className="absolute inset-0 scale-75 rounded-full bg-white/0 transition duration-500 group-hover:scale-100 group-hover:bg-white/10" />
                <ServiceIcon name={s.icon} className="relative h-[46px] w-[46px] text-white transition duration-500 group-hover:-translate-y-1" strokeWidth={1.3} />
              </span>
              <h3 className="mt-6 text-[17px] uppercase leading-[19px] tracking-[0.06em] text-white">{s.title[0]}<br />{s.title[1]}</h3>
              <p className="mt-5 max-w-[540px] text-[16px] leading-[27px] text-white/85">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}

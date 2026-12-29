import Link from "next/link";
import { backgrounds, services } from "@/lib/site";
import { media } from "@/lib/media";
import { ServiceIcon } from "../Icon";
import { Stagger, StaggerItem, Reveal } from "../Reveal";

export function OurServices() {
  return (
    <section className="relative overflow-hidden bg-[#1d2a1c] py-16 text-white">
      <div className="absolute inset-0 bg-cover bg-fixed bg-center" aria-hidden
        style={backgrounds.ourServices ? { backgroundImage: `url(${media(backgrounds.ourServices)})` } : { background: "radial-gradient(ellipse at 50% 60%, #4b5a3a 0%, #1d2a1c 55%, #0f160e 100%)" }} />
      <div className="absolute inset-0 bg-black/35" aria-hidden />
      <div className="container relative">
        <Reveal className="text-center">
          <h2 className="text-[30px] uppercase sm:text-[38px]">Our Services</h2>
          <span className="mx-auto mt-4 block h-[2px] w-[70px] bg-white/80" />
        </Reveal>
        <Stagger className="mt-10 grid grid-cols-2 gap-y-12 lg:grid-cols-4">
          {services.map((s) => (
            <StaggerItem key={s.icon}>
              <Link href="/services/" className="group flex flex-col items-center text-center">
                <span className="flex h-[90px] items-center justify-center">
                  <ServiceIcon name={s.icon} className="h-[66px] w-[66px] text-white transition duration-500 group-hover:-translate-y-2 group-hover:scale-110" strokeWidth={1.2} />
                </span>
                <h3 className="mt-3 px-2 text-[14px] text-white">{s.title.join(" ")}</h3>
                <span className="mt-2 h-px w-0 bg-white transition-all duration-500 group-hover:w-12" />
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

"use client";
import { motion } from "framer-motion";
import { competencies } from "@/lib/site";
import { ServiceIcon } from "../Icon";
import { Reveal } from "../Reveal";

function Diamond({ name }: { name: (typeof competencies)[number]["icon"] }) {
  return (
    <span className="relative z-10 flex h-[38px] w-[38px] shrink-0 rotate-45 items-center justify-center bg-black shadow-card transition duration-500 group-hover:rotate-[135deg] group-hover:bg-brand-green">
      <span className="-rotate-45 transition duration-500 group-hover:-rotate-[135deg]"><ServiceIcon name={name} className="h-[17px] w-[17px] text-white" strokeWidth={1.8} /></span>
    </span>
  );
}

export function Competencies() {
  const left = competencies.slice(0, 4);
  const right = competencies.slice(4);
  return (
    <section className="bg-topbar py-20 sm:py-[72px]">
      <div className="container">
        <Reveal className="text-center">
          <h2 className="text-[30px] uppercase text-black sm:text-[38px]">Key Competencies</h2>
          <p className="mx-auto mt-5 max-w-[900px] text-[14px] text-[#222]">Infrastructure Strategy Partners is built on a foundation of specialized competencies that serve as the backbone of our consulting expertise:</p>
        </Reveal>
        <div className="relative mx-auto mt-14 grid max-w-[930px] gap-8 md:grid-cols-2 md:gap-x-[30px] md:gap-y-0">
          <motion.span className="absolute left-1/2 top-2 hidden w-px origin-top bg-black/25 md:block" style={{ height: "calc(100% - 10px)" }}
            initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: "easeInOut" }} aria-hidden />
          <ul className="space-y-8 md:space-y-0">
            {left.map((c, n) => (
              <Reveal as="li" key={c.title} delay={n * 0.12} className="group flex items-start gap-5 md:min-h-[104px] md:flex-row-reverse md:text-right">
                <span className="md:-mr-[34px] md:mt-1"><Diamond name={c.icon} /></span>
                <div className="md:pr-5">
                  <h3 className="text-[19px] text-black transition group-hover:text-brand-green">{c.title}</h3>
                  <p className="mt-2 text-[13px] leading-[22px] text-[#222]">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
          <ul className="space-y-8 md:mt-[52px] md:space-y-0">
            {right.map((c, n) => (
              <Reveal as="li" key={c.title} delay={0.06 + n * 0.12} className="group flex items-start gap-5 md:min-h-[104px]">
                <span className="md:-ml-[34px] md:mt-1"><Diamond name={c.icon} /></span>
                <div className="md:pl-1">
                  <h3 className="text-[19px] text-black transition group-hover:text-brand-green">{c.title}</h3>
                  <p className="mt-2 text-[13px] leading-[22px] text-[#222]">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

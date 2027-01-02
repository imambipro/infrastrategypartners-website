"use client";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { backgrounds, services } from "@/lib/site";
import { media } from "@/lib/media";
import { ServiceIcon } from "../Icon";
import { Reveal } from "../Reveal";
import { v2 } from "./links";

export function V2Services() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  return (
    <section ref={ref} className="relative overflow-hidden bg-ink py-24 font-inter text-white sm:py-32">
      <motion.img src={media(backgrounds.ourServices)} alt="" style={{ y }} className="absolute inset-0 h-[124%] w-full -translate-y-[12%] object-cover opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/90 via-ink/60 to-ink/95" aria-hidden />
      <div className="container relative">
        <Reveal className="flex flex-col items-center text-center">
          <h2 className="font-display text-[40px] font-bold tracking-tight sm:text-[56px]">Our Services</h2>
          <motion.span className="mt-5 block h-1 w-20 origin-left rounded-full bg-leaf-400" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.2 }} />
        </Reveal>
        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, n) => (
            <motion.div key={s.icon} initial={{ opacity: 0, y: 30, scale: 0.96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: (n % 4) * 0.08 }}>
              <Link href={v2("/services/")} className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] p-7 backdrop-blur-md transition duration-500 hover:-translate-y-1.5 hover:border-leaf-400/60 hover:bg-white/[0.12]">
                <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-0 group-hover:animate-[shine_1.1s_ease] group-hover:opacity-100" aria-hidden />
                <div className="flex items-start justify-between">
                  <ServiceIcon name={s.icon} className="h-12 w-12 text-white transition duration-500 group-hover:scale-110 group-hover:text-leaf-300" strokeWidth={1.2} />
                  <ArrowUpRight className="h-5 w-5 text-white/30 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-leaf-300" />
                </div>
                <h3 className="mt-12 font-display text-lg font-semibold">{s.title.join(" ")}</h3>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

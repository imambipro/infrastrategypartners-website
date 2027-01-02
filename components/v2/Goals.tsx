"use client";
import { motion } from "framer-motion";
import { backgrounds, counters } from "@/lib/site";
import { media } from "@/lib/media";
import { Reveal } from "../Reveal";

export function V2Goals() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 font-inter text-white sm:py-32">
      <img src={media(backgrounds.heroSlides[1])} alt="" className="absolute inset-0 h-full w-full object-cover opacity-15" />
      <div className="absolute inset-0 bg-gradient-to-br from-ink via-ink/90 to-ink-800" aria-hidden />
      <div className="container relative">
        <Reveal>
          <h2 className="text-center font-display text-[36px] font-bold uppercase leading-[1.1] tracking-tight sm:text-[52px]">We&apos;ll help you<br /><span className="bg-gradient-to-r from-leaf-300 via-leaf-400 to-ember-400 bg-clip-text text-transparent">achieve your goals</span></h2>
        </Reveal>
        <div className="mt-20 grid gap-6 sm:grid-cols-3">
          {counters.map((c, n) => (
            <motion.div key={c.label} className="group relative flex flex-col items-center rounded-3xl border border-white/10 bg-white/[0.04] px-6 py-12 text-center transition hover:border-leaf-400/50"
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: n * 0.15 }}>
              <svg viewBox="0 0 120 120" className="absolute left-1/2 top-6 h-40 w-40 -translate-x-1/2 -rotate-90" aria-hidden>
                <circle cx="60" cy="60" r="54" className="fill-none stroke-white/10" strokeWidth="2" />
                <motion.circle cx="60" cy="60" r="54" className="fill-none stroke-leaf-400" strokeWidth="2" strokeLinecap="round"
                  initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, delay: 0.3 + n * 0.2, ease: "easeInOut" }} />
              </svg>
              <span className="relative mt-6 font-display text-[76px] font-bold leading-none">{c.value}<span className="text-leaf-400">+</span></span>
              <span className="relative mt-16 text-sm font-semibold uppercase tracking-[0.2em] text-white/80">{c.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

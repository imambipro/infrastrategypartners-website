"use client";
import { motion } from "framer-motion";
import { competencies } from "@/lib/site";
import { ServiceIcon } from "../Icon";
import { Reveal } from "../Reveal";

export function V2Competencies() {
  return (
    <section className="relative overflow-hidden bg-paper py-24 font-inter sm:py-32">
      <div className="pointer-events-none absolute inset-0 opacity-[0.5] [background-image:radial-gradient(#cfd8cc_1px,transparent_1px)] [background-size:22px_22px]" aria-hidden />
      <div className="container relative">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <Reveal>
            <h2 className="font-display text-[40px] font-bold leading-[1.05] tracking-tight text-ink sm:text-[56px]">Key Competencies</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-lg leading-relaxed text-ink/70">Infrastructure Strategy Partners is built on a foundation of specialized competencies that serve as the backbone of our consulting expertise:</p>
          </Reveal>
        </div>
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {competencies.map((c, n) => (
            <motion.article key={c.title}
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: (n % 4) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group relative overflow-hidden rounded-3xl border border-ink/5 bg-white p-7 shadow-[0_1px_2px_rgba(0,0,0,.04),0_20px_40px_-24px_rgba(8,19,14,.25)] transition duration-500 hover:-translate-y-2 hover:border-leaf-500/40 hover:shadow-[0_30px_60px_-24px_rgba(71,146,53,.45)]">
              <span className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-leaf-500/0 transition duration-700 group-hover:scale-150 group-hover:bg-leaf-500/10" aria-hidden />
              <div className="relative flex items-center justify-between">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-ink-800 to-ink text-leaf-300 transition duration-500 group-hover:rotate-[-8deg] group-hover:from-leaf-500 group-hover:to-leaf-600 group-hover:text-ink">
                  <ServiceIcon name={c.icon} className="h-6 w-6" strokeWidth={1.7} />
                </span>
                <span className="font-display text-sm font-bold text-ink/20 transition group-hover:text-leaf-600">{String(n + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="relative mt-8 font-display text-xl font-bold leading-snug text-ink">{c.title}</h3>
              <p className="relative mt-3 text-[15px] leading-relaxed text-ink/65">{c.text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

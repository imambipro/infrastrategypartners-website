"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { homeTestimonials } from "@/lib/site";
import { media } from "@/lib/media";

export function V2Testimonials() {
  const [i, setI] = useState(0);
  const n = homeTestimonials.length;
  useEffect(() => { const t = setTimeout(() => setI((v) => (v + 1) % n), 8000); return () => clearTimeout(t); }, [i, n]);
  const t = homeTestimonials[i];
  return (
    <section className="bg-white py-24 font-inter sm:py-32">
      <div className="container">
        <div className="relative mx-auto max-w-[980px] overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-paper to-white p-8 shadow-[0_30px_80px_-40px_rgba(8,19,14,.35)] ring-1 ring-ink/5 sm:p-16">
          <Quote className="absolute -right-6 -top-6 h-48 w-48 rotate-180 fill-leaf-500/10 text-leaf-500/10" aria-hidden />
          <AnimatePresence mode="wait">
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} className="relative">
              <h3 className="font-display text-3xl font-bold text-ink sm:text-4xl">{t.title}</h3>
              <p className="mt-6 text-lg leading-relaxed text-ink/65 sm:text-xl">{t.text}</p>
              <div className="mt-10 flex items-center gap-4">
                <img src={media(t.image)} alt={t.name} className="h-16 w-16 rounded-full object-cover ring-4 ring-leaf-500/30" />
                <span className="font-display text-lg font-semibold text-ink">{t.name}</span>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="relative mt-10 flex items-center justify-between border-t border-ink/10 pt-8">
            <div className="flex gap-2">
              {homeTestimonials.map((_, k) => (
                <button key={k} onClick={() => setI(k)} aria-label={`Testimonial ${k + 1}`} className={`h-2 rounded-full transition-all duration-500 ${k === i ? "w-10 bg-leaf-500" : "w-2 bg-ink/20"}`} />
              ))}
            </div>
            <div className="flex gap-3">
              <button aria-label="Previous" onClick={() => setI((v) => (v - 1 + n) % n)} className="rounded-full border border-ink/15 p-3 text-ink transition hover:bg-ink hover:text-white"><ArrowLeft className="h-5 w-5" /></button>
              <button aria-label="Next" onClick={() => setI((v) => (v + 1) % n)} className="rounded-full bg-ink p-3 text-white transition hover:bg-leaf-500 hover:text-ink"><ArrowRight className="h-5 w-5" /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

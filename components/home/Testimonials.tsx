"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { homeTestimonials } from "@/lib/site";
import { media } from "@/lib/media";

export function Testimonials() {
  const [i, setI] = useState(0);
  const n = homeTestimonials.length;
  useEffect(() => { const t = setTimeout(() => setI((v) => (v + 1) % n), 7000); return () => clearTimeout(t); }, [i, n]);
  const t = homeTestimonials[i];
  return (
    <section className="bg-topbar py-14">
      <div className="container relative max-w-[940px]">
        <AnimatePresence mode="wait">
          <motion.div key={i} className="mx-auto flex max-w-[720px] flex-col items-center text-center"
            initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
            <img src={media(t.image)} alt={t.name} className="h-[68px] w-[68px] rounded-full object-cover ring-4 ring-white" />
            <span className="mt-3 font-serif text-[13px] text-[#555]">{t.name}</span>
            <Quote className="mt-6 h-6 w-6 fill-[#d7d7d7] text-[#d7d7d7]" />
            <span className="mt-1 text-[22px] text-[#222]">{t.title}</span>
            <p className="mt-4 text-[13px] leading-[24px] text-[#9a9a9a]">{t.text}</p>
          </motion.div>
        </AnimatePresence>
        <button aria-label="Previous" onClick={() => setI((v) => (v - 1 + n) % n)} className="absolute left-4 top-[160px] text-[#555] transition hover:-translate-x-1 hover:text-black"><ArrowLeft className="h-6 w-6" strokeWidth={1.4} /></button>
        <button aria-label="Next" onClick={() => setI((v) => (v + 1) % n)} className="absolute right-4 top-[160px] text-[#555] transition hover:translate-x-1 hover:text-black"><ArrowRight className="h-6 w-6" strokeWidth={1.4} /></button>
      </div>
    </section>
  );
}

"use client";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { backgrounds, heroSlides } from "@/lib/site";
import { media } from "@/lib/media";

const fallbacks = ["#8d9196", "#7f868c", "#6d7378"];

export function HeroSlider() {
  const [i, setI] = useState(0);
  const go = useCallback((d: number) => setI((v) => (v + d + heroSlides.length) % heroSlides.length), []);
  useEffect(() => { const t = setTimeout(() => go(1), 6000); return () => clearTimeout(t); }, [i, go]);
  const s = heroSlides[i];
  const bg = backgrounds.heroSlides[i];
  return (
    <section className="relative h-[560px] overflow-hidden bg-[#7f868c] sm:h-[728px]" aria-roledescription="carousel">
      <AnimatePresence initial={false}>
        <motion.div key={i} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.1 }}>
          <div className="absolute inset-0 animate-kenburns bg-cover bg-center"
            style={bg ? { backgroundImage: `url(${media(bg)})` } : { background: `linear-gradient(135deg, ${fallbacks[i]}, #3a3f44)` }} />
          <div className="absolute inset-0 bg-black/30" />
        </motion.div>
      </AnimatePresence>
      <div className="relative flex h-full items-center justify-center px-6 pt-16 text-center sm:px-20">
        <AnimatePresence mode="wait">
          <motion.div key={i} className="max-w-[980px]" initial="h" animate="s" exit="x"
            variants={{ h: {}, s: { transition: { staggerChildren: 0.15 } }, x: { opacity: 0, transition: { duration: 0.3 } } }}>
            <motion.h2 variants={{ h: { opacity: 0, y: 40 }, s: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } } }}
              className="text-[38px] leading-[1.1] text-white sm:text-[64px] sm:leading-[70px]">{s.title}</motion.h2>
            <motion.p variants={{ h: { opacity: 0, y: 30 }, s: { opacity: 1, y: 0, transition: { duration: 0.8 } } }}
              className="mt-10 text-[17px] text-white sm:mt-12">{s.text}</motion.p>
            <motion.div variants={{ h: { opacity: 0, y: 20 }, s: { opacity: 1, y: 0, transition: { duration: 0.7 } } }}
              className="mt-10 flex flex-wrap justify-center gap-5">
              <Link href="/about-us/" className="flex h-[46px] w-[161px] items-center justify-center bg-black text-[15px] text-white transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-black">Learn More</Link>
              <Link href="/client-success-stories/" className="flex h-[46px] w-[192px] items-center justify-center border border-white text-[15px] text-white transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-black">Success Stories</Link>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
      <button onClick={() => go(-1)} aria-label="Previous slide" className="absolute left-4 top-1/2 text-white/80 transition hover:-translate-x-1 hover:text-white sm:left-5"><ChevronLeft className="h-11 w-11" strokeWidth={1} /></button>
      <button onClick={() => go(1)} aria-label="Next slide" className="absolute right-4 top-1/2 text-white/80 transition hover:translate-x-1 hover:text-white sm:right-5"><ChevronRight className="h-11 w-11" strokeWidth={1} /></button>
      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">
        {heroSlides.map((_, n) => (
          <button key={n} aria-label={`Slide ${n + 1}`} onClick={() => setI(n)} className={`h-[3px] rounded-full bg-white transition-all duration-500 ${n === i ? "w-8 opacity-100" : "w-3 opacity-50"}`} />
        ))}
      </div>
    </section>
  );
}

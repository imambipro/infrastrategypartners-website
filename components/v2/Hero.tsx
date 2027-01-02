"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { backgrounds, heroSlides } from "@/lib/site";
import { media } from "@/lib/media";
import { v2 } from "./links";

export function V2Hero() {
  const [i, setI] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const go = useCallback((d: number) => setI((v) => (v + d + heroSlides.length) % heroSlides.length), []);
  useEffect(() => { const t = setTimeout(() => go(1), 6500); return () => clearTimeout(t); }, [i, go]);
  const s = heroSlides[i];
  const words = s.title.split(" ");

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[640px] overflow-hidden bg-ink font-inter text-white" aria-roledescription="carousel">
      <motion.div className="absolute inset-0" style={{ y }}>
        <AnimatePresence initial={false}>
          <motion.div key={i} className="absolute inset-0" initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}>
            <img src={media(backgrounds.heroSlides[i])} alt="" className="h-full w-full animate-kenburns object-cover [animation-duration:12s]" />
          </motion.div>
        </AnimatePresence>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-ink/10" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" aria-hidden />

      <motion.div style={{ opacity: fade }} className="container relative flex h-full flex-col justify-center pb-24 pt-32">
        <AnimatePresence mode="wait">
          <motion.div key={i} className={s.title.length > 50 ? "max-w-[900px]" : "max-w-[820px]"} exit={{ opacity: 0, y: -20, transition: { duration: 0.35 } }}>
            <motion.span className="mb-6 inline-flex items-center gap-3 font-display text-sm font-semibold tracking-[0.3em] text-leaf-300"
              initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <span className="h-px w-10 bg-leaf-400" /> 0{i + 1} / 0{heroSlides.length}
            </motion.span>
            <h2 className={`font-display font-bold leading-[1.06] tracking-tight ${s.title.length > 50 ? "text-[32px] sm:text-[46px] lg:text-[54px]" : "text-[40px] sm:text-[64px] lg:text-[76px]"}`}>
              {words.map((w, n) => (
                <span key={n} className="inline-block overflow-hidden pb-1 align-bottom">
                  <motion.span className="inline-block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: 0.1 + n * 0.05, ease: [0.16, 1, 0.3, 1] }}>
                    {w}&nbsp;
                  </motion.span>
                </span>
              ))}
            </h2>
            <motion.p className="mt-6 max-w-[620px] text-lg leading-relaxed text-white/80 sm:text-xl"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.7 }}>{s.text}</motion.p>
            <motion.div className="mt-10 flex flex-wrap gap-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.7 }}>
              <Link href={v2("/about-us/")} className="group inline-flex items-center gap-3 rounded-full bg-leaf-500 px-7 py-4 font-semibold text-ink transition hover:bg-leaf-400">
                Learn More <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
              <Link href={v2("/client-success-stories/")} className="inline-flex items-center gap-3 rounded-full border border-white/30 bg-white/5 px-7 py-4 font-semibold text-white backdrop-blur-md transition hover:border-white hover:bg-white hover:text-ink">
                Success Stories
              </Link>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      <div className="container absolute inset-x-0 bottom-10 flex items-end justify-between">
        <div className="flex gap-3">
          {heroSlides.map((_, n) => (
            <button key={n} onClick={() => setI(n)} aria-label={`Slide ${n + 1}`} className="group w-16 py-3 sm:w-24">
              <span className="block h-[3px] overflow-hidden rounded-full bg-white/25">
                <span key={`${i}-${n}`} className={`block h-full origin-left bg-leaf-400 ${n === i ? "animate-progress" : n < i ? "" : "scale-x-0"}`} />
              </span>
            </button>
          ))}
        </div>
        <div className="hidden items-center gap-6 sm:flex">
          <span className="flex h-10 w-6 justify-center rounded-full border border-white/40 pt-2" aria-hidden><span className="h-2 w-1 animate-scrollcue rounded-full bg-white" /></span>
          <button onClick={() => go(-1)} aria-label="Previous slide" className="rounded-full border border-white/30 p-3 transition hover:bg-white hover:text-ink"><ChevronLeft className="h-5 w-5" /></button>
          <button onClick={() => go(1)} aria-label="Next slide" className="rounded-full border border-white/30 p-3 transition hover:bg-white hover:text-ink"><ChevronRight className="h-5 w-5" /></button>
        </div>
      </div>
    </section>
  );
}

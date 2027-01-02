"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { media } from "@/lib/media";

export function V2PageHero({ title, image }: { title: string; image: string }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  return (
    <section ref={ref} className="relative flex h-[62vh] min-h-[440px] items-end overflow-hidden bg-ink font-inter text-white">
      <motion.img src={media(image)} alt="" style={{ y }} initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/30" aria-hidden />
      <div className="container relative pb-16">
        {title && <motion.span className="mb-5 block h-1 w-16 origin-left rounded-full bg-leaf-400" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.8, delay: 0.3 }} />}
        {title && <h1 className="overflow-hidden font-display text-[44px] font-bold capitalize leading-none tracking-tight sm:text-[72px]">
          <motion.span className="inline-block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}>{title}</motion.span>
        </h1>}
      </div>
    </section>
  );
}

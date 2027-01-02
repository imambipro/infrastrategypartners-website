"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { backgrounds } from "@/lib/site";
import { media } from "@/lib/media";

export function V2Strip() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-18%", "18%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.15, 1]);
  return (
    <section ref={ref} className="relative h-[320px] overflow-hidden bg-ink sm:h-[460px]" aria-hidden>
      <motion.img src={media(backgrounds.quote)} alt="" style={{ y, scale }} className="absolute inset-0 h-[136%] w-full -translate-y-[18%] object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-paper/0 via-transparent to-ink" />
    </section>
  );
}

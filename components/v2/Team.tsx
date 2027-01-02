"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { team } from "@/lib/site";
import { media } from "@/lib/media";

export function V2Team() {
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, []);
  const p = open === null ? null : team[open];
  return (
    <>
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {team.map((m, n) => (
          <motion.button key={m.name} onClick={() => setOpen(n)} className="group relative block overflow-hidden rounded-[2rem] bg-ink text-left"
            initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: n * 0.12 }}>
            <img src={media(m.image)} alt={m.name} className="aspect-[4/5] w-full object-cover object-top transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-7 text-white">
              <div>
                <h3 className="font-display text-xl font-bold leading-tight">{m.name}</h3>
                <p className="mt-1 text-sm text-leaf-300">{m.role}</p>
              </div>
              <span className="flex shrink-0 items-center gap-1 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur transition group-hover:bg-leaf-500 group-hover:text-ink">Profile <ArrowUpRight className="h-4 w-4" /></span>
            </div>
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {p && (
          <motion.div className="fixed inset-0 z-[100] bg-ink/70 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <motion.aside role="dialog" aria-modal="true" aria-label={p.name} onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-0 h-full w-full max-w-[560px] overflow-y-auto bg-white font-inter"
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
              <div className="relative">
                <img src={media(p.image)} alt={p.name} className="h-[460px] w-full object-cover object-top" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent" />
                <button onClick={() => setOpen(null)} aria-label="Close" className="absolute right-5 top-5 rounded-full bg-white/90 p-2 text-ink transition hover:rotate-90"><X className="h-5 w-5" /></button>
                <div className="absolute bottom-6 left-8 text-white">
                  <h3 className="font-display text-3xl font-bold">{p.name}</h3>
                  <p className="mt-1 text-leaf-300">{p.role}</p>
                </div>
              </div>
              <ul className="space-y-5 p-8">
                {p.bio.map((b, n) => (
                  <motion.li key={n} className="flex gap-4 text-[16px] leading-relaxed text-ink/75" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + n * 0.08 }}>
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-leaf-500" />{b}
                  </motion.li>
                ))}
              </ul>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { team } from "@/lib/site";
import { media } from "@/lib/media";
import { Reveal } from "./Reveal";

export function Team() {
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const p = open === null ? null : team[open];
  return (
    <>
      <div className="mx-auto mt-16 grid max-w-[1120px] gap-10 sm:mt-[70px] md:grid-cols-3 md:gap-5">
        {team.map((m, n) => (
          <Reveal key={m.name} delay={n * 0.12} className="group flex flex-col items-center">
            <div className="relative w-full">
              <div className="overflow-hidden">
                <img src={media(m.image)} alt={m.name} className="mx-auto h-[360px] w-full object-cover object-top transition duration-700 group-hover:scale-[1.04]" />
              </div>
              <div className="relative z-10 mx-auto -mt-[40px] flex min-h-[88px] w-[90%] flex-col items-center justify-center bg-white px-4 py-4 text-center shadow-card transition duration-500 group-hover:-translate-y-1.5 group-hover:shadow-lift">
                <h5 className="text-[18px] font-bold leading-[22px] text-[#111]">{m.name}<br />{m.role}</h5>
              </div>
            </div>
            <button onClick={() => setOpen(n)} className="mt-5 bg-black px-6 py-[7px] text-[15px] uppercase tracking-[0.2em] text-white transition duration-300 hover:bg-brand-green hover:tracking-[0.26em]">Profile</button>
          </Reveal>
        ))}
      </div>
      <AnimatePresence>
        {p && (
          <motion.div className="fixed inset-0 z-[100] bg-black/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <motion.aside role="dialog" aria-modal="true" aria-label={p.name} onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-0 h-full w-full max-w-[516px] overflow-y-auto bg-white"
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}>
              <button onClick={() => setOpen(null)} aria-label="Close" className="fixed right-[500px] top-1 z-10 hidden text-white transition hover:rotate-90 sm:block"><X className="h-5 w-5" strokeWidth={3} /></button>
              <button onClick={() => setOpen(null)} aria-label="Close" className="absolute right-3 top-3 z-10 rounded-full bg-black/60 p-1 text-white sm:hidden"><X className="h-5 w-5" /></button>
              <img src={media(p.image)} alt={p.name} className="h-[515px] w-full object-cover object-top" />
              <div className="px-[83px] py-12 max-sm:px-8">
                {p.bio.map((b, n) => (
                  <motion.p key={n} className="mb-7 text-justify font-roboto text-[15.5px] font-light leading-[26px] text-black"
                    initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + n * 0.08 }}>{b}</motion.p>
                ))}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

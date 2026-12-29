"use client";
import { motion } from "framer-motion";
import { counters } from "@/lib/site";
import { Reveal } from "../Reveal";

export function Goals() {
  return (
    <section className="bg-mist py-20 sm:py-[60px] sm:pb-[100px]">
      <div className="container">
        <Reveal>
          <h2 className="text-center text-[30px] uppercase leading-tight text-black sm:text-[40px]">We&apos;ll help you<br />achieve your goals</h2>
        </Reveal>
        <div className="mt-16 grid gap-12 sm:mt-[118px] sm:grid-cols-3">
          {counters.map((c, n) => (
            <motion.div key={c.label} className="flex flex-col-reverse items-center"
              initial={{ opacity: 0, scale: 0.85 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: n * 0.15, ease: [0.16, 1, 0.3, 1] }}>
              <span className="mt-1 text-[17px] font-bold uppercase text-black">{c.label}</span>
              <span className="text-[60px] leading-none text-black sm:text-[78px]">{c.value}<span>+</span></span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { media } from "@/lib/media";
import { v2 } from "./links";

type Card = { slug: string; title: string; excerpt: string; image: string };

export function V2Blog({ posts }: { posts: Card[] }) {
  const [tab, setTab] = useState<"All" | "Blog">("All");
  return (
    <section className="bg-paper py-24 font-inter sm:py-32">
      <div className="container">
        <div className="flex justify-center">
          <div className="inline-flex rounded-full bg-white p-1 shadow-sm ring-1 ring-ink/5">
            {(["All", "Blog"] as const).map((t) => (
              <button key={t} onClick={() => setTab(t)} className={`relative rounded-full px-6 py-2 text-sm font-semibold transition ${tab === t ? "text-white" : "text-ink/60 hover:text-ink"}`}>
                {tab === t && <motion.span layoutId="v2tab" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
                <span className="relative">{t}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="mx-auto mt-12 grid max-w-[1000px] gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {posts.map((p, n) => (
              <motion.article key={tab + p.slug} layout initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.6, delay: n * 0.1 }}
                className="group overflow-hidden rounded-3xl bg-white shadow-[0_20px_50px_-30px_rgba(8,19,14,.4)] ring-1 ring-ink/5">
                <Link href={v2(`/${p.slug}/`)} className="block">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img src={media(p.image)} alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                    <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink backdrop-blur">Blog</span>
                  </div>
                  <div className="p-7">
                    <h2 className="font-display text-xl font-bold leading-snug text-ink transition group-hover:text-leaf-600">{p.title}</h2>
                    <p className="mt-4 line-clamp-3 text-[15px] leading-relaxed text-ink/60">{p.excerpt}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink">Read More <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

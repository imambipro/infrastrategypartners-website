"use client";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Card = { slug: string; title: string; excerpt: string };

export function BlogGrid({ posts }: { posts: Card[] }) {
  const [tab, setTab] = useState<"All" | "Blog">("All");
  return (
    <section className="bg-mist pb-14 pt-10">
      <div className="container max-w-[810px]">
        <ul className="flex justify-center gap-1">
          {(["All", "Blog"] as const).map((t) => (
            <li key={t}>
              <button onClick={() => setTab(t)} className={`px-3 py-1 text-[13px] transition ${tab === t ? "bg-[#333] text-white" : "text-[#666] hover:text-black"}`}>{t}</button>
            </li>
          ))}
        </ul>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {posts.map((p, n) => (
              <motion.article key={tab + p.slug} layout initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, delay: n * 0.1 }}
                className="group bg-white p-[18px] pb-6 shadow-card transition duration-500 hover:-translate-y-1.5 hover:shadow-lift">
                <h2 className="text-[11.5px] font-bold uppercase leading-[18px] tracking-[0.06em] text-[#333]">
                  <Link href={`/${p.slug}/`} className="transition group-hover:text-brand-green">{p.title}</Link>
                </h2>
                <p className="mt-6 text-[9.5px] leading-[17px] text-[#888]">{p.excerpt}</p>
                <Link href={`/${p.slug}/`} className="mt-5 inline-flex items-center gap-1 text-[9.5px] text-[#555] transition hover:text-black">
                  Read More <span className="inline-block transition group-hover:translate-x-1">›</span>
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

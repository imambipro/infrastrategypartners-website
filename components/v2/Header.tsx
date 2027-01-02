"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Mail, Menu, MessageCircle, X } from "lucide-react";
import { nav, site } from "@/lib/site";
import { media } from "@/lib/media";
import { useSubscribe } from "../Subscribe";
import { v2 } from "./links";

export function V2Header() {
  const path = usePathname();
  const subscribe = useSubscribe();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const is = (href: string, kids?: { href: string }[]) => v2(href) === path || !!kids?.some((k) => v2(k.href) === path);
  const stop = (href: string) => (e: React.MouseEvent) => href === "#" && e.preventDefault();

  return (
    <header className={`fixed inset-x-0 top-0 z-50 font-inter transition-all duration-500 ${solid ? "bg-ink/85 shadow-[0_10px_40px_-20px_rgba(0,0,0,.6)] backdrop-blur-xl" : "bg-gradient-to-b from-black/50 to-transparent"}`}>
      <div className={`overflow-hidden border-b border-white/10 transition-all duration-500 ${solid ? "max-h-0 opacity-0" : "max-h-12 opacity-100"}`}>
        <div className="container hidden justify-end gap-8 py-2 text-[13px] text-white/80 md:flex">
          <a href={site.whatsapp} className="flex items-center gap-2 transition hover:text-leaf-300"><MessageCircle className="h-3.5 w-3.5" /> WhatsApp Us <span className="text-white">{site.phoneDisplay}</span></a>
          <a href={`mailto:${site.email}`} className="flex items-center gap-2 transition hover:text-leaf-300"><Mail className="h-3.5 w-3.5" /> Email Us <span className="text-white">{site.email}</span></a>
        </div>
      </div>
      <div className={`container flex items-center justify-between transition-all duration-500 ${solid ? "h-[72px]" : "h-[88px]"}`}>
        <Link href={v2("/")} aria-label={site.name} className="rounded-2xl bg-white px-3 py-1.5 shadow-lg shadow-black/20 transition hover:scale-[1.03]">
          <img src={media(site.logo)} alt={site.name} className={`w-auto transition-all duration-500 ${solid ? "h-11" : "h-14"}`} />
        </Link>
        <nav className="hidden lg:block" aria-label="Main">
          <ul className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1 backdrop-blur-md">
            {nav.map((item) => (
              <li key={item.label} className="group relative">
                <Link href={v2(item.href)} onClick={stop(item.href)}
                  className={`flex items-center gap-1 rounded-full px-4 py-2 text-[14px] font-medium transition ${is(item.href, item.children) ? "bg-white text-ink" : "text-white/90 hover:bg-white/10 hover:text-white"}`}>
                  {item.label}
                  {item.children && <ChevronDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-180" />}
                </Link>
                {item.children && (
                  <div className="invisible absolute left-1/2 top-full -translate-x-1/2 pt-3 opacity-0 transition-all duration-300 group-hover:visible group-hover:opacity-100">
                    <ul className="w-60 translate-y-2 overflow-hidden rounded-2xl border border-white/10 bg-ink-900/95 p-2 shadow-2xl backdrop-blur-xl transition duration-300 group-hover:translate-y-0">
                      {item.children.map((c) => (
                        <li key={c.label}>
                          <Link href={v2(c.href)} onClick={stop(c.href)} className="flex items-center justify-between rounded-xl px-4 py-3 text-[14px] text-white/85 transition hover:bg-white/10 hover:text-white">
                            {c.label}<span className="text-leaf-400 opacity-0 transition group-hover:opacity-100">→</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <button onClick={subscribe} className="group relative overflow-hidden rounded-full bg-leaf-500 px-5 py-2.5 text-[14px] font-semibold text-ink transition hover:bg-leaf-400">
            <span className="relative z-10">Subscribe</span>
            <span className="absolute inset-y-0 left-0 w-1/3 bg-white/40 opacity-0 group-hover:animate-[shine_.9s_ease] group-hover:opacity-100" />
          </button>
          <button onClick={() => setOpen(true)} aria-label="Open menu" className="rounded-full border border-white/20 p-2.5 text-white lg:hidden"><Menu className="h-5 w-5" /></button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[90] bg-ink/97 backdrop-blur-xl lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="container flex h-[88px] items-center justify-between">
              <img src={media(site.logo)} alt="" className="h-12 rounded-xl bg-white p-1" />
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="rounded-full border border-white/20 p-2.5 text-white"><X className="h-5 w-5" /></button>
            </div>
            <ul className="container mt-4 space-y-1">
              {nav.map((item, i) => (
                <motion.li key={item.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i }}>
                  <Link href={v2(item.href)} onClick={stop(item.href)} className="block py-3 font-display text-2xl font-semibold text-white">{item.label}</Link>
                  {item.children && (
                    <ul className="mb-2 space-y-2 border-l border-leaf-500/50 pl-4">
                      {item.children.map((c) => <li key={c.label}><Link href={v2(c.href)} onClick={stop(c.href)} className="text-white/70">{c.label}</Link></li>)}
                    </ul>
                  )}
                </motion.li>
              ))}
            </ul>
            <div className="container mt-8 space-y-2 text-sm text-white/70">
              <a href={site.whatsapp} className="block">WhatsApp Us {site.phoneDisplay}</a>
              <a href={`mailto:${site.email}`} className="block">Email Us {site.email}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

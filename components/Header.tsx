"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Mail, MapPin, Menu, MessageCircle, X } from "lucide-react";
import { nav, site } from "@/lib/site";
import { media } from "@/lib/media";
import { useSubscribe } from "./Subscribe";

export function Header() {
  const path = usePathname();
  const subscribe = useSubscribe();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 140);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const active = (href: string, children?: { href: string }[]) =>
    href === path || (children?.some((c) => c.href === path) ?? false);

  return (
    <header className="relative z-50">
      <div className="bg-topbar">
        <div className="container flex h-[100px] items-center justify-between sm:h-[129px]">
          <Link href="/" aria-label={site.name} className="ml-0 shrink-0 lg:ml-4">
            <img src={media(site.logo)} alt={site.name} className="h-[72px] w-auto transition duration-500 hover:scale-105 sm:h-[92px]" />
          </Link>
          <div className="hidden items-center gap-16 md:flex">
            <a href={site.whatsapp} className="group flex items-center gap-3">
              <MessageCircle className="h-[18px] w-[18px] text-brand-green transition group-hover:-translate-y-0.5" strokeWidth={2} />
              <span>
                <span className="block text-[15px] font-bold leading-5 text-[#222]">WhatsApp Us</span>
                <span className="block text-[15px] leading-5 text-[#666]">{site.phoneDisplay}</span>
              </span>
            </a>
            <a href={`mailto:${site.email}`} className="group flex items-center gap-3">
              <MapPin className="h-[20px] w-[20px] fill-brand-green text-brand-green transition group-hover:-translate-y-0.5 [&>circle]:fill-white" strokeWidth={1.6} />
              <span>
                <span className="block text-[15px] font-bold leading-5 text-[#222]">Email Us</span>
                <span className="block text-[15px] leading-5 text-[#666]">{site.email}</span>
              </span>
            </a>
          </div>
          <button className="text-[#222] md:hidden" aria-label="Open menu" onClick={() => setOpen(true)}><Menu className="h-7 w-7" /></button>
        </div>
      </div>

      <div className={`sticky top-0 bg-bar transition-shadow duration-300 ${scrolled ? "shadow-lift" : ""}`}>
        <div className="container flex h-[79px] items-center justify-between">
          <nav className="hidden md:block" aria-label="Main">
            <ul className="flex items-center">
              {nav.map((item) => (
                <li key={item.label} className="group relative">
                  <Link href={item.href} className={`flex items-center gap-1 px-[17px] py-7 text-[13.5px] uppercase text-white lg:text-[14px]`}
                    onClick={(e) => item.href === "#" && e.preventDefault()}>
                    <span className={`relative after:absolute after:-bottom-2 after:left-0 after:h-px after:bg-white after:transition-all after:duration-300 ${active(item.href, item.children) ? "after:w-full" : "after:w-0 group-hover:after:w-full"}`}>{item.label}</span>
                    {item.children && <ChevronDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-180" strokeWidth={2.5} />}
                  </Link>
                  {item.children && (
                    <ul className="invisible absolute left-2 top-full min-w-[180px] translate-y-2 bg-black opacity-0 transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                      {item.children.map((c) => (
                        <li key={c.label} className="border-b border-white/80 last:border-0">
                          <Link href={c.href} onClick={(e) => c.href === "#" && e.preventDefault()}
                            className="block px-4 py-[14px] text-[13px] uppercase text-white transition hover:bg-[#1a1a1a] hover:pl-6">{c.label}</Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <button onClick={() => setOpen(true)} className="flex items-center gap-2 text-sm uppercase tracking-[0.2em] text-white md:hidden"><Menu className="h-5 w-5" /> Menu</button>
          <button onClick={subscribe} className="border border-white px-6 py-[9px] text-[13px] uppercase text-white transition duration-300 hover:bg-white hover:text-black lg:mr-[110px]">subscribe</button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[90] bg-bar/95 backdrop-blur md:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="flex items-center justify-between p-5">
              <img src={media(site.logo)} alt="" className="h-14 rounded bg-white p-1" />
              <button aria-label="Close menu" onClick={() => setOpen(false)} className="text-white"><X className="h-7 w-7" /></button>
            </div>
            <ul className="px-6">
              {nav.map((item, i) => (
                <motion.li key={item.label} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }} className="border-b border-white/10 py-3">
                  <Link href={item.href} onClick={(e) => item.href === "#" && e.preventDefault()} className="text-base uppercase text-white">{item.label}</Link>
                  {item.children && (
                    <ul className="mt-2 space-y-2 pl-4">
                      {item.children.map((c) => (
                        <li key={c.label}><Link href={c.href} onClick={(e) => c.href === "#" && e.preventDefault()} className="text-sm uppercase text-white/70">{c.label}</Link></li>
                      ))}
                    </ul>
                  )}
                </motion.li>
              ))}
            </ul>
            <div className="space-y-2 px-6 pt-6 text-sm text-white/80">
              <a className="block" href={site.whatsapp}>WhatsApp Us: {site.phoneDisplay}</a>
              <a className="block" href={`mailto:${site.email}`}>Email Us: {site.email}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

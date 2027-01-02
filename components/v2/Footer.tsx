import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";
import { nav, site } from "@/lib/site";
import { media } from "@/lib/media";
import { v2 } from "./links";

const social = ["Facebook-f", "Twitter", "Youtube", "Instagram"];
const path: Record<string, string> = {
  "Facebook-f": "M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v1.9H8v3.2h2.6V22H14v-10.3h2.6l.4-3.2H14z",
  Twitter: "M22 5.9c-.7.3-1.5.5-2.4.6.9-.5 1.5-1.3 1.8-2.3-.8.5-1.7.8-2.6 1-1.6-1.7-4.4-1.8-6.1-.2-1.1 1-1.5 2.6-1.2 4-3.3-.2-6.4-1.7-8.5-4.3-1.1 1.9-.5 4.3 1.3 5.5-.7 0-1.3-.2-1.9-.5 0 2 1.4 3.7 3.3 4.1-.6.2-1.2.2-1.9.1.5 1.7 2.1 2.9 3.9 2.9-1.7 1.3-3.8 2-5.9 2H1.1c2.2 1.4 4.7 2.1 7.3 2.1 8.8 0 13.6-7.3 13.6-13.6v-.6c.9-.7 1.6-1.5 2.2-2.4z",
  Youtube: "M21.6 7.2c-.2-.9-.9-1.6-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4c-.9.2-1.6.9-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8c.2.9.9 1.6 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4c.9-.2 1.6-.9 1.8-1.8.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3L10 15z",
  Instagram: "M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.25-3.25a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5z",
};

export function V2Footer() {
  const links = nav.flatMap((n) => (n.children ? n.children : [n])).filter((n) => n.href !== "#");
  return (
    <footer className="relative overflow-hidden bg-ink font-inter text-white">
      <div className="pointer-events-none absolute -left-40 top-0 h-[420px] w-[420px] rounded-full bg-leaf-500/10 blur-3xl" aria-hidden />
      <div className="container relative grid gap-12 py-16 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Link href={v2("/")} className="inline-block rounded-2xl bg-white px-3 py-2"><img src={media(site.logo)} alt={site.name} className="h-16" /></Link>
          <ul className="mt-8 flex gap-3">
            {social.map((s) => (
              <li key={s}>
                <span title={s} className="group flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 transition duration-300 hover:-translate-y-1 hover:border-leaf-500 hover:bg-leaf-500">
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-white transition group-hover:fill-ink" aria-hidden><path fillRule="evenodd" d={path[s]} /></svg>
                  <span className="sr-only">{s}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-[15px] text-white/70">
          {links.map((l) => <li key={l.label}><Link href={v2(l.href)} className="transition hover:text-leaf-300">{l.label}</Link></li>)}
        </ul>
        <div className="space-y-4 text-[15px]">
          <a href={site.whatsapp} className="group flex items-center gap-3 text-white/80 transition hover:text-white">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 transition group-hover:bg-leaf-500 group-hover:text-ink"><MessageCircle className="h-4 w-4" /></span>
            <span><span className="block text-xs uppercase tracking-wider text-white/50">WhatsApp Us</span>{site.phoneDisplay}</span>
          </a>
          <a href={`mailto:${site.email}`} className="group flex items-center gap-3 text-white/80 transition hover:text-white">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 transition group-hover:bg-leaf-500 group-hover:text-ink"><Mail className="h-4 w-4" /></span>
            <span><span className="block text-xs uppercase tracking-wider text-white/50">Email Us</span>{site.email}</span>
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container flex flex-col items-center justify-between gap-3 py-6 text-[13px] text-white/50 md:flex-row">
          <p>© 2024 All rights reserved by {site.footerName}</p>
          <nav className="flex gap-6" aria-label="Footer">
            <Link href={v2("/terms-and-conditions/")} className="transition hover:text-white">Terms and Conditions</Link>
            <Link href={v2("/privacy-policy/")} className="transition hover:text-white">Privacy Policy</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

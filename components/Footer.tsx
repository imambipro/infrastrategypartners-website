import Link from "next/link";
import { site } from "@/lib/site";

const social = [
  { name: "Facebook-f", d: "M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v1.9H8v3.2h2.6V22H14v-10.3h2.6l.4-3.2H14z" },
  { name: "Twitter", d: "M22 5.9c-.7.3-1.5.5-2.4.6.9-.5 1.5-1.3 1.8-2.3-.8.5-1.7.8-2.6 1-1.6-1.7-4.4-1.8-6.1-.2-1.1 1-1.5 2.6-1.2 4-3.3-.2-6.4-1.7-8.5-4.3-1.1 1.9-.5 4.3 1.3 5.5-.7 0-1.3-.2-1.9-.5 0 2 1.4 3.7 3.3 4.1-.6.2-1.2.2-1.9.1.5 1.7 2.1 2.9 3.9 2.9-1.7 1.3-3.8 2-5.9 2H1.1c2.2 1.4 4.7 2.1 7.3 2.1 8.8 0 13.6-7.3 13.6-13.6v-.6c.9-.7 1.6-1.5 2.2-2.4z" },
  { name: "Youtube", d: "M21.6 7.2c-.2-.9-.9-1.6-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4c-.9.2-1.6.9-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8c.2.9.9 1.6 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4c.9-.2 1.6-.9 1.8-1.8.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3L10 15z" },
  { name: "Instagram", d: "M12 7.3A4.7 4.7 0 1 0 16.7 12 4.7 4.7 0 0 0 12 7.3zm0 7.7a3 3 0 1 1 3-3 3 3 0 0 1-3 3zm6-7.9a1.1 1.1 0 1 1-1.1-1.1A1.1 1.1 0 0 1 18 7.1zM21.9 8.2a5.4 5.4 0 0 0-1.5-3.9 5.5 5.5 0 0 0-3.9-1.5C15 2.7 9 2.7 7.5 2.8a5.5 5.5 0 0 0-3.9 1.5 5.4 5.4 0 0 0-1.5 3.9C2 9.7 2 14.3 2.1 15.8a5.4 5.4 0 0 0 1.5 3.9 5.5 5.5 0 0 0 3.9 1.5c1.5.1 7.5.1 9 0a5.4 5.4 0 0 0 3.9-1.5 5.5 5.5 0 0 0 1.5-3.9c.1-1.5.1-6.1 0-7.6z" },
];

export function Footer() {
  return (
    <footer className="bg-bar py-16 text-white">
      <div className="container flex flex-col items-center">
        <ul className="flex gap-[6px]">
          {social.map((s) => (
            <li key={s.name}>
              <span title={s.name} className="group flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-full border border-white/40 transition duration-300 hover:-translate-y-1 hover:border-white hover:bg-white">
                <svg viewBox="0 0 24 24" className="h-[17px] w-[17px] fill-white transition group-hover:fill-black" aria-hidden><path d={s.d} /></svg>
                <span className="sr-only">{s.name}</span>
              </span>
            </li>
          ))}
        </ul>
        <nav className="mt-6 flex gap-7 text-[14px] uppercase" aria-label="Footer">
          <Link href="/terms-and-conditions/" className="transition hover:text-white/70">Terms and Conditions</Link>
          <Link href="/privacy-policy/" className="transition hover:text-white/70">Privacy Policy</Link>
        </nav>
        <p className="mt-10 text-[12px] uppercase tracking-wide">© 2024 All rights reserved by {site.footerName}</p>
      </div>
    </footer>
  );
}

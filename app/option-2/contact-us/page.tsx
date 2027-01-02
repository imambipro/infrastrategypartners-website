import { Mail, MessageCircle } from "lucide-react";
import { V2PageHero } from "@/components/v2/PageHero";
import { Reveal } from "@/components/Reveal";
import { backgrounds, site } from "@/lib/site";

export const metadata = { title: "Contact Us" };

const cards = [
  { icon: Mail, label: "Email Us at:", links: [{ text: site.email, href: `mailto:${site.email}` }] },
  { icon: MessageCircle, label: "WhatsApp:", links: [{ text: "+8801917251966", href: "https://wa.me/+8801917251966" }, { text: "+8801717-384702", href: "https://wa.me/+8801717384702" }] },
];

export default function ContactV2() {
  return (
    <>
      <V2PageHero title="Contact us" image={backgrounds.contactHero} />
      <section className="bg-paper py-24">
        <div className="container grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-start">
          <Reveal>
            <h2 className="font-display text-[40px] font-bold capitalize leading-tight text-ink sm:text-[52px]">Keep in touch</h2>
            <p className="mt-6 text-xl leading-relaxed text-ink/65">We look forward to connecting with you. Whether you have a question about our services, would like to discuss a potential project, or simply want to learn more about Infrastructure Strategy Partners, please feel free to reach out. Our team is here to assist you in any way we can.</p>
          </Reveal>
          <div className="space-y-5">
            {cards.map((c, n) => (
              <Reveal key={c.label} delay={n * 0.12} className="group flex items-start gap-6 rounded-[2rem] bg-white p-8 shadow-[0_20px_50px_-30px_rgba(8,19,14,.35)] ring-1 ring-ink/5 transition duration-500 hover:-translate-y-1 hover:ring-leaf-500/40">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-ink text-leaf-300 transition group-hover:bg-leaf-500 group-hover:text-ink"><c.icon className="h-6 w-6" /></span>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wider text-ink/50">{c.label}</p>
                  {c.links.map((l, k) => (
                    <span key={l.href}>{k > 0 && ", "}<a href={l.href} className="mt-1 inline-block font-display text-xl font-semibold text-ink transition hover:text-leaf-600">{l.text}</a></span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

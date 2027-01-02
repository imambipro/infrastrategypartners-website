import { Eye, Target } from "lucide-react";
import { V2PageHero } from "@/components/v2/PageHero";
import { V2Team } from "@/components/v2/Team";
import { Reveal } from "@/components/Reveal";
import { backgrounds } from "@/lib/site";

export const metadata = { title: "About Us" };

const blocks = [
  { icon: Target, title: "Our mission", text: "Our mission is to provide comprehensive, client-centered solutions that address the multifaceted challenges of infrastructure development. We aim to strengthen economic prosperity, elevate social well-being, and contribute to sustainable infrastructure that supports generations to come." },
  { icon: Eye, title: "Our Vision", text: "At Infrastructure Strategy Partners, our vision is to be a catalyst for sustainable infrastructure development worldwide, driving economic growth and enhancing quality of life." },
];

export default function AboutV2() {
  return (
    <>
      <V2PageHero title="About us" image={backgrounds.heroSlides[2]} />
      <section className="bg-paper py-24">
        <div className="container grid gap-6 md:grid-cols-2">
          {blocks.map((b, n) => (
            <Reveal key={b.title} delay={n * 0.12} className="group rounded-[2rem] bg-white p-10 shadow-[0_20px_50px_-30px_rgba(8,19,14,.35)] ring-1 ring-ink/5 transition duration-500 hover:-translate-y-1.5">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ink text-leaf-300 transition group-hover:bg-leaf-500 group-hover:text-ink"><b.icon className="h-6 w-6" /></span>
              <h2 className="mt-8 font-display text-3xl font-bold capitalize text-ink">{b.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-ink/65">{b.text}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="bg-white py-24">
        <div className="container">
          <Reveal className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <h2 className="font-display text-[40px] font-bold capitalize leading-tight text-ink sm:text-[52px]">our team</h2>
            <p className="text-xl leading-relaxed text-ink/70">Infrastructure Strategy Partners brings together seasoned professionals with extensive experience in the infrastructure and corporate sectors. Our core team combines over 40 years of expertise, having supported 50+ PPP projects, managed 50+ infrastructure projects, and provided advisory services to governments and corporations across 8+ countries.</p>
          </Reveal>
          <Reveal className="mt-24"><h2 className="font-display text-3xl font-bold capitalize text-ink sm:text-4xl">meet the leadership team</h2></Reveal>
          <V2Team />
        </div>
      </section>
    </>
  );
}

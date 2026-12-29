import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Team } from "@/components/Team";

export const metadata = { title: "About Us" };

export default function About() {
  return (
    <>
      <PageHero title="About us" />
      <section className="container max-w-[1180px] pt-16 sm:pt-[60px]">
        <div className="grid gap-10 md:grid-cols-2 md:gap-5">
          <Reveal>
            <h2 className="text-[26px] uppercase text-black">Our mission</h2>
            <p className="mt-6 text-justify text-[15px] leading-6 text-black">Our mission is to provide comprehensive, client-centered solutions that address the multifaceted challenges of infrastructure development. We aim to strengthen economic prosperity, elevate social well-being, and contribute to sustainable infrastructure that supports generations to come.</p>
          </Reveal>
          <Reveal delay={0.12}>
            <h2 className="text-[26px] uppercase text-black">Our Vision</h2>
            <p className="mt-6 text-justify text-[15px] leading-6 text-black">At Infrastructure Strategy Partners, our vision is to be a catalyst for sustainable infrastructure development worldwide, driving economic growth and enhancing quality of life.</p>
          </Reveal>
        </div>
        <Reveal className="mt-20 text-center sm:mt-[70px]">
          <h2 className="text-[30px] uppercase text-black">our team</h2>
          <p className="mt-6 text-justify text-[15px] leading-6 text-black">Infrastructure Strategy Partners brings together seasoned professionals with extensive experience in the infrastructure and corporate sectors. Our core team combines over 40 years of expertise, having supported 50+ PPP projects, managed 50+ infrastructure projects, and provided advisory services to governments and corporations across 8+ countries.</p>
          <h2 className="mt-12 text-[30px] uppercase text-black">meet the leadership team</h2>
        </Reveal>
      </section>
      <section className="container max-w-[1180px] pb-[80px]">
        <Team />
      </section>
    </>
  );
}

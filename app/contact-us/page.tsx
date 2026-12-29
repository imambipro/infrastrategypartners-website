import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { backgrounds, site } from "@/lib/site";

export const metadata = { title: "Contact Us" };

export default function Contact() {
  return (
    <>
      <PageHero title="Contact us" image={backgrounds.contactHero} />
      <section className="container max-w-[1180px] pb-[90px] pt-6">
        <Reveal className="max-w-[480px] text-[16px] leading-[27px] text-[#444]">
          <h2 className="text-[40px] uppercase leading-tight text-[#222]">Keep in touch</h2>
          <p className="mt-6">We look forward to connecting with you. Whether you have a question about our services, would like to discuss a potential project, or simply want to learn more about Infrastructure Strategy Partners, please feel free to reach out. Our team is here to assist you in any way we can.</p>
          <p className="mt-7">Email Us at: <a className="text-[#1a0dab] transition hover:underline" href={`mailto:${site.email}`}>{site.email}</a></p>
          <p className="mt-7">WhatsApp: <a className="text-[#1a0dab] transition hover:underline" href="https://wa.me/+8801917251966">+8801917251966</a>, <a className="text-[#1a0dab] transition hover:underline" href="https://wa.me/+8801717384702">+8801717-384702</a></p>
        </Reveal>
      </section>
    </>
  );
}

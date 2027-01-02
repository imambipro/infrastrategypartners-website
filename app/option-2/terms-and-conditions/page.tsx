import { V2PageHero } from "@/components/v2/PageHero";
import { Reveal } from "@/components/Reveal";
import { getPage } from "@/lib/content";
import { backgrounds } from "@/lib/site";

const page = getPage("terms-and-conditions");
export const metadata = { title: page.title };

export default function LegalV2() {
  return (
    <>
      <V2PageHero title={page.title} image={backgrounds.heroSlides[0]} />
      <section className="bg-paper py-20">
        <Reveal className="container max-w-[900px]">
          <div className="prose-site rounded-[2rem] bg-white p-8 text-[16px] leading-[28px] text-ink/80 shadow-[0_20px_50px_-30px_rgba(8,19,14,.3)] ring-1 ring-ink/5 sm:p-14 [&_strong]:font-display [&_strong]:text-ink" dangerouslySetInnerHTML={{ __html: page.html }} />
        </Reveal>
      </section>
    </>
  );
}

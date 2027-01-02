import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { getPage } from "@/lib/content";

const page = getPage("terms-and-conditions");
export const metadata = { title: page.title };

export default function Legal() {
  return (
    <>
      <PageHero title={page.title} />
      <Reveal className="container max-w-[1180px] pb-20 pt-5">
        <div className="prose-site text-[15px] leading-[25px] text-black" dangerouslySetInnerHTML={{ __html: page.html }} />
      </Reveal>
    </>
  );
}

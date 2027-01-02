import { notFound } from "next/navigation";
import { Reveal } from "@/components/Reveal";
import { V2PageHero } from "@/components/v2/PageHero";
import { getPost, getPosts } from "@/lib/content";

export const dynamicParams = false;
export function generateStaticParams() { return getPosts().map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return { title: getPost((await params).slug)?.title };
}

export default async function PostV2({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  return (
    <>
      <V2PageHero title="" image={post.image} />
      <article className="relative bg-paper pb-24">
        <div className="container -mt-40 max-w-[860px]">
          <Reveal className="relative rounded-[2rem] bg-white p-8 shadow-[0_30px_80px_-40px_rgba(8,19,14,.5)] ring-1 ring-ink/5 sm:p-14">
            <h1 className="font-display text-[30px] font-bold leading-tight tracking-tight text-ink sm:text-[42px]">{post.heading}</h1>
            <div className="mt-6 flex items-center gap-3 border-b border-ink/10 pb-8">
              <span className="h-10 w-1 rounded-full bg-leaf-500" />
              <p className="text-[15px] leading-snug text-ink/60"><span className="font-semibold text-ink">{post.author}</span><br />{post.role}</p>
            </div>
            <div className="prose-site mt-8 text-[17px] leading-[30px] text-ink/80 [&_strong]:font-display [&_strong]:text-ink" dangerouslySetInnerHTML={{ __html: post.html }} />
          </Reveal>
        </div>
      </article>
    </>
  );
}

import { notFound } from "next/navigation";
import { Reveal } from "@/components/Reveal";
import { getPost, getPosts } from "@/lib/content";
import { media } from "@/lib/media";

export const dynamicParams = false;
export function generateStaticParams() { return getPosts().map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug);
  return { title: p?.title };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  return (
    <article className="bg-[#f5f5f5] pb-6 pt-[10px]">
      <div className="mx-auto max-w-[690px] px-5 sm:px-0">
        {post.image && (
          <div className="overflow-hidden">
            <img src={media(post.image)} alt="" className="w-full animate-kenburns object-cover [animation-duration:14s]" />
          </div>
        )}
        <Reveal>
          <h1 className="mt-6 text-[30px] uppercase leading-[1.2] text-black sm:text-[36px]">{post.heading}</h1>
          <h2 className="mt-4 text-[13px] italic leading-[18px] text-[#6b7a99]">{post.author}<br />{post.role}</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="prose-site mt-4 text-[13px] leading-[22px] text-black" dangerouslySetInnerHTML={{ __html: post.html }} />
        </Reveal>
      </div>
    </article>
  );
}

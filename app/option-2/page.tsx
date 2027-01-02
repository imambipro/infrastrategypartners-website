import { V2Hero } from "@/components/v2/Hero";
import { V2Competencies } from "@/components/v2/Competencies";
import { V2Services } from "@/components/v2/Services";
import { V2Testimonials } from "@/components/v2/Testimonials";
import { V2Goals } from "@/components/v2/Goals";
import { V2Blog } from "@/components/v2/Blog";
import { V2Strip } from "@/components/v2/Strip";
import { getPosts } from "@/lib/content";

export default function HomeV2() {
  const posts = getPosts().map(({ slug, title, excerpt, image }) => ({ slug, title, excerpt, image }));
  posts.sort((a) => (a.slug.startsWith("engaging") ? -1 : 1));
  return (
    <>
      <V2Hero />
      <V2Competencies />
      <V2Services />
      <V2Testimonials />
      <V2Goals />
      <V2Blog posts={posts} />
      <V2Strip />
    </>
  );
}

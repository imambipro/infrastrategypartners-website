import { HeroSlider } from "@/components/home/HeroSlider";
import { Competencies } from "@/components/home/Competencies";
import { OurServices } from "@/components/home/OurServices";
import { Testimonials } from "@/components/home/Testimonials";
import { Goals } from "@/components/home/Goals";
import { BlogGrid } from "@/components/home/BlogGrid";
import { QuoteStrip } from "@/components/home/QuoteStrip";
import { getPosts } from "@/lib/content";

export default function Home() {
  const posts = getPosts().map(({ slug, title, excerpt }) => ({ slug, title, excerpt }));
  // Same order as the live site: the PPP article first.
  posts.sort((a) => (a.slug.startsWith("engaging") ? -1 : 1));
  return (
    <>
      <HeroSlider />
      <Competencies />
      <OurServices />
      <Testimonials />
      <Goals />
      <BlogGrid posts={posts} />
      <QuoteStrip />
    </>
  );
}

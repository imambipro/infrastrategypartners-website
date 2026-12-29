import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

const root = path.join(process.cwd(), "content");

export type Post = { slug: string; title: string; heading: string; author: string; role: string; excerpt: string; image: string; html: string };

export function getPosts(): Post[] {
  const dir = path.join(root, "posts");
  return fs.readdirSync(dir).filter((f) => f.endsWith(".md")).sort().map((f) => {
    const { data, content } = matter(fs.readFileSync(path.join(dir, f), "utf8"));
    return { slug: f.replace(/\.md$/, ""), ...(data as Omit<Post, "slug" | "html">), html: marked.parse(content) as string };
  });
}

export function getPost(slug: string) {
  return getPosts().find((p) => p.slug === slug);
}

export function getPage(name: string) {
  const { data, content } = matter(fs.readFileSync(path.join(root, "pages", `${name}.md`), "utf8"));
  return { title: data.title as string, html: marked.parse(content) as string };
}

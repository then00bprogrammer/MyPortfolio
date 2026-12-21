// src/lib/posts.ts
// ─────────────────────────────────────────────────────────────
// Markdown blog engine. Posts live in /content/blog as .md files
// with frontmatter (title, date, description, tags).
// Run `npm run post "My Post Title"` to scaffold a new one.
// ─────────────────────────────────────────────────────────────

import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

const postsDirectory = path.join(process.cwd(), "..", "content", "blog");

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  description: string;
  tags: string[];
  readingTime: string;
};

export type Post = PostMeta & { contentHtml: string };

function readingTime(text: string): string {
  const words = text.trim().split(/\s+/).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} min read`;
}

type PostContent = PostMeta & { content: string };

function parseFile(fileName: string): PostContent {
  const slug = fileName.replace(/\.md$/, "");
  const raw = fs.readFileSync(path.join(postsDirectory, fileName), "utf8");
  const { data, content } = matter(raw);

  const meta: PostMeta = {
    slug,
    title: data.title || slug,
    date: (data.date || new Date().toISOString()).slice(0, 10),
    description: data.description || "",
    tags: Array.isArray(data.tags) ? data.tags : [],
    readingTime: readingTime(content),
  };
  return { ...meta, content };
}

export function getSortedPostMetas(): PostMeta[] {
  if (!fs.existsSync(postsDirectory)) return [];
  return fs
    .readdirSync(postsDirectory)
    .filter((f) => f.endsWith(".md") && f !== "TEMPLATE.md")
    .map(parseFile)
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .map(({ content, ...meta }) => meta) as PostMeta[];
}

export async function getPostBySlug(slug: string): Promise<Post> {
  const { content, ...meta } = parseFile(`${slug}.md`);
  const processed = await remark().use(html).process(content);
  return { ...meta, contentHtml: processed.toString() };
}

export function getAllSlugs(): string[] {
  if (!fs.existsSync(postsDirectory)) return [];
  return fs
    .readdirSync(postsDirectory)
    .filter((f) => f.endsWith(".md") && f !== "TEMPLATE.md")
    .map((f) => f.replace(/\.md$/, ""));
}

import fs from "fs";
import path from "path";

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  coverImage: string;
  excerpt: string;
  tags: string[];
  published: boolean;
  content?: string;
}

const BLOG_INDEX_PATH = path.join(process.cwd(), "content", "blog-index.json");
const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export function getBlogIndex(): BlogPost[] {
  const data = fs.readFileSync(BLOG_INDEX_PATH, "utf-8");
  const posts: BlogPost[] = JSON.parse(data);
  return posts
    .filter((p) => p.published)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getAllBlogPosts(): BlogPost[] {
  const data = fs.readFileSync(BLOG_INDEX_PATH, "utf-8");
  const posts: BlogPost[] = JSON.parse(data);
  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getBlogPost(slug: string): BlogPost | null {
  const filePath = path.join(BLOG_DIR, `${slug}.json`);
  if (!fs.existsSync(filePath)) return null;
  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data);
}

export function saveBlogPost(post: BlogPost): void {
  // Save the full post
  const filePath = path.join(BLOG_DIR, `${post.slug}.json`);
  fs.writeFileSync(filePath, JSON.stringify(post, null, 2), "utf-8");

  // Update the index
  const index = getAllBlogPosts();
  const existingIndex = index.findIndex((p) => p.slug === post.slug);
  const indexEntry: BlogPost = {
    slug: post.slug,
    title: post.title,
    date: post.date,
    coverImage: post.coverImage,
    excerpt: post.excerpt,
    tags: post.tags,
    published: post.published,
  };

  if (existingIndex !== -1) {
    index[existingIndex] = indexEntry;
  } else {
    index.push(indexEntry);
  }

  fs.writeFileSync(BLOG_INDEX_PATH, JSON.stringify(index, null, 2), "utf-8");
}

export function deleteBlogPost(slug: string): void {
  // Remove the post file
  const filePath = path.join(BLOG_DIR, `${slug}.json`);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }

  // Update the index
  const index = getAllBlogPosts().filter((p) => p.slug !== slug);
  fs.writeFileSync(BLOG_INDEX_PATH, JSON.stringify(index, null, 2), "utf-8");
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

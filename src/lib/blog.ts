import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import { blogAuthor } from "@/constants/blog";
import { contentDates } from "@/lib/content-dates";
import { enhanceMarkdownImages } from "@/lib/markdown-images";

export type BlogAuthor = {
  name: string;
  role: string;
  bio: string;
};

export type BlogCover = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  publishedAt: Date;
  formattedDate: string;
  formattedUpdated?: string;
  readingTime: number;
  order: number;
  author: BlogAuthor;
  cover?: BlogCover;
  images: string[];
  contentHtml: string;
};

type BlogFrontmatter = {
  title?: unknown;
  description?: unknown;
  date?: unknown;
  updated?: unknown;
  order?: unknown;
  cover?: unknown;
  coverAlt?: unknown;
  coverWidth?: unknown;
  coverHeight?: unknown;
};

const blogDirectory = path.join(process.cwd(), "content/blog");

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

function requireString(
  value: unknown,
  field: string,
  filename: string,
): string {
  if (typeof value !== "string" || !value.trim()) {
    throw new Error(`Blog post "${filename}" is missing a ${field}.`);
  }

  return value.trim();
}

function requireNumber(
  value: unknown,
  field: string,
  filename: string,
): number {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new Error(`Blog post "${filename}" is missing a valid ${field}.`);
  }

  return value;
}

// Use a standalone image's title as visible text, keeping its alt text intact.
function captionImages(html: string) {
  return html.replace(
    /<p>\s*(<img\s(?:[^">]|"[^"]*")*>)\s*<\/p>/g,
    (_, tag: string) => {
      const title = /\s+title="([^"]*)"/.exec(tag);
      if (!title) return `<figure>${tag}</figure>`;

      const caption = title[1].replaceAll("<", "&lt;");
      return `<figure>${tag.replace(title[0], "")}<figcaption>${caption}</figcaption></figure>`;
    },
  );
}

function estimateReadingTime(content: string) {
  const plainText = content
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`~-]/g, " ");
  const wordCount = plainText.trim().split(/\s+/).filter(Boolean).length;

  return Math.max(1, Math.ceil(wordCount / 220));
}

/*
 * Covers are optional. When a cover is provided, its alt text and intrinsic
 * dimensions are required so the image can render without layout shift.
 */
function parseCover(
  frontmatter: BlogFrontmatter,
  filename: string,
): BlogCover | undefined {
  if (typeof frontmatter.cover !== "string" || !frontmatter.cover.trim()) {
    return undefined;
  }

  return {
    src: frontmatter.cover.trim(),
    alt: requireString(frontmatter.coverAlt, "coverAlt", filename),
    width: requireNumber(frontmatter.coverWidth, "coverWidth", filename),
    height: requireNumber(frontmatter.coverHeight, "coverHeight", filename),
  };
}

async function renderPost(filename: string): Promise<BlogPost> {
  const slug = filename.replace(/\.md$/, "");
  const filePath = path.join(blogDirectory, filename);
  const fileContents = await readFile(filePath, "utf8");
  const { data, content } = matter(fileContents);
  const frontmatter = data as BlogFrontmatter;

  const dates = contentDates(frontmatter, filename);
  const processedContent = await remark().use(html).process(content);
  const cover = parseCover(frontmatter, filename);
  const body = await enhanceMarkdownImages(
    captionImages(processedContent.toString()),
    { sizes: "(min-width: 768px) 712px, calc(100vw - 36px)", eagerFirst: !cover },
  );

  return {
    slug,
    title: requireString(frontmatter.title, "title", filename),
    description: requireString(
      frontmatter.description,
      "description",
      filename,
    ),
    ...dates,
    formattedDate: dateFormatter.format(dates.publishedAt),
    formattedUpdated: dates.updated
      ? dateFormatter.format(new Date(dates.updated))
      : undefined,
    readingTime: estimateReadingTime(content),
    order: requireNumber(frontmatter.order, "order", filename),
    author: blogAuthor,
    cover,
    contentHtml: body.contentHtml,
    images: cover ? [cover.src, ...body.images] : body.images,
  };
}

export async function getPosts(): Promise<BlogPost[]> {
  "use cache";

  const filenames = (await readdir(blogDirectory)).filter((filename) =>
    filename.endsWith(".md"),
  );
  const posts = await Promise.all(filenames.map(renderPost));

  /*
   * Newest first. `order` breaks ties for posts published on the same day,
   * preserving the order used by the previous website.
   */
  return posts.sort(
    (a, b) =>
      b.publishedAt.getTime() - a.publishedAt.getTime() || a.order - b.order,
  );
}

export async function getPost(slug: string) {
  const posts = await getPosts();

  return posts.find((post) => post.slug === slug);
}

export async function getNextPost(slug: string) {
  const posts = await getPosts();

  if (posts.length < 2) return undefined;

  const index = posts.findIndex((post) => post.slug === slug);
  if (index === -1) return undefined;

  return posts[(index + 1) % posts.length];
}

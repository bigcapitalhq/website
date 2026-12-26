import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import { updatesContent } from "@/constants/updates";
import { contentDates } from "@/lib/content-dates";
import { enhanceMarkdownImages, prioritizeFirstImage } from "@/lib/markdown-images";

export type Update = {
  id: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  publishedAt: Date;
  formattedDate: string;
  images: string[];
  contentHtml: string;
};

type UpdateFrontmatter = {
  title: string;
  date?: unknown;
  updated?: unknown;
};

const updatesDirectory = path.join(process.cwd(), "content/updates");

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "2-digit",
  year: "numeric",
  timeZone: "UTC",
});

async function renderUpdate(filename: string): Promise<Update> {
  const id = filename.replace(/\.md$/, "");
  const filePath = path.join(updatesDirectory, filename);
  const fileContents = await readFile(filePath, "utf8");
  const { data, content } = matter(fileContents);
  const frontmatter = data as Partial<UpdateFrontmatter>;

  if (typeof frontmatter.title !== "string" || !frontmatter.title.trim()) {
    throw new Error(`Update "${filename}" is missing a title.`);
  }

  const title = frontmatter.title.trim();
  const dates = contentDates(frontmatter, filename);
  const formattedDate = dateFormatter.format(dates.publishedAt);
  const processedContent = await remark().use(html).process(content);
  const body = await enhanceMarkdownImages(
    processedContent.toString(),
    "(min-width: 624px) 588px, calc(100vw - 36px)",
  );

  return {
    id,
    title,
    description: updatesContent.detail.metadataDescription(formattedDate, title),
    ...dates,
    formattedDate,
    ...body,
  };
}

export async function getUpdates(): Promise<Update[]> {
  "use cache";

  const filenames = (await readdir(updatesDirectory)).filter((filename) =>
    filename.endsWith(".md"),
  );
  const updates = await Promise.all(filenames.map(renderUpdate));

  return updates.sort(
    (a, b) => b.publishedAt.getTime() - a.publishedAt.getTime(),
  );
}

export async function getUpdate(id: string) {
  const updates = await getUpdates();

  const update = updates.find((entry) => entry.id === id);
  if (!update) return;

  // The release title is an h2 in the changelog and an h1 on its own page.
  const contentHtml = update.contentHtml.replace(/<(\/?)h3>/g, "<$1h2>");
  return { ...update, contentHtml: prioritizeFirstImage(contentHtml) };
}

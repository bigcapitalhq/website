import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import { contentDates } from "@/lib/content-dates";
import { enhanceMarkdownImages } from "@/lib/markdown-images";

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
  description: string;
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

  if (
    typeof frontmatter.description !== "string" ||
    !frontmatter.description.trim()
  ) {
    throw new Error(`Update "${filename}" is missing a description.`);
  }

  const dates = contentDates(frontmatter, filename);
  const processedContent = await remark().use(html).process(content);
  const body = await enhanceMarkdownImages(processedContent.toString(), {
    sizes: "(min-width: 624px) 588px, calc(100vw - 36px)",
    eagerFirst: true,
  });

  return {
    id,
    title: frontmatter.title.trim(),
    description: frontmatter.description.trim(),
    ...dates,
    formattedDate: dateFormatter.format(dates.publishedAt),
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

  return updates.find((update) => update.id === id);
}

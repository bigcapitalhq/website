import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StructuredData } from "@/components/structured-data";
import { routes } from "@/constants/links";
import { updatesContent } from "@/constants/updates";
import { createPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";
import { createArticleStructuredData } from "@/lib/structured-data";
import { getUpdate, getUpdates } from "@/lib/updates";
import UpdatesLayout from "../updates-layout";

type UpdatePageProps = {
  params: Promise<{ id: string }>;
};

// Serve the complete static release note before JavaScript runs. The article
// depends on its URL, so navigation can wait for it instead of a shared shell.
export const instant = false;
export const ensureStatic = "navigation";

export async function generateStaticParams() {
  const updates = await getUpdates();

  return updates.map((update) => ({ id: update.id }));
}

export async function generateMetadata({
  params,
}: UpdatePageProps): Promise<Metadata> {
  const { id } = await params;
  const update = await getUpdate(id);

  if (!update) notFound();

  return createPageMetadata({
    title: update.title,
    description: update.description,
    path: `${routes.updates}/${update.id}`,
    type: "article",
    publishedTime: update.publishedAt.toISOString(),
    modifiedTime: update.updated,
    authors: [siteConfig.name],
  });
}

export default async function UpdatePage({ params }: UpdatePageProps) {
  const { id } = await params;
  const update = await getUpdate(id);

  if (!update) notFound();

  return (
    <UpdatesLayout heading="p">
      <article className="flex flex-col items-start gap-6 md:flex-row">
        <StructuredData data={createArticleStructuredData(update)} />
        <div className="flex flex-col text-sm md:sticky md:top-24 md:mt-2.5 md:w-1/4 md:shrink-0">
          <time
            dateTime={update.date}
            className="uppercase tracking-[0.08em] text-white/50"
          >
            {update.formattedDate}
          </time>

          <p className="mt-4">
            <Link
              href={routes.updates}
              prefetch={false}
              className="text-white/50 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {updatesContent.detail.backLabel}
            </Link>
          </p>
        </div>

        <div className="w-full min-w-0 max-w-[588px]">
          <h1 className="mb-[2.65rem] text-[22px] font-semibold leading-snug tracking-[-0.5px] text-white md:text-2xl">
            {update.title}
          </h1>

          <div
            className="changelog-content"
            dangerouslySetInnerHTML={{ __html: update.contentHtml }}
          />
        </div>
      </article>
    </UpdatesLayout>
  );
}

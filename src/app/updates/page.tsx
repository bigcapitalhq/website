import type { Metadata } from "next";
import Link from "next/link";
import { StructuredData } from "@/components/structured-data";
import { routes } from "@/constants/links";
import { updatesContent } from "@/constants/updates";
import { createPageMetadata } from "@/lib/metadata";
import { createUpdatesStructuredData } from "@/lib/structured-data";
import { getUpdates } from "@/lib/updates";

export const metadata: Metadata = createPageMetadata({
  title: updatesContent.metadata.title,
  description: updatesContent.metadata.description,
  path: routes.updates,
});

export default async function UpdatesPage() {
  const updates = await getUpdates();

  return (
    <>
      <StructuredData data={createUpdatesStructuredData(updates)} />
      <header className="border-b border-white/10">
        <div className="container-px pb-10 pt-20 md:px-6 md:pb-12 md:pt-24 lg:px-8">
          <div className="lg:ml-[calc(25%+1.5rem)]">
            <h1 className="text-[32px] font-normal leading-none tracking-[-0.5px] text-white/50 md:text-[40px]">
              {updatesContent.layout.title}
            </h1>

            <p className="mt-3 text-[15px] leading-6 text-white/50">
              {updatesContent.layout.description}
            </p>

            <p className="mt-2 text-[15px] leading-6">
              <a
                href={updatesContent.layout.followHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-normal text-white underline underline-offset-2 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {updatesContent.layout.followLabel}
              </a>
            </p>
          </div>
        </div>
      </header>

      <ol className="divide-y divide-white/10 container-px pb-12 md:px-6 md:pb-14 lg:px-8">
        {updates.map((update) => (
          <li key={update.id}>
            <Link
              href={`${routes.updates}/${update.id}`}
              prefetch={false}
              className="group flex flex-col items-start gap-3 py-8 focus-visible:outline-2 focus-visible:outline-white md:flex-row md:gap-6 md:py-10"
            >
              <time
                dateTime={update.date}
                className="text-sm uppercase tracking-[0.08em] text-white/50 md:mt-2 md:w-1/4 md:shrink-0"
              >
                {update.formattedDate}
              </time>
              <div className="max-w-[588px]">
                <h2 className="text-[22px] font-semibold leading-snug tracking-[-0.5px] text-white decoration-white/25 underline-offset-4 group-hover:underline md:text-2xl">
                  {update.title}
                </h2>
                <p className="mt-3 text-pretty text-[17px] leading-7 text-white/60">
                  {update.description}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </>
  );
}

import { notFound } from "next/navigation";
import { renderOgImage } from "@/lib/og-image";
import { getUpdate, getUpdates } from "@/lib/updates";

export const alt = "Bigcapital product update";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export async function generateStaticParams() {
  const updates = await getUpdates();
  return updates.map(({ id }) => ({ id }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const update = await getUpdate(id);
  if (!update) notFound();

  return renderOgImage({
    eyebrow: "PRODUCT UPDATE",
    title: update.title,
    description: update.description,
    footer: update.formattedDate,
  });
}

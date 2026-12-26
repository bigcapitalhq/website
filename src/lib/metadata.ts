import type { Metadata } from "next";
import { routes } from "@/constants/links";
import { ogImageContent } from "@/constants/og";
import { siteConfig } from "@/lib/site";

type PageMetadataOptions = {
  title?: string;
  description?: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
};

/*
 * Builds page-level metadata without losing the shared Open Graph and Twitter
 * fields. Next.js shallow-merges metadata, so a page that defines `openGraph`
 * replaces the root object entirely; this helper keeps every field together.
 */
export function createPageMetadata({
  title,
  description = siteConfig.description,
  path,
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
}: PageMetadataOptions): Metadata {
  const socialTitle = title
    ? title.includes(siteConfig.name)
      ? title
      : `${title} | ${siteConfig.name}`
    : siteConfig.title;

  return {
    ...(title ? { title: { absolute: socialTitle } } : {}),
    description,
    ...(authors ? { authors: authors.map((name) => ({ name })) } : {}),
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: siteConfig.ogLocale,
      url: path,
      siteName: siteConfig.name,
      title: socialTitle,
      description,
      // Home and article routes have file-based, versioned images. Other
      // pages lose the root image when replacing openGraph. Next also uses
      // this image for Twitter when a page has no dedicated Twitter card.
      ...(type === "website" && path !== routes.home
        ? {
            images: [
              {
                url: "/opengraph-image",
                width: 1200,
                height: 630,
                alt: ogImageContent.alt,
              },
            ],
          }
        : {}),
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      ...(type === "article" && modifiedTime ? { modifiedTime } : {}),
      ...(type === "article" && authors ? { authors } : {}),
    },
    twitter: {
      card: "summary_large_image",
      site: siteConfig.twitterHandle,
      creator: siteConfig.twitterHandle,
      title: socialTitle,
      description,
    },
  };
}

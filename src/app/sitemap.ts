import type { MetadataRoute } from "next";
import { homeContent } from "@/constants/home";
import { routes } from "@/constants/links";
import { getPosts } from "@/lib/blog";
import { siteUrlFor } from "@/lib/site";
import { getUpdates } from "@/lib/updates";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, updates] = await Promise.all([getPosts(), getUpdates()]);

  return [
    {
      url: siteUrlFor(routes.home),
      images: homeContent.showcase.slides.map(({ src }) => siteUrlFor(src)),
    },
    { url: siteUrlFor(routes.pricing) },
    { url: siteUrlFor(routes.about) },
    { url: siteUrlFor(routes.terms) },
    { url: siteUrlFor(routes.privacy) },
    { url: siteUrlFor(routes.blog) },
    ...posts.map((post) => ({
      url: siteUrlFor(`${routes.blog}/${post.slug}`),
      lastModified: post.updated ?? post.date,
      images: post.images.map(siteUrlFor),
    })),
    { url: siteUrlFor(routes.updates) },
    ...updates.map((update) => ({
      url: siteUrlFor(`${routes.updates}/${update.id}`),
      lastModified: update.updated ?? update.date,
      images: update.images.map(siteUrlFor),
    })),
  ];
}

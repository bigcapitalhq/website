import { siteContent } from "@/constants/site";

const DEFAULT_SITE_URL = "https://www.bigcapital.app";

function normalizeSiteUrl(value: string | undefined) {
  const candidate = value?.trim();

  if (!candidate) return DEFAULT_SITE_URL;

  try {
    const url = new URL(candidate);
    if (url.protocol !== "https:" && url.protocol !== "http:") {
      return DEFAULT_SITE_URL;
    }
    // The production edge permanently redirects the apex domain to www.
    if (
      url.hostname === "bigcapital.app" ||
      url.hostname === "www.bigcapital.app"
    ) {
      return DEFAULT_SITE_URL;
    }
    return url.origin;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

const siteUrl = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

export const siteConfig = {
  ...siteContent,
  url: siteUrl,
} as const;

export function siteUrlFor(path: string) {
  return path === "/" ? siteConfig.url : new URL(path, siteConfig.url).href;
}

/*
 * Preview and local deployments should never be indexed. Vercel exposes the
 * deployment environment at build time; elsewhere we fall back to NODE_ENV.
 */
export const isProductionDeployment =
  process.env.VERCEL_ENV === undefined
    ? process.env.NODE_ENV === "production"
    : process.env.VERCEL_ENV === "production";

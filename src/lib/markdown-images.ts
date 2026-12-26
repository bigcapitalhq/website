import { open } from "node:fs/promises";
import path from "node:path";
import { getImageProps } from "next/image";

const publicDirectory = path.resolve(process.cwd(), "public");

async function readPngSize(src: string) {
  if (!src.startsWith("/images/") || !src.endsWith(".png")) return;

  const filePath = path.resolve(publicDirectory, `.${src}`);
  if (!filePath.startsWith(`${publicDirectory}${path.sep}`)) return;

  const file = await open(filePath, "r").catch(() => undefined);
  if (!file) return;

  try {
    // Only the IHDR header is needed, even for a multi-megabyte screenshot.
    const header = Buffer.alloc(24);
    const { bytesRead } = await file.read(header);
    if (bytesRead < 24 || header.toString("ascii", 1, 4) !== "PNG") return;

    return {
      width: header.readUInt32BE(16),
      height: header.readUInt32BE(20),
    };
  } finally {
    await file.close();
  }
}

/**
 * Keep the original URL in remark's sanitized src for crawlers and fallback
 * clients. Browsers can select an optimized variant for the article column.
 */
export async function enhanceMarkdownImages(
  html: string,
  { sizes, eagerFirst }: { sizes: string; eagerFirst: boolean },
) {
  const imagePattern = /<img src="([^"]+)"/g;
  const sources = [
    ...new Set(Array.from(html.matchAll(imagePattern), (match) => match[1])),
  ];
  const attributes = new Map<string, string>();

  await Promise.all(
    sources.map(async (src) => {
      const size = await readPngSize(src);
      if (!size) return;

      const { props } = getImageProps({ src, alt: "", ...size, sizes });
      let attrs = ` width="${size.width}" height="${size.height}"`;
      if (props.srcSet) {
        const srcset = props.srcSet
          .replaceAll("&", "&amp;")
          .replaceAll('"', "&quot;");
        attrs += ` sizes="${sizes}" srcset="${srcset}"`;
      }
      attributes.set(src, attrs);
    }),
  );

  let first = true;
  const contentHtml = html.replace(imagePattern, (_, src: string) => {
    const loading =
      first && eagerFirst
        ? 'loading="eager" fetchpriority="high"'
        : 'loading="lazy"';
    first = false;
    return `<img ${loading} decoding="async"${attributes.get(src) ?? ""} src="${src}"`;
  });

  return { contentHtml, images: sources.filter((src) => attributes.has(src)) };
}

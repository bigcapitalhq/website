// Smoke-test the actual prerendered HTML and metadata from a production build.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const output = ".next/server/app";
const read = (file) => readFileSync(join(output, file), "utf8");
const xml = read("sitemap.xml.body");
const urls = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1]);
assert.ok(urls.length, "Empty sitemap");
const { origin } = new URL(urls[0]);
assert.notEqual(origin, "https://bigcapital.app", "The apex redirects to www");
assert.ok(read("robots.txt.body").includes(`Sitemap: ${origin}/sitemap.xml`));

const paths = new Set(urls.map((url) => new URL(url).pathname));
assert.equal(paths.size, urls.length, "Duplicate sitemap URLs");
const { redirects } = JSON.parse(readFileSync(".next/routes-manifest.json", "utf8"));
const redirectsToPages = new Map(
  redirects
    .filter(({ destination }) => paths.has(destination))
    .map(({ source, destination }) => [source, destination]),
);
const titles = new Set();
const descriptions = new Set();
const linked = new Set();

for (const url of urls) {
  const { pathname } = new URL(url);
  assert.equal(new URL(url).origin, origin, url);
  const html = read(pathname === "/" ? "index.html" : `${pathname}.html`);
  const head = html.split("</head>")[0];
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
  assert.equal(main?.match(/<h1\b/g)?.length, 1, `${url} needs one H1 inside main`);
  assert.ok(head.includes(`rel="canonical" href="${url}"`), `Canonical for ${url}`);
  const meta = Object.fromEntries(
    Array.from(
      head.matchAll(/<meta (?:name|property)="([^"]+)" content="([^"]*)"/g),
      ([, key, value]) => [key, value],
    ),
  );
  assert.doesNotMatch(meta.robots, /noindex/, url);
  assert.equal(meta["og:url"], url);
  const title = head.match(/<title>([^<]+)<\/title>/)?.[1];
  assert.ok(title && !titles.has(title), `Missing or duplicate title on ${url}`);
  titles.add(title);
  assert.ok(meta.description && !descriptions.has(meta.description),
    `Missing or duplicate description on ${url}`);
  descriptions.add(meta.description);

  for (const key of ["og:image", "twitter:image"]) {
    const image = new URL(meta[key]);
    assert.equal(image.origin, origin);
    assert.ok(existsSync(join(output, image.pathname + ".body")), `${key} on ${url}`);
  }

  const entities = Array.from(
    html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g),
    ([, json]) => JSON.parse(json),
  ).flatMap((data) => data["@graph"] ?? data);
  assert.ok(entities.some((item) => item["@type"] === "WebSite"), url);
  if (meta["og:type"] === "article") {
    const article = entities.find((item) => item["@id"] === `${url}#article`);
    assert.equal(article?.url, url);
    assert.ok(meta["article:published_time"]?.startsWith(article.datePublished), url);
    assert.ok(entities.some((item) => item["@type"] === "BreadcrumbList"), url);
  }

  for (const [, href] of html.matchAll(/<a\b[^>]*? href="([^"]+)"/g)) {
    const target = new URL(href, url);
    if (target.origin !== origin || target.pathname === pathname) continue;
    const destination = redirectsToPages.get(target.pathname) ?? target.pathname;
    assert.ok(paths.has(destination) || existsSync(join("public", destination)),
      `Broken or unlisted link from ${url} to ${href}`);
    linked.add(destination);
  }
}

for (const path of paths) assert.ok(linked.has(path), `No internal link to ${path}`);
for (const [, image] of xml.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)) {
  assert.ok(existsSync(join("public", new URL(image).pathname)), image);
}
console.log(`SEO checks passed for ${paths.size} pages.`);

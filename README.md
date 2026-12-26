This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

This project requires Node.js 20.9 or newer. The included `.nvmrc` targets
Node.js 22.

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Site URL and SEO

Set `NEXT_PUBLIC_SITE_URL` to the canonical production origin before deploying,
without a trailing slash:

```bash
NEXT_PUBLIC_SITE_URL=https://www.bigcapital.app
```

This value powers canonical URLs, sharing previews, structured data,
`robots.txt`, and `sitemap.xml`. The default matches the live redirect to
`www.bigcapital.app`. Builds using the old apex domain are normalized to
the same origin. Development and Vercel preview deployments are marked
`noindex`. Outside Vercel, production builds assume an indexable deployment.

Optional search engine verification codes can be supplied with
`NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and
`NEXT_PUBLIC_BING_SITE_VERIFICATION`.

Run `pnpm build && pnpm check:seo` to check production HTML, canonical
URLs, internal links, social images, structured data, and sitemap entries
without starting a server.

Blog posts and product updates use Markdown frontmatter with a unique
`title`, a short `description`, and the original publication `date`.
Use `updated: "YYYY-MM-DD"` for significant revisions. Local PNG screenshots
under `public/images` are included in the image sitemap automatically.

## Header community counts

The header fetches GitHub stars and the approximate total membership of the
Bigcapital Discord server in parallel during prerendering. Each count is cached
for an hour and refreshed in the background. If a request fails, its button
still works and shows “Star” or “Discord”.

Both requests work without credentials. Set `GITHUB_TOKEN` to raise the
GitHub API rate limit from 60 to 5,000 requests per hour.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

import { primaryCta, selfHostedCta } from "@/constants/cta";
import { siteContent } from "@/constants/site";

export const blogAuthor = {
  name: "Ahmed Bouhuolia",
  role: "Founder & CEO",
  bio: "Founder & CEO at Bigcapital. Writing about open-source accounting, product, and company updates.",
} as const;

export const blogContent = {
  metadata: {
    title: "Open-Source Accounting Blog",
    description:
      "Explore open-source accounting with the Bigcapital team, from self-hosting and financial reporting to how Bigcapital compares with QuickBooks.",
  },
  index: {
    title: "Bigcapital Blog",
    description:
      "Notes from our founder on building Bigcapital and choosing open-source accounting software.",
    countLabel: "Posts",
    allPostsLabel: "All posts",
    sortLabel: "Latest first",
    empty: "No posts have been published yet.",
  },
  list: {
    ariaLabel: "Blog posts",
    latestLabel: "Latest",
    readingTimeSuffix: "min read",
  },
  post: {
    eyebrow: "Blog",
    readingTimeSuffix: "min read",
    readNextLabel: "Read next",
    allPostsLabel: "All posts →",
    nextPostLabel: "Next post",
  },
  cta: {
    eyebrow: siteContent.name,
    title: "Put your books on autopilot.",
    description:
      "Automated bookkeeping, real-time reports, and a ledger your team can trust.",
    ctas: {
      primary: primaryCta,
      secondary: selfHostedCta,
    },
  },
  og: {
    alt: "Bigcapital Blog",
    eyebrow: "BLOG",
  },
} as const;

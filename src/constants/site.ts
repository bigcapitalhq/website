import { externalLinks, socialLinks } from "@/constants/links";

export const siteContent = {
  name: "Bigcapital",
  legalName: "Bigcapital Technology, Inc.",
  title: "Bigcapital | AI-Native, Open-Source Accounting Software",
  description:
    "Automate bookkeeping, send invoices, track inventory and reconcile bank transactions with Bigcapital. Use the cloud or self-host for free with Docker.",
  twitterHandle: "@BigcapitalHQ",
  license: externalLinks.license,
  locale: "en",
  ogLocale: "en_US",
  category: "finance",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Web, Docker",
  social: socialLinks,
  keywords: [
    "accounting software",
    "open-source accounting",
    "AI accounting",
    "bookkeeping software",
    "invoicing software",
    "financial reporting",
    "inventory management",
    "self-hosted accounting",
    "cloud accounting",
  ],
} as const;

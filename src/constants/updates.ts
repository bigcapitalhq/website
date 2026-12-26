import { externalLinks } from "@/constants/links";

export const updatesContent = {
  metadata: {
    title: "Accounting Software Updates and Release Notes",
    description:
      "See what’s new in Bigcapital, including bank reconciliation, budgeting, inventory tracking, and invoicing. Explore each release with examples and screenshots.",
  },
  layout: {
    title: "Product updates",
    description: "New Bigcapital features, with examples from the ledger.",
    followLabel: "Follow us on X",
    followHref: externalLinks.communityX,
  },
  detail: {
    backLabel: "← All product updates",
  },
} as const;

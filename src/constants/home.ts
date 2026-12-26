import { primaryCta, selfHostedCta } from "@/constants/cta";

export type Pillar = {
  title: string;
  description: string;
};

// Temporary home page section visibility. Flip to `true` when content is ready.
export const homeSections: { builtForScale: boolean; trustedBy: boolean } = {
  builtForScale: false,
  trustedBy: false,
};

export const homeContent = {
  intro: {
    title: "AI-native, open-source accounting software",
    description:
      "Automate bookkeeping, send invoices, and track expenses and inventory with Bigcapital. Run it in the cloud or on your own server.",
    ctas: {
      primary: primaryCta,
      secondary: selfHostedCta,
    },
  },
  showcase: {
    sectionLabel: "Product showcase",
    carouselLabel: "Product screenshots",
    slides: [
      {
        src: "/images/showcase/showcase-0001.png",
        alt: "Invoices list in Bigcapital showing customer invoices, payment statuses, and due dates.",
      },
      {
        src: "/images/showcase/showcase-0002.png",
        alt: "Profit and loss sheet report comparing account balances across two periods.",
      },
      {
        src: "/images/showcase/showcase-0003.png",
        alt: "Balance sheet report listing asset account balances for Bigcapital, LLC.",
      },
      {
        src: "/images/showcase/showcase-0004.png",
        alt: "Chart of accounts listing account codes, types, currencies, and balances.",
      },
    ],
  },
  trustedBy: {
    title: "Trusted by growing finance teams",
  },
  features: {
    title: "From bank transactions to financial reports",
    description:
      "Match payments to invoices and check your books against your bank statement. Switch between cash and accrual reports to see what you collected and what you earned.",
    guides: [
      { label: "Bank reconciliation", id: "bank-reconciliation" },
      { label: "Cash and accrual reports", id: "cash-and-accrual-accounting" },
      { label: "Budget vs. actual", id: "budgeting" },
    ],
    items: [
      "Sales Invoicing",
      "Customizable Invoices",
      "Financial Reports",
      "Inventory Tracking",
      "Expense Accounting",
      "Multi-currency Accounting",
      "Accounts Receivable",
      "Accounts Payable",
      "Accrual Accounting",
      "Cash Accounting",
      "Sales Tax",
      "Automatic Bank Feeds",
      "Bank Reconciliation",
      "General Ledger",
      "Role-based Access",
      "Multiple Branches",
    ],
  },
  builtForScale: {
    title: "Built for complexity. Ready for scale.",
    pillars: [
      {
        title: "Multi-entity, multi-currency",
        description:
          "Track branches, warehouses, and currencies in a single ledger, with consolidated reports that stay accurate as you expand.",
      },
      {
        title: "Real-time reporting",
        description:
          "Balance sheets, P&L, and cash flow statements update as transactions land, so you never wait for month-end to see where you stand.",
      },
      {
        title: "Automation that grows with you",
        description:
          "Recurring invoices, bank feeds, and approval workflows remove repetitive work without adding headcount.",
      },
    ] satisfies readonly Pillar[],
  },
  faq: {
    title: "Frequently asked questions",
  },
  footerCta: {
    title: "Let's see what Bigcapital can do for your business.",
    cta: primaryCta,
  },
} as const;

import type { PricingIconName } from "@/components/pricing-icon";
import type { CtaLink } from "@/constants/cta";
import { externalLinks } from "@/constants/links";

type Feature = {
  icon: PricingIconName;
  label: string;
  cloudLimit?: number;
};

export type PricingPlan = {
  name: string;
  badge?: string;
  description: string;
  monthlyPrice: number;
  includes?: string;
  features: readonly Feature[];
  cta: CtaLink;
};

const invoiceLimit = 15;

const accountingFeatures: readonly Feature[] = [
  { icon: "invoice", label: "Invoices and bills", cloudLimit: invoiceLimit },
  { icon: "transactions", label: "Expense tracking" },
  { icon: "inventory", label: "Inventory tracking" },
  { icon: "chart", label: "Financial reports" },
  { icon: "building", label: "Bank reconciliation" },
  { icon: "budget", label: "Multi-currency accounting" },
];

const enterpriseFeatures: readonly Feature[] = [
  { icon: "batch", label: "Batch number tracking" },
  { icon: "budget", label: "Budgeting" },
  { icon: "template", label: "Journal templates" },
  { icon: "recurring", label: "Recurring journals" },
  { icon: "workspace", label: "Workspace" },
  { icon: "sso", label: "SAML SSO" },
];

export const pricingContent = {
  metadata: {
    title: "Pricing",
    description:
      "Compare Bigcapital Cloud and self-hosted accounting plans. Try every feature in the cloud or run Bigcapital on your own server for free.",
  },
  title: ["Accounting in the cloud", "or on your server"],
  hostingLabel: "Hosting",
  monthlySuffix: "/mo.",
  cloud: {
    label: "Cloud",
    plans: [
      {
        name: "Free",
        description: "Try Bigcapital with your own invoices and bills.",
        monthlyPrice: 0,
        features: [
          { icon: "features", label: "Try every feature" },
          { icon: "invoice", label: `${invoiceLimit} invoices and bills` },
          { icon: "cloud", label: "Hosted by Bigcapital" },
          { icon: "inventory", label: "Inventory tracking" },
          { icon: "chart", label: "Financial reports" },
        ],
        cta: { label: "Start free", href: externalLinks.signUp },
      },
      {
        name: "Go",
        badge: "Unlimited",
        description: "Manage all your businesses for one monthly price.",
        monthlyPrice: 20,
        includes: "All features included",
        features: [
          { icon: "transactions", label: "Unlimited transactions" },
          { icon: "users", label: "Unlimited users" },
          { icon: "building", label: "Unlimited organizations" },
          { icon: "cloud", label: "Hosted by Bigcapital" },
        ],
        cta: { label: "Choose Go", href: externalLinks.signUp },
      },
    ] satisfies PricingPlan[],
  },
  selfHosted: {
    label: "Self-hosted",
    plans: [
      {
        name: "Community",
        description: "Run Bigcapital on your own server for free.",
        monthlyPrice: 0,
        includes: "All features except Enterprise",
        features: accountingFeatures,
        cta: {
          label: "Install free",
          href: externalLinks.dockerDeployment,
          external: true,
        },
      },
      {
        name: "Enterprise",
        badge: "License",
        description: "Add advanced accounting and access controls to your server.",
        monthlyPrice: 20,
        includes: "Everything in Community, plus",
        features: enterpriseFeatures,
        cta: {
          label: "Contact us",
          href: externalLinks.discord,
          external: true,
        },
      },
    ] satisfies PricingPlan[],
  },
  faqTitle: "Frequently asked questions",
  questions: [
    {
      question: "What’s the difference between Cloud and Self-hosted?",
      answer:
        "With Cloud, Bigcapital handles hosting and you sign in from a browser. With Self-hosted, you install Bigcapital on your own server and manage it yourself.",
    },
    {
      question: "What can I try for free in the cloud?",
      answer: `You can try every feature with ${invoiceLimit} invoices and bills. Go removes the transaction limit and includes unlimited users and organizations.`,
    },
    {
      question: "Do I pay extra for more users or organizations on Go?",
      answer:
        "No. Your monthly Go subscription covers every user and organization you add.",
    },
    {
      question: "Do I need a license to self-host Bigcapital?",
      answer:
        "The Community edition is free to run on your server. You only need a paid license for Enterprise features such as budgeting, recurring journals, and SAML SSO.",
    },
  ],
} as const;

export const comparisonContent = {
  title: "Compare plans",
  search: "Search features",
  placeholder: "Search",
  empty: "No matching features. Try another search.",
  groups: [
    { title: "Accounting", enterprise: false, features: accountingFeatures },
    {
      title: "Enterprise features",
      enterprise: true,
      features: enterpriseFeatures,
    },
  ],
  unlimited: "Unlimited",
  included: "Included",
  excluded: "Not included",
} as const;

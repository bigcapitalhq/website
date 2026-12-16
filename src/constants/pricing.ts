import type { PricingIconName } from "@/components/pricing-icon";
import type { CtaLink } from "@/constants/cta";
import { externalLinks } from "@/constants/links";

type Feature = {
  icon: PricingIconName;
  label: string;
};

export type ComparisonValue = string | number | boolean;

export type ComparisonGroup = {
  title: string;
  features: readonly {
    label: string;
    values: readonly [
      free: ComparisonValue,
      paid: ComparisonValue,
      custom: ComparisonValue,
    ];
  }[];
};

export type PricingPlan = {
  name: string;
  badge?: string;
  description: string;
  monthlyPrice: number | null;
  includes?: string;
  features: readonly Feature[];
  cta: CtaLink;
};

const invoiceLimit = 15;
const included = "Included";
const unlimited = "Unlimited";
const cloudUsage = [included, unlimited, unlimited] as const;
const cloudHosting = { icon: "cloud", label: "Hosted by Bigcapital" } as const;
const invoicesAndBills = { icon: "invoice", label: "Invoices and bills" } as const;

const accountingFeatures: readonly Feature[] = [
  { icon: "transactions", label: "Expense tracking" },
  { icon: "inventory", label: "Inventory tracking" },
  { icon: "chart", label: "Financial reports" },
  { icon: "building", label: "Bank reconciliation" },
  { icon: "budget", label: "Multi-currency accounting" },
];

const communityFeatures = [invoicesAndBills, ...accountingFeatures];

const enterpriseFeatures: readonly Feature[] = [
  { icon: "batch", label: "Batch number tracking" },
  { icon: "budget", label: "Budgeting" },
  { icon: "template", label: "Journal templates" },
  { icon: "recurring", label: "Recurring journals" },
  { icon: "workspace", label: "Workspace" },
  { icon: "sso", label: "SAML SSO" },
];

const customServices: readonly Feature[] = [
  { icon: "transactions", label: "Data migration" },
  { icon: "integration", label: "Custom integrations" },
  { icon: "support", label: "Ongoing support" },
];

const cloudServices: readonly Feature[] = [
  { icon: "users", label: "Team onboarding" },
  ...customServices,
];

const selfHostedServices: readonly Feature[] = [
  { icon: "server", label: "Server setup" },
  ...customServices,
];

const customPlan = {
  name: "Custom",
  monthlyPrice: null,
  includes: "Ask us about",
  cta: {
    label: "Request a quote",
    href: externalLinks.discord,
    external: true,
  },
} as const;

function includedInAll({ label }: Feature) {
  return { label, values: [true, true, true] as const };
}

function serviceComparison(services: readonly Feature[]): ComparisonGroup {
  return {
    title: "Custom services",
    features: services.map(({ label }) => ({
      label,
      values: [false, false, "By quote"],
    })),
  };
}

export const pricingContent = {
  metadata: {
    title: "Pricing",
    description:
      "Compare Bigcapital Cloud and self-hosted accounting plans. Try every feature in the cloud or run Bigcapital on your own server for free.",
  },
  title: ["Accounting in the cloud", "or on your server"],
  hostingLabel: "Hosting",
  monthlySuffix: "/mo.",
  customLabel: "For larger teams",
  billing: {
    priceCommitment: "Plan prices won’t change for the next 12 months.",
    taxes:
      "All prices shown are in USD and exclude value-added tax (VAT), goods and services tax (GST), and other applicable taxes. Taxes are calculated based on your billing address and added to your invoice where required by law.",
    taxLink: {
      label: "Learn more about taxes",
      href: externalLinks.vercelTaxes,
    },
  },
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
          cloudHosting,
          { icon: "inventory", label: "Inventory tracking" },
          { icon: "chart", label: "Financial reports" },
        ],
        cta: { label: "Start free", href: externalLinks.signUp },
      },
      {
        name: "Go",
        badge: unlimited,
        description: "Manage all your businesses for one monthly price.",
        monthlyPrice: 20,
        includes: "All features included",
        features: [
          { icon: "transactions", label: "Unlimited transactions" },
          { icon: "users", label: "Unlimited users" },
          { icon: "building", label: "Unlimited organizations" },
          cloudHosting,
        ],
        cta: { label: "Choose Go", href: externalLinks.signUp },
      },
      {
        ...customPlan,
        description: "All Go features, with optional setup and support for your team.",
        features: cloudServices,
      },
    ] satisfies PricingPlan[],
    comparison: [
      {
        title: "Cloud usage",
        features: [
          {
            label: invoicesAndBills.label,
            values: [invoiceLimit, unlimited, unlimited],
          },
          { label: "Transactions", values: cloudUsage },
          { label: "Users", values: cloudUsage },
          { label: "Organizations", values: cloudUsage },
          includedInAll(cloudHosting),
        ],
      },
      { title: "Accounting", features: accountingFeatures.map(includedInAll) },
      {
        title: "Advanced features",
        features: enterpriseFeatures.map(includedInAll),
      },
      serviceComparison(cloudServices),
    ] satisfies ComparisonGroup[],
  },
  selfHosted: {
    label: "Self-hosted",
    plans: [
      {
        name: "Community",
        description: "Run Bigcapital on your own server for free.",
        monthlyPrice: 0,
        includes: "All features except Enterprise",
        features: communityFeatures,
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
      {
        ...customPlan,
        description: "All Enterprise features, with optional help setting up your server.",
        features: selfHostedServices,
      },
    ] satisfies PricingPlan[],
    comparison: [
      {
        title: "Enterprise features",
        features: enterpriseFeatures.map(({ label }) => ({
          label,
          values: [false, true, true],
        })),
      },
      {
        title: "Self-hosted accounting",
        features: communityFeatures.map(includedInAll),
      },
      serviceComparison(selfHostedServices),
    ] satisfies ComparisonGroup[],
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
    {
      question: "How do I get a quote for a Custom plan?",
      answer:
        "Select “Request a quote” to reach us on Discord. Tell us whether you plan to use Bigcapital Cloud or your own server and which services you need.",
    },
  ],
} as const;

export const comparisonContent = {
  title: "Compare plans",
  search: "Search features",
  placeholder: "Search",
  empty: "No matching features. Try another search.",
  included,
  excluded: "Not included",
} as const;

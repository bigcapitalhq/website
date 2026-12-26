import { externalLinks, routes } from "@/constants/links";

export type FaqEntry = {
  question: string;
  answer: string;
  link?: {
    label: string;
    href: string;
    after?: string;
  };
  secondaryAnswer?: string;
};

/*
 * FAQ content lives here so the rendered list and the FAQPage structured data
 * always stay in sync.
 */
export const faqs = [
  {
    question: "What is Bigcapital?",
    answer:
      "Bigcapital is open-source accounting software built to automate your business's financial processes. It brings invoicing, expenses, inventory, and financial reporting into one workspace, so your books stay accurate and your team can make decisions faster.",
  },
  {
    question: "What can I do with Bigcapital?",
    answer:
      "Create and manage sales and purchase invoices, track inventory and expenses, record multi-currency transactions, invite your accountant, and run financial reports such as balance sheets, profit and loss, and cash flow statements.",
  },
  {
    question: "Can I use Bigcapital as a QuickBooks alternative?",
    answer:
      "Yes. You can invoice customers, track stock, and reconcile bank transactions in the cloud or on your own server. See which reports and workflows to check before",
    link: {
      label: "switching from QuickBooks",
      href: `${routes.blog}/quickbooks-alternative`,
      after: ".",
    },
  },
  {
    question: "Can I invite my accountant or team?",
    answer:
      "Yes. Invite your accountant, bookkeeper, or teammates to your organization and control what they can view and edit with role-based permissions.",
  },
  {
    question: "Does Bigcapital support multiple currencies?",
    answer:
      "Yes. Pay and get paid in different currencies, record manual journals in any currency, and use real-time exchange rates for conversion.",
  },
  {
    question: "How does Bigcapital work for teams?",
    answer:
      "Track branches, warehouses, and currencies in a single ledger with consolidated reporting. Role-based permissions keep every collaborator working in the right area.",
  },
  {
    question: "Do I need to install anything?",
    answer:
      "You can use the cloud version in any modern browser. If you want full control, self-host Bigcapital with Docker by following the",
    link: {
      label: "deployment guide",
      href: externalLinks.dockerDeployment,
      after: ".",
    },
    secondaryAnswer:
      "The self-hosted version runs anywhere Docker is supported, including macOS, Windows, and Linux.",
  },
  {
    question: "Is Bigcapital open source?",
    answer:
      "Yes. Bigcapital is open source under AGPL-3.0. Explore the source, self-host it, or contribute on",
    link: {
      label: "GitHub",
      href: externalLinks.github,
      after: ".",
    },
  },
  {
    question: "Is Bigcapital free?",
    answer:
      "Yes. You can try every feature on the free Cloud plan or self-host the Community edition for free under the AGPL-3.0 license. Enterprise features on your own server require a paid license. Compare",
    link: {
      label: "Cloud and self-hosted plans",
      href: routes.pricing,
      after: ".",
    },
  },
] as const satisfies readonly FaqEntry[];

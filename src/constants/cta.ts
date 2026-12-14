import { externalLinks } from "@/constants/links";

export type CtaLink = {
  label: string;
  href: string;
  external?: boolean;
};

export const primaryCta = {
  label: "Start Bookkeeping",
  href: externalLinks.signUp,
  external: true,
} as const satisfies CtaLink;

export const selfHostedCta = {
  label: "Self-Hosted",
  href: externalLinks.dockerDeployment,
  external: true,
} as const satisfies CtaLink;

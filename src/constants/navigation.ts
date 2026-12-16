import { externalLinks, routes } from "@/constants/links";

export type NavItem = {
  label: string;
  href: string;
};

export type HeaderNavItem = NavItem & {
  prefetch: boolean;
};

export const mainNavigation = [
  { label: "Pricing", href: routes.pricing, prefetch: true },
  { label: "Docs", href: externalLinks.docs, prefetch: false },
  { label: "Blog", href: routes.blog, prefetch: true },
  { label: "Updates", href: routes.updates, prefetch: true },
] as const satisfies readonly HeaderNavItem[];

export const accountActions = {
  signIn: { label: "Sign In", href: externalLinks.signIn },
  signUp: { label: "Sign Up", href: externalLinks.signUp },
} as const satisfies Record<string, NavItem>;

export const navigationLabels = {
  home: "Bigcapital home",
  main: "Main navigation",
  mobile: "Mobile navigation",
  openMenu: "Open menu",
  closeMenu: "Close menu",
} as const;

export const routes = {
  home: "/",
  features: "/features",
  pricing: "/pricing",
  blog: "/blog",
  updates: "/updates",
  about: "/about",
  terms: "/legal/terms-of-use",
  privacy: "/legal/privacy-policy",
} as const;

const appUrl = "https://app.bigcapital.app";

export const githubRepository = "bigcapitalhq/bigcapital";
export const discordInviteCode = "c8nPBJafeb";

export const socialLinks = {
  x: "https://twitter.com/BigcapitalHQ",
  linkedin: "https://www.linkedin.com/company/bigcapital-technology",
  github: "https://github.com/bigcapitalhq",
} as const;

export const externalLinks = {
  signIn: `${appUrl}/auth/login`,
  signUp: `${appUrl}/auth/register`,
  licensingPortal: "https://license.bigcapital.app",
  docs: "https://docs.bigcapital.app",
  apiReference: "https://docs.bigcapital.app/api-reference/introduction",
  dockerDeployment: "https://docs.bigcapital.app/deployment/docker",
  vercelTaxes: "https://vercel.com/docs/pricing/taxes",
  github: `https://github.com/${githubRepository}`,
  roadmap: "https://github.com/bigcapitalhq/bigcapital/milestones",
  security: "https://github.com/bigcapitalhq/bigcapital/security",
  license: "https://github.com/bigcapitalhq/bigcapital/blob/develop/LICENSE",
  discord: `https://discord.gg/${discordInviteCode}`,
  status: "https://bigcapital.statuspage.io",
  ossFriends: "https://bigcapital.app/oss-friends",
  communityX: "https://twitter.com/bigcapitalhq",
} as const;

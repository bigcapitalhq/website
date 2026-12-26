import { blogContent } from "@/constants/blog";
import { faqs, type FaqEntry } from "@/constants/faqs";
import { homeContent } from "@/constants/home";
import { externalLinks, routes } from "@/constants/links";
import { pricingContent } from "@/constants/pricing";
import { updatesContent } from "@/constants/updates";
import type { BlogPost } from "@/lib/blog";
import { siteConfig, siteUrlFor } from "@/lib/site";
import type { Update } from "@/lib/updates";

const organizationId = siteUrlFor("/#organization");
const websiteId = siteUrlFor("/#website");
const softwareId = siteUrlFor("/#software");
const webpageId = siteUrlFor("/#webpage");
const blogUrl = siteUrlFor(routes.blog);
const updatesUrl = siteUrlFor(routes.updates);
const pricingUrl = siteUrlFor(routes.pricing);

const organization = {
  "@type": "Organization",
  "@id": organizationId,
  name: siteConfig.name,
  legalName: siteConfig.legalName,
  url: siteConfig.url,
  logo: siteUrlFor("/icon-512.png"),
  sameAs: [
    siteConfig.social.x,
    siteConfig.social.linkedin,
    siteConfig.social.github,
  ],
};

const website = {
  "@type": "WebSite",
  "@id": websiteId,
  url: siteConfig.url,
  name: siteConfig.name,
  description: siteConfig.description,
  inLanguage: siteConfig.locale,
  publisher: { "@id": organizationId },
};

const softwareApplication = {
  "@type": "SoftwareApplication",
  "@id": softwareId,
  name: siteConfig.name,
  applicationCategory: siteConfig.applicationCategory,
  operatingSystem: siteConfig.operatingSystem,
  description: siteConfig.description,
  url: siteConfig.url,
  isAccessibleForFree: true,
  license: siteConfig.license,
  sameAs: [externalLinks.github],
  publisher: { "@id": organizationId },
};

export const siteStructuredData = {
  "@context": "https://schema.org",
  "@graph": [organization, website],
};

function faqAnswerText(faq: FaqEntry) {
  const primary = faq.link
    ? `${faq.answer} ${faq.link.label}${faq.link.after ?? ""}`
    : faq.answer;

  return faq.secondaryAnswer ? `${primary} ${faq.secondaryAnswer}` : primary;
}

function faqPage(pageUrl: string, entries: readonly FaqEntry[]) {
  return {
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    isPartOf: { "@id": `${pageUrl}#webpage` },
    inLanguage: siteConfig.locale,
    mainEntity: entries.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faqAnswerText(faq) },
    })),
  };
}

// Quote-only plans have no advertised price and must not appear as free.
const offers = [pricingContent.cloud, pricingContent.selfHosted].flatMap(
  ({ label, plans }) =>
    plans.filter((plan) => plan.monthlyPrice !== null).map((plan) => ({
      "@type": "Offer",
      name: `${label} ${plan.name}`,
      description: plan.description,
      url: pricingUrl,
      price: plan.monthlyPrice,
      priceCurrency: "USD",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: plan.monthlyPrice,
        priceCurrency: "USD",
        billingDuration: "P1M",
        ...("billingUnit" in plan ? { unitText: plan.billingUnit } : {}),
      },
    })),
);

export const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": webpageId,
      url: siteConfig.url,
      name: siteConfig.title,
      description: siteConfig.description,
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": softwareId },
      inLanguage: siteConfig.locale,
    },
    {
      ...softwareApplication,
      screenshot: homeContent.showcase.slides.map(({ src }) => siteUrlFor(src)),
      featureList: homeContent.features.items,
      offers: offers.filter((offer) => offer.price === 0),
    },
    faqPage(`${siteConfig.url}/`, faqs),
  ],
};

export const pricingStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${pricingUrl}#webpage`,
      name: pricingContent.metadata.title,
      description: pricingContent.metadata.description,
      url: pricingUrl,
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": softwareId },
    },
    { ...softwareApplication, offers },
    faqPage(pricingUrl, pricingContent.questions),
  ],
};

function blogAuthor(post: BlogPost) {
  return {
    "@type": "Person",
    name: post.author.name,
    jobTitle: post.author.role,
    worksFor: { "@id": organizationId },
  };
}

export function createBlogStructuredData(posts: readonly BlogPost[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${blogUrl}#blog`,
    name: blogContent.structuredData.name,
    description: blogContent.structuredData.description,
    url: blogUrl,
    inLanguage: siteConfig.locale,
    isPartOf: { "@id": websiteId },
    publisher: { "@id": organizationId },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      "@id": `${blogUrl}/${post.slug}#article`,
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      dateModified: post.updated,
      url: `${blogUrl}/${post.slug}`,
      author: blogAuthor(post),
    })),
  };
}

export function createUpdatesStructuredData(updates: readonly Update[]) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${updatesUrl}#updates`,
    url: updatesUrl,
    name: updatesContent.layout.title,
    description: updatesContent.metadata.description,
    inLanguage: siteConfig.locale,
    isPartOf: { "@id": websiteId },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: updates.map((update, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: update.title,
        url: `${updatesUrl}/${update.id}`,
      })),
    },
  };
}

export function createArticleStructuredData(article: BlogPost | Update) {
  const isPost = "slug" in article;
  const sectionUrl = isPost ? blogUrl : updatesUrl;
  const section = isPost
    ? blogContent.structuredData.breadcrumbs.blog
    : updatesContent.layout.title;
  const url = `${sectionUrl}/${isPost ? article.slug : article.id}`;
  const breadcrumbs = [
    { name: blogContent.structuredData.breadcrumbs.home, item: siteConfig.url },
    { name: section, item: sectionUrl },
    { name: article.title, item: url },
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": isPost ? "BlogPosting" : "Article",
        "@id": `${url}#article`,
        url,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        isPartOf: { "@id": isPost ? `${blogUrl}#blog` : `${updatesUrl}#updates` },
        headline: article.title,
        description: article.description,
        articleSection: section,
        image: article.images.length
          ? article.images.map(siteUrlFor)
          : [`${url}/opengraph-image`],
        datePublished: article.date,
        dateModified: article.updated,
        inLanguage: siteConfig.locale,
        author: isPost ? blogAuthor(article) : { "@id": organizationId },
        publisher: { "@id": organizationId },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumbs`,
        itemListElement: breadcrumbs.map((entry, index) => ({
          "@type": "ListItem",
          position: index + 1,
          ...entry,
        })),
      },
    ],
  };
}

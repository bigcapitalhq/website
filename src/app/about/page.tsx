import type { Metadata } from "next";
import Link from "next/link";
import { StructuredData } from "@/components/structured-data";
import { blogAuthor } from "@/constants/blog";
import { externalLinks, routes } from "@/constants/links";
import { createPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

const title = "About Bigcapital";
const description =
  "Learn why we built Bigcapital, how to run our open-source accounting software in the cloud or on your own server, and how to contribute.";
const url = `${siteConfig.url}${routes.about}`;

export const metadata: Metadata = createPageMetadata({
  title,
  description,
  path: routes.about,
});

const aboutPage = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": `${url}#webpage`,
  url,
  name: title,
  description,
  inLanguage: siteConfig.locale,
  isPartOf: { "@id": `${siteConfig.url}/#website` },
  mainEntity: { "@id": `${siteConfig.url}/#organization` },
};

export default function AboutPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex-1 border-b border-white/10 focus:outline-none"
    >
      <StructuredData data={aboutPage} />
      <div className="mx-auto w-full max-w-[760px] container-px pt-14 pb-20 md:px-6 md:pt-20">
        <header className="border-b border-white/10 pb-8">
          <h1 className="text-balance text-[32px] font-semibold leading-[1.05] tracking-tighter text-white md:text-[44px]">
            {title}
          </h1>
          <p className="mt-4 text-pretty text-[18px] leading-8 text-white/60 md:text-[20px]">
            We build open-source accounting software for business owners,
            bookkeepers, and accountants.
          </p>
        </header>

        <div className="article-content mt-8">
          <p>
            We started Bigcapital to help people spend less time entering
            transactions and more time understanding their finances. Our founder
            and CEO, {blogAuthor.name}, shared that vision in our{" "}
            <Link href={`${routes.blog}/announcing-bigcapital`}>
              May 2024 launch announcement
            </Link>
            .
          </p>
          <p>
            For example, if you’ve already recorded a customer payment,
            Bigcapital can suggest a match when the deposit appears in your
            bank feed. You review the match, then{" "}
            <Link href={`${routes.updates}/bank-reconciliation`}>
              reconcile your books with your bank statement
            </Link>
            .
          </p>

          <h2>Where your books live</h2>
          <p>
            With Bigcapital Cloud, we handle hosting and updates. If you prefer
            to run your own server, you can{" "}
            <a href={externalLinks.dockerDeployment}>
              install the free Community edition with Docker
            </a>
            . <Link href={routes.pricing}>Compare plans and features</Link> to
            see what each edition includes.
          </p>

          <h2>Get involved</h2>
          <p>
            You can explore the source code, report issues, and contribute
            changes on <a href={externalLinks.github}>GitHub</a>. To ask a
            question or tell us how you use Bigcapital,{" "}
            <a href={externalLinks.discord}>join our Discord community</a>.
          </p>
        </div>
      </div>
    </main>
  );
}

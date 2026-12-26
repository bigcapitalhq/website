import type { Metadata } from "next";
import { PricingIcon } from "@/components/pricing-icon";
import { ScrollReveal } from "@/components/scroll-reveal";
import { StructuredData } from "@/components/structured-data";
import { routes } from "@/constants/links";
import { pricingContent, type PricingPlan } from "@/constants/pricing";
import { createPageMetadata } from "@/lib/metadata";
import { pricingStructuredData } from "@/lib/structured-data";
import { FeatureComparison } from "./feature-comparison";

export const metadata: Metadata = createPageMetadata({
  ...pricingContent.metadata,
  path: routes.pricing,
});

const hostingOptions = [
  {
    id: "cloud",
    icon: "cloud",
    content: pricingContent.cloud,
    visibility: "group-has-[#self-hosted:checked]:hidden",
  },
  {
    id: "self-hosted",
    icon: "server",
    content: pricingContent.selfHosted,
    visibility: "hidden group-has-[#self-hosted:checked]:block",
  },
] as const;

export default function PricingPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="group flex-1 container-px border-b border-white/10 py-12 focus:outline-none md:px-6 md:py-20 lg:px-8 lg:py-24"
    >
      <StructuredData data={pricingStructuredData} />
      <div className="mb-10 flex flex-col items-start gap-7 sm:flex-row sm:items-end sm:justify-between sm:gap-4 lg:mb-16">
        <h1 className="text-[clamp(26px,8.3vw,40px)] leading-[1.05] font-medium tracking-[-0.06em] text-white/50 sm:text-[max(35px,5.2vw)] lg:text-[58px] lg:leading-[54px]">
          {pricingContent.title[0]}
          <br />
          {pricingContent.title[1]}
        </h1>
        <fieldset className="flex shrink-0 gap-0.5 rounded-full border border-white/15 p-1 text-sm">
          <legend className="sr-only">{pricingContent.hostingLabel}</legend>
          {hostingOptions.map(({ id, content, icon }) => (
            <label
              key={id}
              className="flex h-9 cursor-pointer items-center gap-2 rounded-full px-3.5 font-medium text-white/70 transition-colors hover:text-white has-checked:bg-[#2f3036] has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-white"
            >
              <input
                id={id}
                name="hosting"
                type="radio"
                value={id}
                defaultChecked={id === "cloud"}
                className="sr-only"
              />
              <PricingIcon name={icon} />
              {content.label}
            </label>
          ))}
        </fieldset>
      </div>

      {hostingOptions.map(({ id, content, visibility }) => (
        <div key={id} className={visibility}>
          <section
            aria-label={content.label}
            className="grid divide-y divide-white/10 rounded-xs border border-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0"
          >
            {content.plans.map((plan) => (
              <PlanCard key={plan.name} plan={plan} />
            ))}
          </section>
        </div>
      ))}

      <PricingNotice />

      {hostingOptions.map(({ id, content, visibility }) => (
        <div key={id} className={visibility}>
          <FeatureComparison
            planNames={content.plans.map((plan) => plan.name)}
            groups={content.comparison}
          />
        </div>
      ))}
      <PricingFaq />
    </main>
  );
}

function PricingNotice() {
  const { priceCommitment, taxes, taxLink } = pricingContent.billing;

  return (
    <ScrollReveal className="mx-auto mt-6 max-w-3xl text-center text-[13px] leading-5 text-balance text-white/65">
      <p className="mb-1 font-medium text-white/90">{priceCommitment}</p>
      <p>
        {taxes}{" "}
        <a
          href={taxLink.href}
          target="_blank"
          rel="noopener noreferrer"
          className="whitespace-nowrap text-white/85 underline underline-offset-2 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {taxLink.label}
        </a>
      </p>
    </ScrollReveal>
  );
}

function PlanPrice({ plan }: { plan: PricingPlan }) {
  const { name, badge, monthlyPrice } = plan;
  const labelClass = "text-sm font-medium text-white";
  const priceClass =
    "mt-4 flex items-baseline gap-x-2 gap-y-1 text-[30px] leading-none font-medium tracking-[-0.06em] text-white sm:text-[36px] sm:max-lg:flex-wrap md:text-[42px] lg:text-[52px]";

  if (monthlyPrice === null) {
    return (
      <>
        <p className={labelClass}>{pricingContent.customLabel}</p>
        <h2 className={priceClass}>{name}</h2>
      </>
    );
  }

  return (
    <>
      <div className="flex items-center gap-2">
        <h2 className={labelClass}>{name}</h2>
        {badge ? (
          <span className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] leading-4 font-medium">
            {badge}
          </span>
        ) : null}
      </div>
      <p className={`${priceClass} tabular-nums`}>
        ${monthlyPrice}
        <span className="font-mono text-sm font-normal tracking-normal text-pretty text-white/65">
          {plan.billingUnit}{pricingContent.monthlySuffix}
        </span>
      </p>
    </>
  );
}

function PlanCard({ plan }: { plan: PricingPlan }) {
  const { monthlyPrice, description, includes, features, cta } = plan;
  const highlighted = monthlyPrice !== null && monthlyPrice > 0;

  return (
    <ScrollReveal
      as="article"
      className={`grid grid-rows-[auto_1fr_auto] p-6 sm:row-span-3 sm:grid-rows-subgrid sm:px-4 md:px-5 lg:p-5 ${highlighted ? "bg-white/[0.015]" : ""}`}
    >
      <div className="border-b border-white/10 pb-6">
        <PlanPrice plan={plan} />
        <p className="mt-5 max-w-[34ch] text-base leading-6 text-pretty text-white/70">
          {description}
        </p>
      </div>
      <div className="pt-6 pb-8 text-sm">
        {includes ? <p className="mb-3 text-white/65">{includes}</p> : null}
        <ul className="space-y-3 text-[15px] leading-5">
          {features.map(({ label, icon }) => (
            <li key={label} className="flex items-start gap-2.5">
              <PricingIcon name={icon} className="mt-0.5 size-4 shrink-0" />
              {label}
            </li>
          ))}
        </ul>
      </div>
      <a
        href={cta.href}
        target={cta.external ? "_blank" : undefined}
        rel={cta.external ? "noopener noreferrer" : undefined}
        className={`inline-flex min-h-10 min-w-[140px] items-center justify-center justify-self-start rounded-full px-5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
          highlighted
            ? "bg-white text-background hover:bg-white/85"
            : "border border-white/15 bg-white/[0.03] text-white hover:bg-white/[0.08]"
        }`}
      >
        {cta.label}
      </a>
    </ScrollReveal>
  );
}

function PricingFaq() {
  return (
    <section
      id="faq"
      aria-labelledby="pricing-faq"
      className="mt-20 grid items-start gap-8 border-t border-white/10 pt-12 lg:mt-28 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:pt-16"
    >
      <ScrollReveal>
        <h2
          id="pricing-faq"
          className="text-3xl leading-[1.08] font-medium tracking-tighter text-balance text-white lg:text-[44px]"
        >
          {pricingContent.faqTitle}
        </h2>
      </ScrollReveal>
      <div className="divide-y divide-white/10 border-y border-white/10">
        {pricingContent.questions.map(({ question, answer }, index) => (
          <ScrollReveal
            as="details"
            key={question}
            className="group/question"
            delay={Math.min(index * 60, 240)}
          >
            <summary className="flex cursor-pointer list-none items-center gap-4 py-5 text-[15px] font-medium focus-visible:outline-2 focus-visible:outline-white [&::-webkit-details-marker]:hidden">
              <span aria-hidden="true" className="font-mono text-xs text-white/55">
                {String(index + 1).padStart(2, "0")}
              </span>
              {question}
              <svg
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                className="ml-auto size-4 shrink-0 text-white/65 transition-transform duration-200 group-open/question:rotate-45 motion-reduce:transition-none"
              >
                <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </summary>
            <p className="px-8 pb-5 text-sm leading-6 text-white/70">{answer}</p>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

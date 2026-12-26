import { ScrollReveal } from "@/components/scroll-reveal";
import { faqs, type FaqEntry } from "@/constants/faqs";
import { homeContent } from "@/constants/home";

export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="relative isolate py-20 md:py-[100px]"
    >
      <div className="mx-auto w-full max-w-180 container-px md:px-6">
        <ScrollReveal>
          <h2
            id="faq-title"
            className="text-balance text-2xl font-[470] leading-snug tracking-tight text-white md:text-3xl"
          >
            {homeContent.faq.title}
          </h2>
        </ScrollReveal>

        <div className="mt-8 divide-y divide-white/[0.09]">
          {faqs.map((faq, index) => (
            <FaqItem key={faq.question} faq={faq} index={index} />
          ))}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 h-px w-screen -translate-x-1/2 bg-white/10"
      />
    </section>
  );
}

function FaqAnswer({ faq }: { faq: FaqEntry }) {
  const external = faq.link?.href.startsWith("https:");
  return (
    <>
      <p>
        {faq.answer}
        {faq.link ? (
          <>
            {" "}
            <a
              href={faq.link.href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
            >
              {faq.link.label}
            </a>
            {faq.link.after}
          </>
        ) : null}
      </p>

      {faq.secondaryAnswer ? <p>{faq.secondaryAnswer}</p> : null}
    </>
  );
}

function FaqItem({ faq, index }: { faq: FaqEntry; index: number }) {
  return (
    <ScrollReveal delay={Math.min(index * 60, 240)}>
      <details name="faq" className="faq-item group">
        <summary className="flex w-full cursor-pointer select-none list-none items-center justify-between py-5 text-left text-sm font-[470] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white [&::-webkit-details-marker]:hidden">
          {faq.question}
          <svg
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            className="size-4 shrink-0 text-[oklch(66%_0_0)] transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
          >
            <path
              d="M8 3v10M3 8h10"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </summary>

        <div className="pb-5">
          <div className="faq-answer">
            <FaqAnswer faq={faq} />
          </div>
        </div>
      </details>
    </ScrollReveal>
  );
}

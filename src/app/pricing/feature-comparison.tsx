import { PricingIcon } from "@/components/pricing-icon";
import { ScrollReveal } from "@/components/scroll-reveal";
import {
  comparisonContent as labels,
  type ComparisonGroup,
  type ComparisonValue,
} from "@/constants/pricing";

interface FeatureComparisonProps {
  planNames: readonly string[];
  groups: readonly ComparisonGroup[];
}

function PlanValue({ value }: { value: ComparisonValue }) {
  if (typeof value !== "boolean") return value;

  return value ? (
    <>
      <span className="sr-only">{labels.included}</span>
      <PricingIcon name="check" className="mx-auto size-5" />
    </>
  ) : (
    <>
      <span className="sr-only">{labels.excluded}</span>
      <span aria-hidden="true">—</span>
    </>
  );
}

export function FeatureComparison({
  planNames,
  groups,
}: FeatureComparisonProps) {
  const columnCount = planNames.length + 1;

  return (
    <table className="mt-16 w-full table-fixed border-collapse text-center text-sm text-white/70 max-[28rem]:block max-[28rem]:[&_tbody]:block lg:mt-24">
      <caption className="sr-only">{labels.title}</caption>
      <ScrollReveal
        as="thead"
        className="sticky top-[72px] z-10 bg-background max-[28rem]:block"
      >
        <tr className="border-b border-white/10 max-[28rem]:grid max-[28rem]:grid-cols-3">
          <th
            scope="col"
            aria-label={labels.features}
            className="max-[28rem]:sr-only min-[28rem]:w-[36%] sm:w-2/5"
          />
          {planNames.map((name) => (
            <th
              key={name}
              scope="col"
              className="py-4 text-sm font-medium tracking-tight text-white/50 sm:text-xl lg:text-2xl"
            >
              {name}
            </th>
          ))}
        </tr>
      </ScrollReveal>
      {groups.map(({ title, features }) => (
        <ScrollReveal as="tbody" key={title}>
          <tr className="border-t border-white/10 max-[28rem]:block">
            <th
              scope="rowgroup"
              colSpan={columnCount}
              className="py-5 text-left text-lg font-medium tracking-tight text-white max-[28rem]:block sm:text-xl"
            >
              {title}
            </th>
          </tr>
          {features.map(({ label, values }) => (
            <tr
              key={label}
              className="max-[28rem]:grid max-[28rem]:grid-cols-3 max-[28rem]:gap-y-2 max-[28rem]:border-b max-[28rem]:border-white/5 max-[28rem]:py-3.5"
            >
              <th
                scope="row"
                className="col-span-full text-[15px] leading-5 font-normal max-[28rem]:text-white min-[28rem]:py-3.5 min-[28rem]:pr-2 min-[28rem]:text-left"
              >
                {label}
              </th>
              {values.map((value, index) => (
                <td key={planNames[index]} className="max-[28rem]:self-center">
                  <PlanValue value={value} />
                </td>
              ))}
            </tr>
          ))}
        </ScrollReveal>
      ))}
    </table>
  );
}

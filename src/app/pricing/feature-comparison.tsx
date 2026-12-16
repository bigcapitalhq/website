"use client";

import { useState } from "react";
import { PricingIcon } from "@/components/pricing-icon";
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
      <PricingIcon name="check" className="mx-auto size-4" />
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
  const [query, setQuery] = useState("");
  const columnCount = planNames.length + 1;
  const search = query.trim().toLowerCase();
  const visibleGroups = groups
    .map((group) => ({
      ...group,
      features: group.features.filter((feature) =>
        `${group.title} ${feature.label}`.toLowerCase().includes(search),
      ),
    }))
    .filter((group) => group.features.length);

  return (
    <table className="mt-16 w-full table-fixed border-collapse text-center text-sm text-white/70 max-[28rem]:block max-[28rem]:[&_tbody]:block lg:mt-24">
      <caption className="sr-only">{labels.title}</caption>
      <thead className="sticky top-[72px] z-10 bg-background max-[28rem]:block">
        <tr className="border-b border-white/10 max-[28rem]:grid max-[28rem]:grid-cols-3 max-[28rem]:pb-3">
          <th
            scope="col"
            className="col-span-full py-4 text-left font-normal min-[28rem]:w-[36%] min-[28rem]:pr-2 sm:w-2/5"
          >
            <label className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.02] px-3 focus-within:border-white/65 min-[28rem]:max-w-xs">
              <PricingIcon
                name="search"
                className="size-4 shrink-0 text-white/55"
              />
              <input
                type="search"
                aria-label={labels.search}
                placeholder={labels.placeholder}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="h-9 w-full min-w-0 bg-transparent text-base text-white outline-none placeholder:text-white/55 sm:text-sm"
              />
            </label>
          </th>
          {planNames.map((name) => (
            <th
              key={name}
              scope="col"
              className="text-sm font-medium tracking-tight text-white sm:text-xl lg:text-2xl"
            >
              {name}
            </th>
          ))}
        </tr>
      </thead>
      {visibleGroups.map(({ title, features }) => (
        <tbody key={title}>
          <tr className="border-y border-white/10 max-[28rem]:block">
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
              className="hover:bg-white/[0.03] max-[28rem]:grid max-[28rem]:grid-cols-3 max-[28rem]:gap-y-2 max-[28rem]:border-b max-[28rem]:border-white/5 max-[28rem]:py-3.5"
            >
              <th
                scope="row"
                className="col-span-full font-normal max-[28rem]:text-white min-[28rem]:py-3.5 min-[28rem]:pr-2 min-[28rem]:text-left"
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
        </tbody>
      ))}
      {!visibleGroups.length ? (
        <tbody>
          <tr className="max-[28rem]:block">
            <td colSpan={columnCount} className="py-10 max-[28rem]:block">
              <span role="status">{labels.empty}</span>
            </td>
          </tr>
        </tbody>
      ) : null}
    </table>
  );
}

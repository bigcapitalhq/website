"use client";

import { useState } from "react";
import { PricingIcon } from "@/components/pricing-icon";
import { comparisonContent as labels } from "@/constants/pricing";

interface FeatureComparisonProps {
  planNames: readonly string[];
  selfHosted: boolean;
}

function Availability({ included }: { included: boolean }) {
  return included ? (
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
  selfHosted,
}: FeatureComparisonProps) {
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const groups = labels.groups
    .map((group) => ({
      ...group,
      features: group.features.filter((feature) =>
        `${group.title} ${feature.label}`.toLowerCase().includes(search),
      ),
    }))
    .filter((group) => group.features.length);

  return (
    <table className="mt-16 w-full table-fixed border-collapse text-center text-sm text-white/70 lg:mt-24">
      <caption className="sr-only">{labels.title}</caption>
      <thead className="sticky top-[72px] z-10 bg-background">
        <tr className="border-b border-white/10">
          <th scope="col" className="w-[40%] py-4 pr-2 text-left font-normal">
            <label className="flex max-w-xs items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.02] px-2.5 focus-within:border-white/65 sm:gap-2 sm:px-3">
              <PricingIcon
                name="search"
                className="hidden size-4 shrink-0 text-white/55 min-[380px]:block"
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
      {groups.map(({ title, features, enterprise }) => (
        <tbody key={title}>
          <tr className="border-y border-white/10">
            <th
              scope="rowgroup"
              colSpan={3}
              className="py-5 text-left text-lg font-medium tracking-tight text-white sm:text-xl"
            >
              {title}
            </th>
          </tr>
          {features.map((feature) => {
            const limit = selfHosted ? undefined : feature.cloudLimit;
            return (
              <tr key={feature.label} className="hover:bg-white/[0.03]">
                <th scope="row" className="py-3.5 pr-2 text-left font-normal">
                  {feature.label}
                </th>
                <td>
                  {limit ?? <Availability included={!selfHosted || !enterprise} />}
                </td>
                <td>
                  {limit !== undefined ? labels.unlimited : <Availability included />}
                </td>
              </tr>
            );
          })}
        </tbody>
      ))}
      {!groups.length ? (
        <tbody>
          <tr>
            <td colSpan={3} className="py-10">
              <span role="status">{labels.empty}</span>
            </td>
          </tr>
        </tbody>
      ) : null}
    </table>
  );
}

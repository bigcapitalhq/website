const paths = {
  cloud:
    "M4.5 13a3.5 3.5 0 0 1-.6-6.95 4.5 4.5 0 0 1 8.8.55A3.25 3.25 0 0 1 12 13Z",
  server:
    "M2.5 1.75h11q1 0 1 1v3q0 1-1 1h-11q-1 0-1-1v-3q0-1 1-1Zm0 7.5h11q1 0 1 1v3q0 1-1 1h-11q-1 0-1-1v-3q0-1 1-1ZM4 4.25h.5M4 11.75h.5",
  invoice:
    "M3 1.5h10v13L10.5 13 8 14.5 5.5 13 3 14.5ZM5.5 5h5m-5 3h3",
  chart: "M1.5 1.5v13h13M5 11V7m4 4V3m4 8V5",
  inventory: "M8 1 14.5 4.5v7L8 15l-6.5-3.5v-7ZM1.5 4.5 8 8l6.5-3.5M8 8v7M5 3l6 3.25",
  transactions: "M2 5h12l-3-3m3 9H2l3 3",
  users:
    "M8.5 4.5a2.75 2.75 0 1 1-5.5 0 2.75 2.75 0 1 1 5.5 0ZM1 14a4.75 4.75 0 0 1 9.5 0m.5-12a2.75 2.75 0 0 1 0 5.2m1 2.4a4.75 4.75 0 0 1 3 4.4",
  building: "M2 14.5v-13h8v13m0-9h4v9m-13 0h14M5 5h2M5 8h2m-1 6.5v-3",
  batch: "M1.5 5V2h3m7 0h3v3m0 6v3h-3m-7 0h-3v-3M5 5v6m3-6v6m3-6v6",
  budget: "M6.5 2a6.25 6.25 0 1 0 7.5 7.5H6.5Zm3-.75A6 6 0 0 1 14.75 6.5H9.5Z",
  template: "M3 1.5h7l3 3v10H3ZM9.5 2v3h3M5.5 8h5m-5 3h5",
  recurring:
    "M14 2v4h-4M2 14v-4h4m8-4a6.25 6.25 0 0 0-11.75-.5M2 10a6.25 6.25 0 0 0 11.75.5",
  workspace: "M1.5 2h13v12h-13Zm0 4h13M6 6v8",
  sso: "M8 1 14 3.5V7q0 5-6 8-6-3-6-8V3.5ZM5.5 7.5l1.75 1.75 3.5-3.5",
  integration:
    "M6 1.5v3m4-3v3M3 4.5h10M4.5 4.5v3a3.5 3.5 0 0 0 7 0v-3M8 11v3.5",
  support:
    "M1.5 10V8a6.5 6.5 0 0 1 13 0v3a3.5 3.5 0 0 1-3.5 3.5H8M1.5 8h3v4h-2a1 1 0 0 1-1-1ZM14.5 8h-3v4h2a1 1 0 0 0 1-1Z",
  check: "M2.5 8 6 11.5 13.5 4",
  search: "M12 6.75a5.25 5.25 0 1 1-10.5 0 5.25 5.25 0 1 1 10.5 0Zm-1.5 3.75 4 4",
  features: "M1.5 1.5h5v5h-5Zm8 0h5v5h-5Zm-8 8h5v5h-5Zm8 0h5v5h-5Z",
};

export type PricingIconName = keyof typeof paths;

interface PricingIconProps {
  name: PricingIconName;
  className?: string;
}

export function PricingIcon({ name, className = "size-4" }: PricingIconProps) {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d={paths[name]} />
    </svg>
  );
}

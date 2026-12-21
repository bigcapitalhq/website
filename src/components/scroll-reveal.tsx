"use client";

import type { CSSProperties, ReactNode } from "react";

interface ScrollRevealProps {
  as?: "div" | "article" | "thead" | "tbody" | "details";
  children: ReactNode;
  className?: string;
  /** Delay before the transition starts, in milliseconds. */
  delay?: number;
  /** Distance in pixels the content travels while fading in. */
  distance?: number;
}

function observeReveal(node: HTMLElement | null) {
  if (
    !node ||
    typeof IntersectionObserver === "undefined" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  // Keep on-screen content visible during hydration. Hidden panels have no
  // rect until selected, so their contents still need to be observed.
  const [rect] = node.getClientRects();
  if (rect && rect.top < window.innerHeight) return;

  node.dataset.scrollReveal = "hidden";

  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries[0]?.isIntersecting) return;

      node.dataset.scrollReveal = "visible";
      observer.disconnect();
    },
    { rootMargin: "0px 0px -10% 0px" },
  );

  observer.observe(node);
  return () => observer.disconnect();
}

/**
 * Fades content up as it enters the viewport. Content is rendered visible on
 * the server, so it stays readable without JavaScript.
 */
export function ScrollReveal({
  as: Tag = "div",
  children,
  className = "",
  delay = 0,
  distance = 28,
}: ScrollRevealProps) {
  const style = {
    "--reveal-delay": `${delay}ms`,
    "--reveal-distance": `${distance}px`,
  } as CSSProperties;

  return (
    <Tag
      ref={observeReveal}
      style={style}
      className={["scroll-reveal", className].filter(Boolean).join(" ")}
    >
      {children}
    </Tag>
  );
}

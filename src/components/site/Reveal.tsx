"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type RevealAs = "div" | "section" | "li" | "article";

/**
 * Scroll reveal that never hides content by default.
 *
 * Server-rendered HTML is fully visible (works without JavaScript and in
 * full-page captures). After mount, elements that are still below the fold are
 * set to the hidden state and revealed when they scroll into view. Elements
 * already in view stay visible. Reduced-motion users get no animation.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: RevealAs;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [phase, setPhase] = useState<"static" | "hidden" | "shown">("static");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = el.getBoundingClientRect();
    // Already in view or above the fold: leave it visible.
    if (rect.top < window.innerHeight * 0.92) return;

    setPhase("hidden");
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setPhase("shown");
            io.disconnect();
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -5% 0px" },
    );
    io.observe(el);
    // Safety net: anything still hidden after a jump or resize is revealed.
    const onResize = () => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight) setPhase("shown");
    };
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const ease = "cubic-bezier(0.22, 1, 0.36, 1)";
  const style: CSSProperties | undefined =
    phase === "hidden"
      ? { opacity: 0, transform: "translateY(20px)" }
      : phase === "shown"
        ? { opacity: 1, transform: "none", transition: `opacity 0.55s ${ease} ${delay}s, transform 0.55s ${ease} ${delay}s` }
        : undefined;

  if (as === "li") {
    return (
      <li ref={ref as React.Ref<HTMLLIElement>} className={className} style={style}>
        {children}
      </li>
    );
  }
  if (as === "article") {
    return (
      <article ref={ref as React.Ref<HTMLElement>} className={className} style={style}>
        {children}
      </article>
    );
  }
  if (as === "section") {
    return (
      <section ref={ref as React.Ref<HTMLElement>} className={className} style={style}>
        {children}
      </section>
    );
  }
  return (
    <div ref={ref as React.Ref<HTMLDivElement>} className={className} style={style}>
      {children}
    </div>
  );
}

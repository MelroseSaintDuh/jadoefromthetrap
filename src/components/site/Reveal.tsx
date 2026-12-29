"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type RevealAs = "div" | "section" | "li" | "article" | "figure" | "aside";
export type RevealVariant = "up" | "fade" | "left" | "right" | "scale";

const HIDDEN_TRANSFORM: Record<RevealVariant, string> = {
  up: "translate3d(0, 26px, 0)",
  fade: "none",
  left: "translate3d(-26px, 0, 0)",
  right: "translate3d(26px, 0, 0)",
  scale: "scale(0.96)",
};

/**
 * Scroll reveal that never hides content by default.
 *
 * Server-rendered HTML is fully visible (works without JavaScript and in
 * full-page captures). After mount, elements that are still below the fold are
 * set to the hidden state and revealed when they scroll into view. Elements
 * already in view stay visible. Reduced-motion users get no animation, and if
 * reduced motion is turned on mid-visit, hidden content is shown immediately.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
  variant = "up",
  id,
  style,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: RevealAs;
  variant?: RevealVariant;
  id?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [phase, setPhase] = useState<"static" | "hidden" | "shown">("static");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;
    // Do not hide a deep-link target.
    if (el.id && window.location.hash && `#${el.id}` === window.location.hash) return;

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
    // If the visitor turns reduced motion on, show everything at once.
    const onMotionChange = () => {
      if (mq.matches) setPhase("static");
    };
    window.addEventListener("resize", onResize, { passive: true });
    mq.addEventListener?.("change", onMotionChange);
    return () => {
      io.disconnect();
      window.removeEventListener("resize", onResize);
      mq.removeEventListener?.("change", onMotionChange);
    };
  }, []);

  const ease = "cubic-bezier(0.22, 1, 0.36, 1)";
  const motionStyle: CSSProperties | undefined =
    phase === "hidden"
      ? { opacity: 0, transform: HIDDEN_TRANSFORM[variant], willChange: "opacity, transform" }
      : phase === "shown"
        ? {
            opacity: 1,
            transform: "none",
            transition: `opacity 0.62s ${ease} ${delay}s, transform 0.72s ${ease} ${delay}s`,
          }
        : undefined;
  const mergedStyle: CSSProperties | undefined =
    style || motionStyle ? { ...style, ...motionStyle } : undefined;

  if (as === "li") {
    return (
      <li ref={ref as React.Ref<HTMLLIElement>} id={id} className={className} style={mergedStyle}>
        {children}
      </li>
    );
  }
  if (as === "article") {
    return (
      <article ref={ref as React.Ref<HTMLElement>} id={id} className={className} style={mergedStyle}>
        {children}
      </article>
    );
  }
  if (as === "section") {
    return (
      <section ref={ref as React.Ref<HTMLElement>} id={id} className={className} style={mergedStyle}>
        {children}
      </section>
    );
  }
  if (as === "figure") {
    return (
      <figure ref={ref as React.Ref<HTMLElement>} id={id} className={className} style={mergedStyle}>
        {children}
      </figure>
    );
  }
  if (as === "aside") {
    return (
      <aside ref={ref as React.Ref<HTMLElement>} id={id} className={className} style={mergedStyle}>
        {children}
      </aside>
    );
  }
  return (
    <div ref={ref as React.Ref<HTMLDivElement>} id={id} className={className} style={mergedStyle}>
      {children}
    </div>
  );
}

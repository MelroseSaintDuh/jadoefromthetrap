"use client";

import { useEffect, useRef, useState } from "react";
import { animate } from "motion/react";

/**
 * Counts up to a number the first time it scrolls into view.
 * The server-rendered value is the final number, so it is correct without
 * JavaScript. Reduced-motion visitors always see the final number.
 */
export function CountUp({ value, duration = 1.4 }: { value: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    let controls: ReturnType<typeof animate> | undefined;
    let raf = 0;
    let done = false;

    const run = () => {
      if (done) return;
      done = true;
      setDisplay(0);
      controls = animate(0, value, {
        duration,
        ease: [0.16, 1, 0.3, 1],
        onUpdate: (v) => setDisplay(Math.round(v)),
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            io.disconnect();
            raf = window.requestAnimationFrame(run);
          }
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);

    const onMotionChange = () => {
      if (!mq.matches) return;
      done = true;
      window.cancelAnimationFrame(raf);
      controls?.stop();
      setDisplay(value);
    };
    mq.addEventListener?.("change", onMotionChange);

    return () => {
      io.disconnect();
      window.cancelAnimationFrame(raf);
      controls?.stop();
      mq.removeEventListener?.("change", onMotionChange);
    };
  }, [value, duration]);

  return (
    <span ref={ref} className="count-up">
      {display}
    </span>
  );
}

"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

/**
 * Client-side route change: the new page settles in with a short rise and a
 * thin line sweeps across the top of the screen. First load is not delayed
 * (the page intro handles that). Reduced motion gets no animation.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [settledPath, setSettledPath] = useState(pathname);

  // Keep the transition flag on for the length of the animation, then settle.
  useEffect(() => {
    if (settledPath === pathname) return;
    const id = window.setTimeout(() => setSettledPath(pathname), 760);
    return () => window.clearTimeout(id);
  }, [pathname, settledPath]);

  const animate = settledPath !== pathname && reduce === false;

  return (
    <>
      {animate && <span key={`bar-${pathname}`} className="page-progress" aria-hidden="true" />}
      <motion.div
        key={pathname}
        className="page-transition"
        initial={animate ? { opacity: 0, y: 14 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={animate ? { duration: 0.5, ease: [0.22, 1, 0.36, 1] } : { duration: 0 }}
      >
        {children}
      </motion.div>
    </>
  );
}

"use client";

import { m, useScroll, useSpring } from "motion/react";

/**
 * Reading progress drawn as a surveyor's measuring tape: a scale with
 * tick marks under the header that fills in as the page scrolls.
 */
export function ScrollRuler() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  return (
    <div aria-hidden="true" className="absolute inset-x-0 -bottom-px h-1.5">
      <div className="ruler-ticks absolute inset-0 opacity-40" />
      <m.div style={{ scaleX }} className="absolute inset-y-0 left-0 w-full origin-left bg-brand">
        <div className="ruler-ticks ruler-ticks--light absolute inset-0" />
      </m.div>
    </div>
  );
}

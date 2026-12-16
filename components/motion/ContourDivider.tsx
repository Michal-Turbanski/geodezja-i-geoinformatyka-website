"use client";

import { m } from "motion/react";
import { drawTransition, revealViewport } from "./easing";

/** Gently waving contour lines, like isolines on a topographic map. */
const contours = [
  "M0 40 C 160 10, 320 70, 480 38 S 800 8, 960 36 S 1280 66, 1440 30",
  "M0 54 C 180 26, 340 84, 500 52 S 820 22, 980 50 S 1290 80, 1440 46",
  "M0 68 C 200 44, 360 96, 520 66 S 840 38, 1000 64 S 1300 92, 1440 62",
];

interface ContourDividerProps {
  className?: string;
}

/** Section divider whose contour lines draw themselves when scrolled into view. */
export function ContourDivider({ className = "" }: ContourDividerProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 100"
      preserveAspectRatio="none"
      className={`block h-16 w-full sm:h-20 ${className}`}
    >
      {contours.map((d, index) => (
        <m.path
          key={d}
          d={d}
          fill="none"
          stroke="currentColor"
          strokeWidth={index === 1 ? 1.5 : 1}
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 - index * 0.25 }}
          viewport={revealViewport}
          transition={{ ...drawTransition, delay: index * 0.15 }}
        />
      ))}
    </svg>
  );
}

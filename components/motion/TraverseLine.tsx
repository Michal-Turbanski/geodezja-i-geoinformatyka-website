"use client";

import { m, type Variants } from "motion/react";
import { drawTransition } from "./easing";

/** Grows from its start (top-left), so the same line works vertically and horizontally. */
const variants: Variants = {
  hidden: { clipPath: "inset(0% 100% 100% 0%)" },
  visible: { clipPath: "inset(0% 0% 0% 0%)", transition: { ...drawTransition, duration: 0.9 } },
};

interface TraverseLineProps {
  className?: string;
}

/**
 * A leg of a survey traverse between two stations. Its timing comes from the
 * surrounding `Stagger` group, so the legs draw one after another.
 */
export function TraverseLine({ className = "" }: TraverseLineProps) {
  return <m.span aria-hidden="true" variants={variants} className={className} />;
}

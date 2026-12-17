import type { Transition } from "motion/react";

/** Soft "ease out" curve shared by every entrance animation. */
export const easeOut = [0.22, 1, 0.36, 1] as const;

export const revealTransition: Transition = { duration: 0.7, ease: easeOut };

/** Slower curve for line drawings (contours, survey lines). */
export const drawTransition: Transition = { duration: 1.6, ease: [0.65, 0, 0.35, 1] };

/** Snappy spring for hover and pointer feedback. */
export const hoverSpring: Transition = { type: "spring", stiffness: 400, damping: 28 };

/** Viewport rule for scroll-triggered animations: play once, a little after entering the screen. */
export const revealViewport = { once: true, margin: "0px 0px -12% 0px" } as const;

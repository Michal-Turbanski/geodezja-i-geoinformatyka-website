"use client";

import { m, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { hoverSpring, revealTransition, revealViewport } from "./easing";

type Tag = "div" | "ul" | "ol" | "li" | "p" | "h1" | "h2" | "h3" | "header" | "span" | "article";

const tags = {
  div: m.div,
  ul: m.ul,
  ol: m.ol,
  li: m.li,
  p: m.p,
  h1: m.h1,
  h2: m.h2,
  h3: m.h3,
  span: m.span,
  header: m.header,
  article: m.article,
} as const;

/**
 * Elements start hidden in the server-rendered HTML. Visitors without
 * JavaScript get a `<noscript>` style that shows them (see `noscriptRevealStyle`).
 */
const revealAttribute = { "data-reveal": "" };

function itemVariants(distance: number, delay = 0): Variants {
  return {
    hidden: { opacity: 0, y: distance },
    visible: { opacity: 1, y: 0, transition: { ...revealTransition, delay } },
  };
}

interface RevealProps {
  as?: Tag;
  className?: string;
  /** Delay in seconds before the element starts to appear. */
  delay?: number;
  /** Vertical distance in px the element slides in from. */
  distance?: number;
  /** "mount" plays right after hydration (hero), "view" when scrolled into view. */
  trigger?: "mount" | "view";
  children?: ReactNode;
  id?: string;
}

function playProps(trigger: "mount" | "view") {
  return trigger === "mount"
    ? { animate: "visible" }
    : { whileInView: "visible", viewport: revealViewport };
}

/** A single element that fades and slides in. */
export function Reveal({ as = "div", delay = 0, distance = 24, trigger = "view", children, ...rest }: RevealProps) {
  const Component = tags[as];

  return (
    <Component
      {...rest}
      {...revealAttribute}
      variants={itemVariants(distance, delay)}
      initial="hidden"
      {...playProps(trigger)}
    >
      {children}
    </Component>
  );
}

interface StaggerProps extends Omit<RevealProps, "distance"> {
  /** Seconds between two consecutive children. */
  stagger?: number;
}

/** A group whose `StaggerItem` children appear one after another. */
export function Stagger({ as = "div", delay = 0, stagger = 0.08, trigger = "view", children, ...rest }: StaggerProps) {
  const Component = tags[as];
  const variants: Variants = {
    hidden: {},
    visible: { transition: { delayChildren: delay, staggerChildren: stagger } },
  };

  return (
    <Component {...rest} variants={variants} initial="hidden" {...playProps(trigger)}>
      {children}
    </Component>
  );
}

interface StaggerItemProps {
  as?: Tag;
  id?: string;
  className?: string;
  distance?: number;
  /** Lift the element slightly on pointer hover. */
  lift?: boolean;
  children: ReactNode;
}

/** A child of `Stagger`; its timing comes from the parent group. */
export function StaggerItem({ as = "div", distance = 16, lift = false, children, ...rest }: StaggerItemProps) {
  const Component = tags[as];

  return (
    <Component
      {...rest}
      {...revealAttribute}
      variants={itemVariants(distance)}
      {...(lift ? { whileHover: { y: -4, transition: hoverSpring } } : {})}
    >
      {children}
    </Component>
  );
}

/** Keeps the page readable when JavaScript is off: reveal targets start hidden otherwise. */
export const noscriptRevealStyle = "[data-reveal]{opacity:1!important;transform:none!important}";

import type { ReactNode } from "react";
import { Stagger, StaggerItem } from "./motion/Reveal";

interface SectionProps {
  id: string;
  /** Short label above the title, styled like a map sheet number. */
  eyebrow: string;
  title: string;
  lead?: string;
  className?: string;
  children: ReactNode;
}

export function Section({ id, eyebrow, title, lead, className = "", children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`py-20 sm:py-24 ${className}`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Stagger as="header" className="mb-12 max-w-2xl">
          <StaggerItem as="p" className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-brand">
            <span aria-hidden="true" className="h-px w-8 bg-brand-light" />
            {eyebrow}
          </StaggerItem>
          <StaggerItem as="h2" id={`${id}-title`} className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            {title}
          </StaggerItem>
          {lead && (
            <StaggerItem as="p" className="mt-4 text-lg leading-relaxed text-muted">
              {lead}
            </StaggerItem>
          )}
        </Stagger>
        {children}
      </div>
    </section>
  );
}

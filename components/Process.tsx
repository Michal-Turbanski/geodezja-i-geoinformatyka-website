import { processSteps } from "@/data/process";
import { Stagger, StaggerItem } from "./motion/Reveal";
import { TraverseLine } from "./motion/TraverseLine";
import { Section } from "./Section";

/** Station marker: a control point triangle inside a ring. */
function StationMarker({ number }: { number: number }) {
  return (
    <span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-full border-2 border-brand bg-background text-brand shadow-md shadow-brand/10">
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6">
        <path d="M12 4 20 18H4L12 4Z" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinejoin="round" />
        <circle cx="12" cy="13" r="1.6" fill="currentColor" />
      </svg>
      <span className="absolute -right-1 -top-1 grid size-6 place-items-center rounded-full bg-brand text-xs font-bold text-white">
        {number}
      </span>
    </span>
  );
}

export function Process() {
  return (
    <Section
      id="wspolpraca"
      eyebrow="Współpraca"
      title="Jak wygląda współpraca"
      lead="Cztery proste etapy, jak kolejne stanowiska ciągu pomiarowego. Wiesz, co się dzieje i czego możesz się spodziewać."
    >
      <Stagger as="ol" stagger={0.22} className="grid gap-10 lg:grid-cols-4 lg:gap-6">
        {processSteps.map((step, index) => {
          const isLast = index === processSteps.length - 1;
          return (
            <StaggerItem key={step.title} as="li" className="relative flex gap-5 lg:flex-col">
              {!isLast && (
                <TraverseLine className="absolute left-7 top-14 -bottom-10 w-0.5 bg-[repeating-linear-gradient(to_bottom,var(--brand-light)_0_8px,transparent_8px_14px)] lg:left-14 lg:right-[-1.5rem] lg:top-7 lg:bottom-auto lg:h-0.5 lg:w-auto lg:bg-[repeating-linear-gradient(to_right,var(--brand-light)_0_8px,transparent_8px_14px)]" />
              )}
              <StationMarker number={index + 1} />
              <div className="lg:pr-4">
                <h3 className="text-xl font-bold text-foreground">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{step.description}</p>
              </div>
            </StaggerItem>
          );
        })}
      </Stagger>
    </Section>
  );
}

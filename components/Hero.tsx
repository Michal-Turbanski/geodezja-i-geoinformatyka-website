import { company } from "@/data/company";
import { services } from "@/data/services";
import { ArrowIcon, PhoneIcon } from "./icons";
import { GnssReadout } from "./motion/GnssReadout";
import { Reveal, Stagger, StaggerItem } from "./motion/Reveal";
import { SurveyGraphic } from "./motion/SurveyGraphic";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="survey-grid relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-12 sm:px-6 sm:pt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pb-24 lg:pt-20">
        <Stagger trigger="mount" stagger={0.1}>
          <StaggerItem as="p" className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">
            Usługi geodezyjne · Gostyń i okolice
          </StaggerItem>
          <StaggerItem
            as="h1"
            id="hero-title"
            className="mt-4 text-4xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-[3.6rem]"
          >
            Precyzyjne pomiary, <span className="text-brand">rzetelna dokumentacja</span>
          </StaggerItem>
          <StaggerItem as="p" className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
            Mapy do celów projektowych, tyczenia, inwentaryzacje powykonawcze, podziały i ustalenia granic. Od
            pomiaru w terenie po gotową dokumentację.
          </StaggerItem>
          <StaggerItem className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={company.phone.href}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand/20 transition-colors hover:bg-brand-deep"
            >
              <PhoneIcon className="size-5" />
              Zadzwoń: {company.phone.display}
            </a>
            <a
              href="#uslugi"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-brand/25 bg-background px-6 py-3.5 text-base font-semibold text-brand transition-colors hover:border-brand hover:bg-brand-tint"
            >
              Zobacz usługi
              <ArrowIcon className="size-5 transition-transform group-hover:translate-x-1" />
            </a>
          </StaggerItem>
          <StaggerItem as="ul" className="mt-10 flex flex-wrap gap-2" aria-label="Zakres usług">
            {services.slice(0, 4).map((service) => (
              <li
                key={service.title}
                className="rounded-full border border-border bg-background/80 px-3 py-1 text-sm text-muted"
              >
                {service.title}
              </li>
            ))}
          </StaggerItem>
        </Stagger>

        <Reveal trigger="mount" delay={0.2} distance={0} className="relative mx-auto w-[86%] max-w-[30rem] sm:w-full">
          {/* Two overlapping discs echo the arcs of the logo and business card. */}
          <div aria-hidden="true" className="absolute inset-0 -translate-x-[5%] rounded-full bg-brand-light" />
          <div className="relative aspect-square overflow-hidden rounded-full bg-brand shadow-2xl shadow-brand/30">
            <SurveyGraphic />
          </div>
          <div className="absolute -bottom-5 left-1/2 w-max max-w-[calc(100vw-2.5rem)] -translate-x-1/2">
            <GnssReadout latitude={company.geo.latitude} longitude={company.geo.longitude} label="Gostyń" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

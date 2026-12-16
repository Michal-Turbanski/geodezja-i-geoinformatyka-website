import type { ReactNode } from "react";
import { addressLine, company, mapsUrl } from "@/data/company";
import { FacebookIcon, MailIcon, PhoneIcon, PinIcon } from "./icons";
import { Stagger, StaggerItem } from "./motion/Reveal";

interface ContactCardProps {
  icon: ReactNode;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
  /** Long values (e-mail) may wrap anywhere instead of overflowing on small screens. */
  breakValue?: boolean;
}

function ContactCard({ icon, label, value, href, external = false, breakValue = false }: ContactCardProps) {
  const content = (
    <>
      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-brand-light text-white transition-colors group-hover:bg-white group-hover:text-brand">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-sm uppercase tracking-[0.16em] text-white/70">{label}</span>
        <span className={`mt-0.5 block font-semibold ${breakValue ? "text-base [overflow-wrap:anywhere] sm:text-lg" : "text-lg"}`}>{value}</span>
      </span>
    </>
  );
  const className =
    "group flex h-full items-center gap-4 rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur-sm transition-colors";

  return href ? (
    <a
      href={href}
      className={`${className} hover:border-white/40 hover:bg-white/10`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {content}
    </a>
  ) : (
    <div className={className}>{content}</div>
  );
}

export function Contact() {
  return (
    <section id="kontakt" aria-labelledby="kontakt-title" className="relative overflow-hidden bg-brand text-white">
      <div aria-hidden="true" className="survey-grid survey-grid--light absolute inset-0" />
      {/* Arcs from the logo, cropped by the section edge. */}
      <div
        aria-hidden="true"
        className="absolute -left-48 top-1/2 size-[36rem] -translate-y-1/2 rounded-full border-[28px] border-brand-light/40"
      />
      <div
        aria-hidden="true"
        className="absolute -left-36 top-1/2 size-[28rem] -translate-y-1/2 rounded-full border-[16px] border-white/10"
      />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-6 sm:py-24 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <Stagger as="header">
          <StaggerItem as="p" className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-white/80">
            <span aria-hidden="true" className="h-px w-8 bg-white/60" />
            Kontakt
          </StaggerItem>
          <StaggerItem as="h2" id="kontakt-title" className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Porozmawiajmy o Twoim zleceniu
          </StaggerItem>
          <StaggerItem as="p" className="mt-4 max-w-md text-lg leading-relaxed text-white/80">
            Zadzwoń lub napisz. Chętnie odpowiem na pytania, doradzę i przygotuję wycenę.
          </StaggerItem>
          <StaggerItem className="mt-8">
            <a
              href={company.phone.href}
              className="inline-flex items-center gap-4 text-4xl font-bold tracking-tight transition-opacity hover:opacity-85 sm:text-5xl"
            >
              <span className="grid size-14 place-items-center rounded-full bg-brand-light">
                <PhoneIcon className="size-7" />
              </span>
              {company.phone.display}
            </a>
          </StaggerItem>
        </Stagger>

        <Stagger as="ul" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1" stagger={0.08}>
          <StaggerItem as="li" className="sm:col-span-2 lg:col-span-1">
            <ContactCard
              icon={<MailIcon className="size-6" />}
              label="E-mail"
              value={company.email}
              href={`mailto:${company.email}`}
              breakValue
            />
          </StaggerItem>
          <StaggerItem as="li">
            <ContactCard
              icon={<PinIcon className="size-6" />}
              label="Adres"
              value={addressLine}
              href={mapsUrl}
              external
            />
          </StaggerItem>
          <StaggerItem as="li">
            <ContactCard
              icon={<FacebookIcon className="size-6" />}
              label="Facebook"
              value={company.fullName}
              href={company.facebookUrl ?? undefined}
              external
            />
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
}

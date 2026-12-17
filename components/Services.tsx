import { services } from "@/data/services";
import { ServiceIconGlyph } from "./icons";
import { Stagger, StaggerItem } from "./motion/Reveal";
import { Section } from "./Section";

/** Corner brackets that appear on hover, like a target being framed in the instrument. */
function TargetCorners() {
  const corner = "absolute size-4 border-brand opacity-0 transition-all duration-300 group-hover:opacity-100";
  return (
    <span aria-hidden="true">
      <span className={`${corner} left-3 top-3 border-l-2 border-t-2 group-hover:left-2 group-hover:top-2`} />
      <span className={`${corner} right-3 top-3 border-r-2 border-t-2 group-hover:right-2 group-hover:top-2`} />
      <span className={`${corner} bottom-3 left-3 border-b-2 border-l-2 group-hover:bottom-2 group-hover:left-2`} />
      <span className={`${corner} bottom-3 right-3 border-b-2 border-r-2 group-hover:bottom-2 group-hover:right-2`} />
    </span>
  );
}

export function Services() {
  return (
    <Section
      id="uslugi"
      eyebrow="Usługi"
      title="Kompleksowa obsługa geodezyjna"
      lead="Pomagam na każdym etapie inwestycji: od mapy do projektu, przez wytyczenie budynku, aż po inwentaryzację po zakończeniu budowy."
    >
      <Stagger as="ul" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
        {services.map((service, index) => (
          <StaggerItem
            key={service.title}
            as="li"
            lift
            className="group relative flex flex-col rounded-2xl border border-border bg-background p-7 shadow-sm transition-shadow hover:shadow-xl hover:shadow-brand/10"
          >
            <TargetCorners />
            <div className="flex items-start justify-between">
              <span className="grid size-13 place-items-center rounded-xl bg-brand-tint text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                <ServiceIconGlyph icon={service.icon} className="size-7" />
              </span>
              <span aria-hidden="true" className="text-sm font-semibold tabular-nums text-brand-light">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className="mt-6 text-xl font-bold text-foreground">{service.title}</h3>
            <p className="mt-3 leading-relaxed text-muted">{service.description}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}

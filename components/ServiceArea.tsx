import { ServiceAreaMap } from "./motion/ServiceAreaMap";
import { Section } from "./Section";

export function ServiceArea() {
  return (
    <Section
      id="obszar-dzialania"
      eyebrow="Obszar działania"
      title="Gdzie pracuję"
      lead="Wykonuję prace geodezyjne na terenie pięciu powiatów w południowej Wielkopolsce."
    >
      <ServiceAreaMap />
    </Section>
  );
}

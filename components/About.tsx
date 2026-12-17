import { addressLine, company } from "@/data/company";
import { Reveal, Stagger, StaggerItem } from "./motion/Reveal";
import { Section } from "./Section";

const values = [
  {
    title: "Precyzja",
    description: "Staranne pomiary i opracowania zgodne z obowiązującymi przepisami i standardami.",
  },
  {
    title: "Terminowość",
    description: "Jasno ustalony termin realizacji i bieżąca informacja o postępie prac.",
  },
  {
    title: "Zrozumiały język",
    description: "Tłumaczę formalności i podpowiadam, jakie dokumenty będą potrzebne.",
  },
];

export function About() {
  return (
    <Section
      id="o-firmie"
      eyebrow="O firmie"
      title="Geodezja i geoinformatyka w jednym miejscu"
      className="bg-surface"
    >
      <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
        <Reveal className="space-y-5 text-lg leading-relaxed text-muted">
          <p>
            Nazywam się <strong className="font-semibold text-foreground">{company.owner}</strong> i prowadzę
            firmę <strong className="font-semibold text-foreground">{company.name}</strong> z siedzibą w Podrzeczu
            pod Gostyniem.
          </p>
          <p>
            Wykonuję pomiary i opracowania geodezyjne dla osób prywatnych, inwestorów, firm budowlanych oraz
            instytucji. Łączę klasyczną geodezję z geoinformatyką, dzięki czemu oprócz map i pomiarów mogę
            przygotować także analizy danych przestrzennych.
          </p>
          <p>
            Każde zlecenie traktuję indywidualnie: zaczynam od rozmowy o tym, do czego potrzebne jest
            opracowanie, a kończę na przekazaniu kompletnej dokumentacji.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <dl className="relative overflow-hidden rounded-2xl bg-brand p-7 text-white shadow-xl shadow-brand/20">
            <div aria-hidden="true" className="survey-grid survey-grid--light absolute inset-0" />
            <div
              aria-hidden="true"
              className="absolute -right-24 -top-24 size-64 rounded-full border-[14px] border-brand-light/50"
            />
            <div className="relative space-y-5">
              <div>
                <dt className="text-sm uppercase tracking-[0.16em] text-white/70">Siedziba</dt>
                <dd className="mt-1 text-lg font-semibold">{addressLine}</dd>
              </div>
              <div>
                <dt className="text-sm uppercase tracking-[0.16em] text-white/70">NIP</dt>
                <dd className="mt-1 text-lg font-semibold tabular-nums">{company.nip}</dd>
              </div>
              <div>
                <dt className="text-sm uppercase tracking-[0.16em] text-white/70">REGON</dt>
                <dd className="mt-1 text-lg font-semibold tabular-nums">{company.regon}</dd>
              </div>
            </div>
          </dl>
        </Reveal>
      </div>

      <Stagger as="ul" className="mt-14 grid gap-5 sm:grid-cols-3">
        {values.map((value) => (
          <StaggerItem key={value.title} as="li" className="border-l-2 border-brand-light pl-5">
            <h3 className="text-lg font-bold text-foreground">{value.title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{value.description}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}

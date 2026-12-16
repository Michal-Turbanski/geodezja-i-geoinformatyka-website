export interface ProcessStep {
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    title: "Kontakt i opis potrzeb",
    description:
      "Zadzwoń lub napisz. Wystarczy numer działki lub adres i krótki opis, do czego potrzebne jest opracowanie.",
  },
  {
    title: "Wycena i termin",
    description:
      "Otrzymujesz jasną wycenę oraz termin realizacji. Podpowiadam też, jakie dokumenty mogą być potrzebne.",
  },
  {
    title: "Pomiary w terenie",
    description:
      "Wykonuję pomiary na miejscu i zbieram dane potrzebne do opracowania, w uzgodnionym z Tobą terminie.",
  },
  {
    title: "Dokumentacja",
    description:
      "Opracowuję wyniki, przekazuję operat do ośrodka dokumentacji i dostarczam gotowe materiały.",
  },
];

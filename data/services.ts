export type ServiceIcon = "map" | "asBuilt" | "stakeout" | "subdivision" | "boundary" | "gis";

export interface Service {
  icon: ServiceIcon;
  title: string;
  description: string;
}

export const services: Service[] = [
  {
    icon: "map",
    title: "Mapy do celów projektowych",
    description:
      "Aktualna mapa sytuacyjno-wysokościowa potrzebna do zaprojektowania domu, budynku, przyłączy lub drogi, przygotowana zgodnie z wymaganiami projektanta i ośrodka dokumentacji.",
  },
  {
    icon: "asBuilt",
    title: "Inwentaryzacje powykonawcze",
    description:
      "Pomiar wybudowanych obiektów i sieci uzbrojenia terenu po zakończeniu robót, niezbędny do zgłoszenia zakończenia budowy i uzyskania pozwolenia na użytkowanie.",
  },
  {
    icon: "stakeout",
    title: "Tyczenia obiektów",
    description:
      "Wyznaczenie w terenie położenia budynków, ogrodzeń i przyłączy dokładnie według projektu zagospodarowania działki, z wpisem do dziennika budowy.",
  },
  {
    icon: "subdivision",
    title: "Podziały nieruchomości",
    description:
      "Przygotowanie dokumentacji podziału działki od wstępnego projektu, przez pomiar w terenie, po mapę z projektem podziału do zatwierdzenia w urzędzie.",
  },
  {
    icon: "boundary",
    title: "Ustalenia granic",
    description:
      "Wznowienie znaków granicznych, wyznaczenie punktów granicznych i ustalenie przebiegu granic nieruchomości, również w sytuacjach spornych.",
  },
  {
    icon: "gis",
    title: "Analizy danych przestrzennych",
    description:
      "Opracowania GIS, przetwarzanie i wizualizacja danych przestrzennych oraz mapy tematyczne dla firm, inwestorów i samorządów.",
  },
];

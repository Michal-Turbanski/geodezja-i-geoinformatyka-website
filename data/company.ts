export const company = {
  name: "Geodezja i Geoinformatyka",
  owner: "Anna Turbańska-Guźniczak",
  fullName: "Geodezja i Geoinformatyka Anna Turbańska-Guźniczak",
  phone: {
    display: "604 804 117",
    href: "tel:+48604804117",
  },
  email: "anna.turbanska.guzniczak@gmail.com",
  /** Facebook page address. Until it is set, the contact card shows the page name only. */
  facebookUrl: null as string | null,
  address: {
    street: "Podrzecze 30e",
    postalCode: "63-800",
    city: "Gostyń",
    region: "wielkopolskie",
    country: "PL",
  },
  /** Approximate office location, used for the hero readout and structured data. */
  geo: {
    latitude: 51.8797,
    longitude: 17.0129,
  },
  nip: "6961894036",
  regon: "383056512",
} as const;

export const addressLine = `${company.address.street}, ${company.address.postalCode} ${company.address.city}`;

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressLine)}`;

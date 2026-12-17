import { company } from "@/data/company";
import { servedCounties } from "@/data/service-area";
import { services } from "@/data/services";
import { siteUrl } from "@/lib/site";

/** schema.org description of the business for search engines (local results, maps). */
const localBusiness = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: company.fullName,
  url: siteUrl,
  image: `${siteUrl}/images/og-image.png`,
  logo: `${siteUrl}/images/logo.svg`,
  telephone: "+48604804117",
  email: company.email,
  taxID: company.nip,
  address: {
    "@type": "PostalAddress",
    streetAddress: company.address.street,
    postalCode: company.address.postalCode,
    addressLocality: company.address.city,
    addressRegion: company.address.region,
    addressCountry: company.address.country,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: company.geo.latitude,
    longitude: company.geo.longitude,
  },
  areaServed: servedCounties.map((county) => ({
    "@type": "AdministrativeArea",
    name: county.name,
  })),
  knowsAbout: services.map((service) => service.title),
  sameAs: [company.facebookUrl],
};

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here: the data is static and contains no "</script>".
      dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
    />
  );
}

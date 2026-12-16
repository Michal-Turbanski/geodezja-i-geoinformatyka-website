import type { Metadata } from "next";
import { company } from "@/data/company";
import { siteUrl } from "@/lib/site";

const title = `${company.name} ${company.owner} | Usługi geodezyjne Gostyń`;
const description =
  "Usługi geodezyjne w Gostyniu i okolicach: mapy do celów projektowych, inwentaryzacje powykonawcze, tyczenia obiektów, podziały nieruchomości, ustalenia granic i analizy danych przestrzennych.";

/** 1200x630 preview image shown when the site is shared (Facebook, Messenger, WhatsApp...). */
const ogImage = {
  url: "/images/og-image.png",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: company.fullName,
} as const;

export const siteMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: company.fullName,
    title,
    description,
    locale: "pl_PL",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
  },
};

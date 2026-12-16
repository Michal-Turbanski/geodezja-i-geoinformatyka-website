/**
 * Absolute base URL used for canonical links, the sitemap and social preview tags.
 * Set NEXT_PUBLIC_SITE_URL for production builds (e.g. https://www.example.pl).
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl();

# geodezja-i-geoinformatyka-website

Business card website of **Geodezja i Geoinformatyka Anna Turbańska-Guźniczak**, a land surveying company based near Gostyń, Poland. Built with Next.js (App Router), TypeScript, Tailwind CSS and Motion, exported as a fully static site. The content is in Polish only.

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build   # static export to ./out
npm run start   # serve ./out locally (http://localhost:3000)
```

`next start` does not work with a static export, so `npm run start` serves `out/` with `serve`.

## Structure

```
app/
  layout.tsx     # root layout, fonts, metadata, structured data
  page.tsx       # one-page site composed of sections
  globals.css    # brand colour tokens and Tailwind setup
  icon.svg       # favicon
  robots.ts, sitemap.ts
components/      # page sections (Hero, Services, About, Process, Contact...) and UI
components/motion/
                 # animations: survey network illustration, GNSS readout,
                 # contour line dividers, traverse timeline, scroll ruler,
                 # service area map
data/            # company details, services, process steps, navigation
lib/             # fonts, metadata, site URL, coordinate formatting
scripts/         # data generators (service area map)
public/images/   # logo (SVG, converted from the vector artwork) and link preview image
```

## Content

- Contact details, NIP, REGON and address: `data/company.ts`.
- Services: `data/services.ts`.
- Collaboration steps: `data/process.ts`.
- Service area (counties): `data/service-area.ts`. The county outlines in `data/service-area-map.json` are generated from the State Register of Borders (PRG, GUGiK) by `node scripts/generate-service-area-map.mjs`; edit `SERVED_COUNTIES` there and rerun it to change the highlighted counties.

## Design

- Colours come from the company logo and business card: navy `#1f4c9c` and light blue `#5f7fc0`.
- The typeface is Titillium Web, the same family as the logo.
- Animations follow surveying motifs (contour lines, control points, a total station sighting a target, a measuring tape progress bar) and respect the visitor's "reduce motion" setting.

## Deployment

`output: "export"` in `next.config.ts` produces a static site in `out/`, ready for any static host.

Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://www.example.pl`) for production builds. It is used for canonical links, Open Graph tags, `sitemap.xml` and `robots.txt`.

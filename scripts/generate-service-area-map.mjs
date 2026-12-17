/**
 * Generates `data/service-area-map.json`: simplified SVG outlines of the
 * counties (powiaty) served by the company and of their neighbours.
 *
 * Source: county boundaries from the State Register of Borders (PRG) by GUGiK,
 * converted to GeoJSON in https://github.com/ppatrzyk/polska-geojson.
 *
 * Usage: node scripts/generate-service-area-map.mjs
 */
import { writeFile } from "node:fs/promises";

const SOURCE_URL =
  "https://raw.githubusercontent.com/ppatrzyk/polska-geojson/master/powiaty/powiaty-medium.geojson";
const OUTPUT_PATH = new URL("../data/service-area-map.json", import.meta.url);

/** Counties served, keyed by their name in the source data. */
const SERVED_COUNTIES = {
  "powiat gostyński": "gostynski",
  "powiat kościański": "koscianski",
  "powiat rawicki": "rawicki",
  "powiat śremski": "sremski",
  "powiat średzki": "sredzki",
};

/** Area searched for counties (lon/lat), so that same-named counties elsewhere are skipped. */
const REGION = { minLon: 15.6, maxLon: 18.2, minLat: 51.3, maxLat: 52.7 };

/** Reference points drawn on the map: the office and nearby cities for orientation. */
const PLACES = {
  office: { name: "Gostyń", lon: 17.0129, lat: 51.8797 },
  landmarks: [
    { name: "Poznań", lon: 16.9252, lat: 52.4064 },
    { name: "Leszno", lon: 16.5748, lat: 51.8406 },
  ],
};

const WIDTH = 600;
const PADDING_DEG = 0.12;
const SIMPLIFY_TOLERANCE_PX = 1.2;
const KM_PER_DEGREE_LAT = 111.32;

const ringsOf = (geometry) =>
  geometry.type === "Polygon" ? geometry.coordinates : geometry.coordinates.flat();

function vertexCentroid(geometry) {
  const ring = ringsOf(geometry)[0];
  const sum = ring.reduce(([x, y], [lon, lat]) => [x + lon, y + lat], [0, 0]);
  return [sum[0] / ring.length, sum[1] / ring.length];
}

function distanceToSegment([px, py], [ax, ay], [bx, by]) {
  const length = Math.hypot(bx - ax, by - ay);
  if (length === 0) return Math.hypot(px - ax, py - ay);
  return Math.abs((bx - ax) * (ay - py) - (ax - px) * (by - ay)) / length;
}

/** Douglas–Peucker line simplification. */
function simplify(points, tolerance) {
  if (points.length < 3) return points;
  const first = points[0];
  const last = points.at(-1);
  let maxDistance = 0;
  let index = 0;
  for (let i = 1; i < points.length - 1; i++) {
    const distance = distanceToSegment(points[i], first, last);
    if (distance > maxDistance) [maxDistance, index] = [distance, i];
  }
  if (maxDistance <= tolerance) return [first, last];
  return [
    ...simplify(points.slice(0, index + 1), tolerance).slice(0, -1),
    ...simplify(points.slice(index), tolerance),
  ];
}

/** Centroid of a polygon ring (shoelace formula), used to place labels. */
function areaCentroid(points) {
  let area = 0;
  let cx = 0;
  let cy = 0;
  points.forEach(([x0, y0], i) => {
    const [x1, y1] = points[(i + 1) % points.length];
    const cross = x0 * y1 - x1 * y0;
    area += cross;
    cx += (x0 + x1) * cross;
    cy += (y0 + y1) * cross;
  });
  area /= 2;
  return [cx / (6 * area), cy / (6 * area)];
}

const response = await fetch(SOURCE_URL);
if (!response.ok) throw new Error(`Failed to download ${SOURCE_URL}: ${response.status}`);
const { features } = await response.json();

const counties = features
  .map((feature) => ({ name: feature.properties.nazwa, geometry: feature.geometry }))
  .filter(({ geometry }) => {
    const [lon, lat] = vertexCentroid(geometry);
    return lon > REGION.minLon && lon < REGION.maxLon && lat > REGION.minLat && lat < REGION.maxLat;
  });

const served = counties.filter(({ name }) => name in SERVED_COUNTIES);
if (served.length !== Object.keys(SERVED_COUNTIES).length) {
  throw new Error(`Expected ${Object.keys(SERVED_COUNTIES).length} served counties, found ${served.length}`);
}

// Equirectangular projection scaled for the mean latitude: accurate enough at county scale.
const servedPoints = served.flatMap(({ geometry }) => ringsOf(geometry).flat());
const lons = servedPoints.map(([lon]) => lon);
const lats = servedPoints.map(([, lat]) => lat);
const meanLat = (Math.min(...lats) + Math.max(...lats)) / 2;
const lonScale = Math.cos((meanLat * Math.PI) / 180);
const minLon = Math.min(...lons) - PADDING_DEG / lonScale;
const maxLon = Math.max(...lons) + PADDING_DEG / lonScale;
const minLat = Math.min(...lats) - PADDING_DEG;
const maxLat = Math.max(...lats) + PADDING_DEG;
const pxPerDegree = WIDTH / ((maxLon - minLon) * lonScale);
const height = Math.round((maxLat - minLat) * pxPerDegree);

const project = ([lon, lat]) => [(lon - minLon) * lonScale * pxPerDegree, (maxLat - lat) * pxPerDegree];
const round = (value) => Math.round(value);

function toPath(geometry) {
  return ringsOf(geometry)
    .map((ring) => simplify(ring.map(project), SIMPLIFY_TOLERANCE_PX))
    .filter((points) => points.length >= 3)
    .map((points) => `M${points.map(([x, y]) => `${round(x)} ${round(y)}`).join(" L")} Z`)
    .join(" ");
}

function toCounty({ name, geometry }) {
  const [labelX, labelY] = areaCentroid(ringsOf(geometry)[0].map(project));
  return { name: name.replace("powiat ", ""), d: toPath(geometry), labelX: round(labelX), labelY: round(labelY) };
}

const toPoint = ({ name, lon, lat }) => {
  const [x, y] = project([lon, lat]);
  return { name, x: round(x), y: round(y) };
};

const map = {
  width: WIDTH,
  height,
  pxPerKm: Number((pxPerDegree / KM_PER_DEGREE_LAT).toFixed(4)),
  served: served.map((county) => ({ id: SERVED_COUNTIES[county.name], ...toCounty(county) })),
  neighbours: counties.filter(({ name }) => !(name in SERVED_COUNTIES)).map(toCounty),
  office: toPoint(PLACES.office),
  landmarks: PLACES.landmarks.map(toPoint),
};

await writeFile(OUTPUT_PATH, `${JSON.stringify(map)}\n`);
console.log(`Wrote ${OUTPUT_PATH.pathname} (${map.width}x${map.height}, ${map.neighbours.length} neighbours)`);

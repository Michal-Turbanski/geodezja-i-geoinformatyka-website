"use client";

import { m } from "motion/react";
import { useState } from "react";
import { serviceAreaMap, servedCounties, type CountyId } from "@/data/service-area";
import { PhoneIcon } from "../icons";
import { drawTransition, easeOut, revealViewport } from "./easing";

const { width, height, pxPerKm, served, neighbours, office, landmarks } = serviceAreaMap;
const SCALE_BAR_KM = 20;

/** Index of each county in the list, used to stagger the map animation the same way. */
const order = Object.fromEntries(servedCounties.map((county, index) => [county.id, index])) as Record<
  CountyId,
  number
>;

/**
 * Map of the served counties drawn like a survey sheet: the borders trace
 * themselves, then the counties fill in one by one. Hovering a county on the
 * map or in the list highlights it in both places.
 */
export function ServiceAreaMap() {
  const [active, setActive] = useState<CountyId | null>(null);

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
      <figure className="relative overflow-hidden rounded-3xl border border-border bg-background p-3 shadow-sm sm:p-5">
        <div aria-hidden="true" className="survey-grid absolute inset-0" />
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-labelledby="service-area-map-title"
          className="relative block h-auto w-full overflow-hidden rounded-2xl"
        >
          <title id="service-area-map-title">
            Mapa obszaru działania: powiaty gostyński, kościański, rawicki, śremski i średzki
          </title>

          {/* Neighbouring counties for context */}
          <m.g
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={revealViewport}
            transition={{ duration: 0.8 }}
          >
            {neighbours.map((county) => (
              <path
                key={county.name}
                d={county.d}
                fill="var(--surface)"
                stroke="var(--border)"
                strokeWidth={1.2}
                strokeLinejoin="round"
              />
            ))}
          </m.g>

          {/* Served counties */}
          {served.map((county) => {
            const delay = order[county.id] * 0.18;
            const isActive = active === county.id;
            return (
              <g
                key={county.id}
                onPointerEnter={() => setActive(county.id)}
                onPointerLeave={() => setActive(null)}
                className="cursor-default"
              >
                <m.path
                  d={county.d}
                  initial={{ fillOpacity: 0 }}
                  whileInView={{ fillOpacity: 1 }}
                  viewport={revealViewport}
                  transition={{ duration: 0.6, ease: easeOut, delay: 0.9 + delay }}
                  className={`transition-[fill] duration-300 ${isActive ? "fill-brand" : "fill-brand-light/85"}`}
                />
                <m.path
                  d={county.d}
                  fill="none"
                  stroke="var(--brand)"
                  strokeWidth={2}
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={revealViewport}
                  transition={{ ...drawTransition, delay }}
                />
              </g>
            );
          })}

          {/* County labels */}
          {served.map((county) => (
            <m.text
              key={county.id}
              x={county.labelX}
              y={county.labelY}
              textAnchor="middle"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={revealViewport}
              transition={{ duration: 0.5, delay: 1.4 + order[county.id] * 0.18 }}
              className="pointer-events-none fill-white text-[24px] font-bold tracking-wide sm:text-[19px]"
              style={{ paintOrder: "stroke", stroke: "rgb(22 58 122 / 0.35)", strokeWidth: 3 }}
            >
              {county.name}
            </m.text>
          ))}

          {/* Nearby cities for orientation */}
          {landmarks.map((place) => (
            <g key={place.name} className="pointer-events-none">
              <circle cx={place.x} cy={place.y} r={3.5} fill="var(--muted)" />
              <text x={place.x + 9} y={place.y + 5} className="fill-muted text-[20px] font-semibold sm:text-[16px]">
                {place.name}
              </text>
            </g>
          ))}

          {/* Office */}
          <m.g
            initial={{ opacity: 0, y: -14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={revealViewport}
            transition={{ duration: 0.6, ease: easeOut, delay: 2.2 }}
            className="pointer-events-none"
          >
            <m.circle
              cx={office.x}
              cy={office.y}
              r={7}
              fill="none"
              stroke="#ffffff"
              strokeWidth={2}
              animate={{ r: [7, 20], opacity: [0.9, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut", delay: 2.8 }}
            />
            <circle cx={office.x} cy={office.y} r={6} fill="var(--brand-deep)" stroke="#ffffff" strokeWidth={2.5} />
          </m.g>

          {/* Scale bar */}
          <g transform={`translate(24 ${height - 28})`} className="pointer-events-none">
            <rect width={SCALE_BAR_KM * pxPerKm} height={6} fill="var(--background)" stroke="var(--foreground)" />
            <rect width={(SCALE_BAR_KM / 2) * pxPerKm} height={6} fill="var(--foreground)" />
            <text y={-6} className="fill-foreground text-[15px] font-semibold">
              0
            </text>
            <text x={SCALE_BAR_KM * pxPerKm} y={-6} textAnchor="middle" className="fill-foreground text-[15px] font-semibold">
              {SCALE_BAR_KM} km
            </text>
          </g>

          {/* North arrow */}
          <g transform={`translate(${width - 36} 34)`} className="pointer-events-none fill-foreground">
            <path d="M0 -18 L8 6 L0 1 L-8 6 Z" />
            <text y={24} textAnchor="middle" className="text-[16px] font-bold">
              N
            </text>
          </g>
        </svg>
        <figcaption className="relative mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-1 text-xs text-muted">
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className="size-3 rounded-full border-2 border-white bg-brand-deep ring-1 ring-brand-deep" />
            Biuro: Podrzecze pod Gostyniem
          </span>
          <span>Granice powiatów: Państwowy Rejestr Granic, GUGiK</span>
        </figcaption>
      </figure>

      <div>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          {servedCounties.map((county) => {
            const isActive = active === county.id;
            return (
              <li
                key={county.id}
                onPointerEnter={() => setActive(county.id)}
                onPointerLeave={() => setActive(null)}
                className={`flex items-center gap-4 rounded-2xl border px-4 py-3 transition-colors sm:py-4 ${
                  isActive ? "border-brand bg-brand-tint" : "border-border bg-background"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`size-4 shrink-0 rounded-sm transition-colors ${isActive ? "bg-brand" : "bg-brand-light"}`}
                />
                <span>
                  <span className="block text-lg font-bold text-foreground">{county.name}</span>
                  <span className="block text-sm text-muted">siedziba: {county.seat}</span>
                </span>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 flex items-start gap-3 text-muted">
          <PhoneIcon className="mt-0.5 size-5 shrink-0 text-brand" />
          <span>
            Pracujesz poza tymi powiatami? Zadzwoń, a ustalimy, czy mogę pomóc.
          </span>
        </p>
      </div>
    </div>
  );
}

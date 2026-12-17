"use client";

import { m } from "motion/react";
import { drawTransition, easeOut } from "./easing";

/** Control points of a small triangulation network (viewBox 0 0 400 400). */
const points = {
  a: { x: 92, y: 150, label: "1001", labelDx: 12, labelDy: -8 },
  b: { x: 214, y: 92, label: "1002", labelDx: 34, labelDy: -14 },
  c: { x: 316, y: 176, label: "1003", labelDx: 12, labelDy: -8 },
  d: { x: 268, y: 304, label: "1004", labelDx: 12, labelDy: -8 },
  e: { x: 122, y: 284, label: "1005", labelDx: 20, labelDy: 16 },
} as const;

type PointId = keyof typeof points;

const network: [PointId, PointId][] = [
  ["a", "b"],
  ["b", "c"],
  ["c", "a"],
  ["a", "e"],
  ["e", "c"],
  ["c", "d"],
  ["d", "e"],
];

/** A single closed contour; drawn several times at different scales. */
const contour =
  "M200 92 C 262 88, 318 126, 322 190 C 326 252, 290 312, 222 318 C 160 324, 96 296, 84 236 C 72 172, 134 96, 200 92 Z";
const contourScales = [1.18, 0.92, 0.68, 0.44];

const station = points.e;
const target = points.b;

/**
 * Hero illustration: contour lines, a triangulation network and a total
 * station sighting a target, all drawing themselves on load.
 */
export function SurveyGraphic() {
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true" className="size-full text-white">
      <defs>
        <pattern id="survey-grid" width="25" height="25" patternUnits="userSpaceOnUse">
          <path d="M25 0H0V25" fill="none" stroke="currentColor" strokeOpacity="0.08" />
        </pattern>
        <clipPath id="survey-disc">
          <circle cx="200" cy="200" r="200" />
        </clipPath>
      </defs>

      <g clipPath="url(#survey-disc)">
        <rect width="400" height="400" fill="url(#survey-grid)" />

        {/* Contour lines */}
        {contourScales.map((scale, index) => (
          <g key={scale} transform={`translate(200 205) scale(${scale}) translate(-200 -205)`}>
            <m.path
              d={contour}
              fill="none"
              stroke="currentColor"
              strokeOpacity={0.18 + index * 0.06}
              strokeWidth={1.2}
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ ...drawTransition, duration: 2.2, delay: 0.1 + index * 0.18 }}
            />
          </g>
        ))}

        {/* Triangulation network */}
        {network.map(([from, to], index) => (
          <m.line
            key={`${from}-${to}`}
            x1={points[from].x}
            y1={points[from].y}
            x2={points[to].x}
            y2={points[to].y}
            stroke="#aebfe3"
            strokeWidth={1.4}
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.9 }}
            transition={{ duration: 0.7, ease: easeOut, delay: 0.9 + index * 0.16 }}
          />
        ))}

        {/* Line of sight from the instrument to the target */}
        <m.line
          x1={station.x}
          y1={station.y}
          x2={target.x}
          y2={target.y}
          stroke="currentColor"
          strokeWidth={1.4}
          strokeDasharray="4 6"
          initial={{ opacity: 0, strokeDashoffset: 0 }}
          animate={{ opacity: 1, strokeDashoffset: -60 }}
          transition={{
            opacity: { delay: 2.3, duration: 0.4 },
            strokeDashoffset: { delay: 2.3, duration: 3, repeat: Infinity, ease: "linear" },
          }}
        />
      </g>

      {/* Control point markers */}
      {(Object.keys(points) as PointId[]).map((id, index) => {
        const point = points[id];
        return (
          <m.g
            key={id}
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: easeOut, delay: 0.7 + index * 0.12 }}
            style={{ transformOrigin: `${point.x}px ${point.y}px` }}
          >
            {id !== "e" && (<path
              d={`M${point.x} ${point.y - 9} L${point.x + 8} ${point.y + 5} L${point.x - 8} ${point.y + 5} Z`}
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinejoin="round"
            />)}
            <circle cx={point.x} cy={point.y} r={1.8} fill="currentColor" />
            <text
              x={point.x + point.labelDx}
              y={point.y + point.labelDy}
              fill="currentColor"
              fillOpacity={0.75}
              fontSize={11}
              fontWeight={600}
              letterSpacing="0.04em"
            >
              {point.label}
            </text>
          </m.g>
        );
      })}

      {/* Total station on a tripod at the station point */}
      <m.g
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: easeOut, delay: 2 }}
      >
        <g fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
          <path d={`M${station.x} ${station.y - 26} L${station.x - 15} ${station.y + 4} M${station.x} ${station.y - 26} L${station.x + 15} ${station.y + 4}`} />
          <path d={`M${station.x} ${station.y - 26} V${station.y}`} strokeDasharray="2 3" strokeOpacity={0.7} />
          <rect x={station.x - 9} y={station.y - 43} width={18} height={15} rx={2.5} fill="#1f4c9c" />
          <circle cx={station.x} cy={station.y - 35.5} r={3.2} />
        </g>
      </m.g>

      {/* Reticle locked on the target */}
      <m.g
        initial={{ opacity: 0, scale: 1.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: easeOut, delay: 2.5 }}
        style={{ transformOrigin: `${target.x}px ${target.y}px` }}
      >
        <circle cx={target.x} cy={target.y} r={20} fill="none" stroke="currentColor" strokeWidth={1.4} />
        <path
          d={`M${target.x - 30} ${target.y}h20M${target.x + 10} ${target.y}h20M${target.x} ${target.y - 30}v20M${target.x} ${target.y + 10}v20`}
          stroke="currentColor"
          strokeWidth={1.4}
          strokeLinecap="round"
        />
        <m.circle
          cx={target.x}
          cy={target.y}
          r={27}
          fill="none"
          stroke="#aebfe3"
          strokeWidth={1.2}
          strokeDasharray="3 7"
          animate={{ rotate: 360 }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: `${target.x}px ${target.y}px` }}
        />
      </m.g>

      {/* North arrow */}
      <m.g
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.85 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        fill="currentColor"
      >
        <path d="M200 26 l6 16 -6 -4 -6 4 Z" />
        <text x="200" y="58" textAnchor="middle" fontSize={11} fontWeight={700}>
          N
        </text>
      </m.g>
    </svg>
  );
}

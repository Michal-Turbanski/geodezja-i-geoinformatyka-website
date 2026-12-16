"use client";

import { animate, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { toDms } from "@/lib/coordinates";

interface GnssReadoutProps {
  latitude: number;
  longitude: number;
  label: string;
}

/**
 * Coordinates readout styled like a GNSS receiver: the values settle on the
 * final position and the status switches from searching to a fixed solution.
 */
export function GnssReadout({ latitude, longitude, label }: GnssReadoutProps) {
  const reduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(reduceMotion ? 1 : 0);

  useEffect(() => {
    if (reduceMotion) return;
    const controls = animate(0, 1, {
      duration: 2.2,
      delay: 0.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: setProgress,
    });
    return () => controls.stop();
  }, [reduceMotion]);

  const fixed = reduceMotion || progress >= 1;
  // Start a little off the target, like a receiver converging on its position.
  const lat = latitude + (1 - progress) * 0.0123;
  const lon = longitude - (1 - progress) * 0.0167;

  return (
    <div className="inline-flex items-center gap-3 rounded-full border border-border bg-background/90 py-1.5 pl-2 pr-4 text-xs shadow-sm backdrop-blur sm:text-sm">
      <span
        className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 font-semibold tracking-wide transition-colors ${
          fixed ? "bg-brand text-white" : "bg-brand-tint text-brand"
        }`}
      >
        <span className={`size-1.5 rounded-full ${fixed ? "bg-white" : "animate-pulse bg-brand"}`} />
        {fixed ? "FIX" : "GNSS"}
      </span>
      <span className="font-semibold text-foreground">{label}</span>
      <span className="tabular-nums text-muted" aria-label={`${toDms(latitude)} N, ${toDms(longitude)} E`}>
        <span aria-hidden="true">
          {toDms(lat)} N&nbsp;&nbsp;{toDms(lon)} E
        </span>
      </span>
    </div>
  );
}

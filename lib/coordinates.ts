/** Formats decimal degrees as degrees, minutes and seconds, e.g. 51°52′47″. */
export function toDms(decimalDegrees: number): string {
  const absolute = Math.abs(decimalDegrees);
  const degrees = Math.floor(absolute);
  const minutesFloat = (absolute - degrees) * 60;
  const minutes = Math.floor(minutesFloat);
  const seconds = Math.round((minutesFloat - minutes) * 60);

  const pad = (value: number) => String(value).padStart(2, "0");
  return `${degrees}°${pad(minutes)}′${pad(seconds)}″`;
}

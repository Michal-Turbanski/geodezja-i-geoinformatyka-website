import Image from "next/image";

interface LogoProps {
  /** "color" for light backgrounds, "light" for the navy footer. */
  variant?: "color" | "light";
  className?: string;
  priority?: boolean;
}

/** Company logo, converted to SVG from the original vector artwork (aspect ratio 564:180). */
export function Logo({ variant = "color", className, priority = false }: LogoProps) {
  return (
    <Image
      src={variant === "color" ? "/images/logo.svg" : "/images/logo-light.svg"}
      alt="Geodezja i Geoinformatyka Anna Turbańska-Guźniczak"
      width={564}
      height={180}
      priority={priority}
      className={className}
    />
  );
}

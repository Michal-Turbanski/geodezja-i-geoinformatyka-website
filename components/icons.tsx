import type { SVGProps } from "react";
import type { ServiceIcon } from "@/data/services";

type IconProps = SVGProps<SVGSVGElement>;

function Icon({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="7" y="2.5" width="10" height="19" rx="2" />
      <path d="M11 18.5h2" />
    </Icon>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3" y="5.5" width="18" height="13" rx="1.5" />
      <path d="m3.5 6.5 8.5 7 8.5-7M3.5 18l6.5-6M20.5 18l-6.5-6" />
    </Icon>
  );
}

export function FacebookIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M13.5 21.5v-7.8h2.6l.4-3h-3V8.8c0-.9.3-1.5 1.5-1.5h1.6V4.6c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6v7.8h3.1Z" />
    </svg>
  );
}

export function PinIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 21.5s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10.5" r="2.3" />
    </Icon>
  );
}

export function ArrowIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Icon>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Icon>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </Icon>
  );
}

/** Line icons for the services, drawn in the style of map symbols. */
const serviceIcons: Record<ServiceIcon, (props: IconProps) => React.JSX.Element> = {
  map: (props) => (
    <Icon {...props}>
      <path d="M3 6.5 8.5 4l7 2.5L21 4v13.5L15.5 20l-7-2.5L3 20V6.5Z" />
      <path d="M8.5 4v13.5M15.5 6.5V20" />
      <path d="M5 11c1.2-.8 2.2-.8 3.5 0M15.5 13c1.5-1 3-1 4 0" strokeDasharray="1.5 1.5" />
    </Icon>
  ),
  asBuilt: (props) => (
    <Icon {...props}>
      <path d="M4 20V10l5-4 5 4v10H4Z" />
      <path d="M7.5 20v-4.5h3V20" />
      <path d="M14 20h6V13" strokeDasharray="1.6 1.6" />
      <circle cx="20" cy="11.5" r="1.5" />
    </Icon>
  ),
  stakeout: (props) => (
    <Icon {...props}>
      <circle cx="12" cy="12" r="7.5" />
      <path d="M12 2v5M12 17v5M2 12h5M17 12h5" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" />
    </Icon>
  ),
  subdivision: (props) => (
    <Icon {...props}>
      <path d="M3.5 5.5 20 4l.5 15.5L4 20 3.5 5.5Z" />
      <path d="M12 4.8 12.3 19.7" strokeDasharray="2 1.6" />
      <path d="M12.2 12.2 20.3 11.8" strokeDasharray="2 1.6" />
    </Icon>
  ),
  boundary: (props) => (
    <Icon {...props}>
      <path d="M4 18 9 6l7 3 4 9H4Z" />
      <path d="M9 6 7.6 3.8h2.8L9 6ZM4 18l-1.6-2.4h3.2L4 18ZM16 9l-1.4-2.4h2.8L16 9ZM20 18l-1.4-2.4h2.8L20 18Z" fill="currentColor" />
    </Icon>
  ),
  gis: (props) => (
    <Icon {...props}>
      <path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z" />
      <path d="m3 12 9 4.5 9-4.5" />
      <path d="m3 16.5 9 4.5 9-4.5" />
    </Icon>
  ),
};

export function ServiceIconGlyph({ icon, ...props }: IconProps & { icon: ServiceIcon }) {
  const Glyph = serviceIcons[icon];
  return <Glyph {...props} />;
}

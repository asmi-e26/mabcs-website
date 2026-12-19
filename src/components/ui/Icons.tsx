import type { ReactNode } from "react";

type IconProps = { className?: string; strokeWidth?: number };

function Svg({
  className,
  strokeWidth = 2,
  children,
}: IconProps & { children: ReactNode }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export const ArrowRight = (p: IconProps) => (
  <Svg strokeWidth={2.2} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Svg>
);

export const Check = (p: IconProps) => (
  <Svg strokeWidth={3} {...p}>
    <path d="M5 12l5 5 9-10" />
  </Svg>
);

export const Pin = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 21s-7-6.2-7-11.5A7 7 0 0119 9.5C19 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </Svg>
);

export const Shield = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z" />
    <path d="M9 12l2 2 4-4" />
  </Svg>
);

export const Drop = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 2.7s6 6.6 6 11.3a6 6 0 01-12 0c0-4.7 6-11.3 6-11.3z" />
  </Svg>
);

export const Clock = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </Svg>
);

export const Building = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6" />
  </Svg>
);

export const Phone = (p: IconProps) => (
  <Svg {...p}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2" />
  </Svg>
);

export const Mail = (p: IconProps) => (
  <Svg {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </Svg>
);

export const User = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21a8 8 0 0116 0" />
  </Svg>
);

export const WhatsApp = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 20l1.4-4A8 8 0 1112 20a8 8 0 01-4-1.1z" />
  </Svg>
);

export const Villa = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3 11l9-7 9 7v10H3z" />
  </Svg>
);

export const Tower = (p: IconProps) => (
  <Svg {...p}>
    <path d="M6 21V3h12v18M10 7h1M13 7h1M10 11h1M13 11h1M10 15h1M13 15h1" />
  </Svg>
);

export const Commercial = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3 21h18M4 21V9h16v12M8 9V5h8v4" />
  </Svg>
);

export const Marine = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3 18c2 2 4 2 6 0s4-2 6 0 4 2 6 0M6 15V8h12v7M12 8V3" />
  </Svg>
);

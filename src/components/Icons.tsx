import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const base = (props: P) => ({
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
  "aria-hidden": true as const,
  ...props,
});

/* Coffee bean — ellipse with the signature crease */
export const BeanIcon = (props: P) => (
  <svg {...base(props)}>
    <g transform="rotate(24 12 12)">
      <ellipse cx="12" cy="12" rx="6.6" ry="9.1" />
      <path d="M8.6 5c4.6 3 2.2 11 6.8 14" />
    </g>
  </svg>
);

export const BeanFilled = (props: P) => (
  <svg viewBox="0 0 24 24" aria-hidden fill="currentColor" {...props}>
    <g transform="rotate(24 12 12)">
      <path d="M12 2.9c3.65 0 6.6 4.07 6.6 9.1s-2.95 9.1-6.6 9.1-6.6-4.07-6.6-9.1S8.35 2.9 12 2.9Zm-2.9 3.4c3.9 3.3 1.9 9.4 5.6 12.6a5.7 5.7 0 0 1-2.7.7c-3.65 0-6.6-4.07-6.6-9.1 0-1.7.34-3.3.93-4.65.24.17.5.32.77.45Z" />
    </g>
  </svg>
);

/* Woven market basket */
export const BasketIcon = (props: P) => (
  <svg {...base(props)}>
    <path d="M3.5 9.5h17l-1.7 9.2a2 2 0 0 1-2 1.8H7.2a2 2 0 0 1-2-1.8L3.5 9.5Z" />
    <path d="M8 9.5 11 3.8M16 9.5 13 3.8" />
    <path d="M6 13.2h12M6.8 16.7h10.4" />
  </svg>
);

export const SearchIcon = (props: P) => (
  <svg {...base(props)}>
    <circle cx="11" cy="11" r="6.2" />
    <path d="m15.6 15.6 4.6 4.6" />
  </svg>
);

export const PlusIcon = (props: P) => (
  <svg {...base(props)}>
    <path d="M12 5.5v13M5.5 12h13" />
  </svg>
);

export const MinusIcon = (props: P) => (
  <svg {...base(props)}>
    <path d="M5.5 12h13" />
  </svg>
);

export const CloseIcon = (props: P) => (
  <svg {...base(props)}>
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
);

export const ArrowIcon = (props: P) => (
  <svg {...base(props)}>
    <path d="M4 12h15M13.5 6.5 19 12l-5.5 5.5" />
  </svg>
);

export const CheckIcon = (props: P) => (
  <svg {...base(props)}>
    <path d="m4.5 12.5 5 5L19.5 7" />
  </svg>
);

export const TruckIcon = (props: P) => (
  <svg {...base(props)}>
    <path d="M2.5 6h11v10h-11zM13.5 9.5h4.2l2.8 3.3V16h-7" />
    <circle cx="6.5" cy="17.5" r="1.8" />
    <circle cx="17" cy="17.5" r="1.8" />
  </svg>
);

/* Roasting drum with flame */
export const FlameIcon = (props: P) => (
  <svg {...base(props)}>
    <path d="M12 3.5c1 3-3.5 4.6-3.5 8.4a5.4 5.4 0 0 0 10.8 0c0-2.5-1.4-4.2-2.8-5.6-.3 1.2-.9 2-1.9 2.6.3-2-.9-4.3-2.6-5.4Z" />
  </svg>
);

export const LeafIcon = (props: P) => (
  <svg {...base(props)}>
    <path d="M5 19C5 10 11 5 19.5 4.5 19 13 14 19 5 19Z" />
    <path d="M5 19c3-5.5 7-9.5 11-11.5" />
  </svg>
);

export const MountainIcon = (props: P) => (
  <svg {...base(props)}>
    <path d="m3 18 6-10.5L12.5 13l2.5-4L21 18H3Z" />
  </svg>
);

export const DropIcon = (props: P) => (
  <svg {...base(props)}>
    <path d="M12 3.8S6 10.2 6 14.5a6 6 0 0 0 12 0C18 10.2 12 3.8 12 3.8Z" />
  </svg>
);

export const TrashIcon = (props: P) => (
  <svg {...base(props)}>
    <path d="M5 7h14M9.5 7V5a1.5 1.5 0 0 1 1.5-1.5h2A1.5 1.5 0 0 1 14.5 5v2M7 7l.8 12a2 2 0 0 0 2 1.8h4.4a2 2 0 0 0 2-1.8L17 7" />
    <path d="M10.2 11v5.5M13.8 11v5.5" />
  </svg>
);

export const CardIcon = (props: P) => (
  <svg {...base(props)}>
    <rect x="2.8" y="5.5" width="18.4" height="13" rx="2.2" />
    <path d="M2.8 10h18.4M6.5 14.5h4" />
  </svg>
);

export const PinIcon = (props: P) => (
  <svg {...base(props)}>
    <path d="M12 21s-6.8-6-6.8-11A6.8 6.8 0 0 1 12 3.2 6.8 6.8 0 0 1 18.8 10c0 5-6.8 11-6.8 11Z" />
    <circle cx="12" cy="10" r="2.4" />
  </svg>
);

export const SpinnerIcon = (props: P) => (
  <svg {...base({ ...props, className: `animate-spin ${props.className ?? ""}` })}>
    <path d="M12 3a9 9 0 1 0 9 9" />
  </svg>
);

/* Ember & Oak mark: bean inside a ring with a spark */
export const LogoMark = (props: P) => (
  <svg viewBox="0 0 40 40" fill="none" aria-hidden {...props}>
    <circle cx="20" cy="20" r="17.5" stroke="currentColor" strokeWidth="1.6" opacity="0.55" />
    <g transform="rotate(24 20 20)" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <ellipse cx="20" cy="20" rx="7" ry="9.6" />
      <path d="M16.4 12.6c4.8 3.2 2.3 11.6 7.1 14.9" />
    </g>
    <circle cx="31.5" cy="8.5" r="1.6" fill="#e9b869" stroke="none" />
  </svg>
);

/* Rotating circular stamp text */
export const StampBadge = ({ text, className }: { text: string; className?: string }) => (
  <div className={className} aria-hidden>
    <svg viewBox="0 0 120 120" className="spin-slow h-full w-full">
      <defs>
        <path id="stamp-circle" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
      </defs>
      <circle cx="60" cy="60" r="58" fill="#221812" stroke="#3d2c1c" />
      <circle cx="60" cy="60" r="30" fill="none" stroke="#d08a3f" strokeWidth="1" opacity="0.7" />
      <text
        fill="#e9b869"
        fontSize="10.5"
        fontFamily="'Spline Sans Mono', monospace"
        letterSpacing="2.6"
      >
        <textPath href="#stamp-circle">{text}</textPath>
      </text>
      <g transform="rotate(24 60 60)" stroke="#d08a3f" strokeWidth="1.7" strokeLinecap="round" fill="none">
        <ellipse cx="60" cy="60" rx="7" ry="9.5" />
        <path d="M56.4 52.6c4.8 3.2 2.3 11.6 7.1 14.9" />
      </g>
    </svg>
  </div>
);

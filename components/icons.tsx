interface IconProps {
  className?: string;
}

export function GearIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M19.4 13.6c.05-.53.05-1.07 0-1.6l1.6-1.15a.6.6 0 0 0 .17-.75l-1.5-2.6a.6.6 0 0 0-.72-.27l-1.85.63a7.6 7.6 0 0 0-1.4-.8l-.3-1.92a.6.6 0 0 0-.6-.5h-3a.6.6 0 0 0-.6.5l-.3 1.92c-.5.2-.98.47-1.4.8l-1.85-.63a.6.6 0 0 0-.72.27l-1.5 2.6a.6.6 0 0 0 .17.75l1.6 1.15c-.05.53-.05 1.07 0 1.6l-1.6 1.15a.6.6 0 0 0-.17.75l1.5 2.6c.15.26.46.37.72.27l1.85-.63c.42.33.9.6 1.4.8l.3 1.92c.05.3.3.5.6.5h3c.3 0 .55-.2.6-.5l.3-1.92c.5-.2.98-.47 1.4-.8l1.85.63c.26.1.57 0 .72-.27l1.5-2.6a.6.6 0 0 0-.17-.75l-1.6-1.15Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CrownIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="m3 8 3.2 2.4L12 5l5.8 5.4L21 8l-1.6 9.5a1 1 0 0 1-1 .8H5.6a1 1 0 0 1-1-.8L3 8Z"
        fill="currentColor"
      />
      <circle cx="3" cy="7" r="1.4" fill="currentColor" />
      <circle cx="21" cy="7" r="1.4" fill="currentColor" />
      <circle cx="12" cy="4" r="1.4" fill="currentColor" />
    </svg>
  );
}

export function ChevronDownIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="m6 9 6 6 6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HomeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M4 11.5 12 4l8 7.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6 10v8.5a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V10"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ChartIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M5 19.5V10M12 19.5V5M19 19.5v-6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function TrophyIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M8 4h8v5a4 4 0 0 1-8 0V4Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M8 5H5.5A1.5 1.5 0 0 0 4 6.5c0 2 1.5 3.5 4 3.7M16 5h2.5A1.5 1.5 0 0 1 20 6.5c0 2-1.5 3.5-4 3.7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M12 13v3.2M9 20h6M9.8 16.2h4.4l.6 3.8H9.2l.6-3.8Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ShopIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M4.5 9.5 5.6 5h12.8l1.1 4.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.5 9.5a2 2 0 0 0 4 .3 2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4-.3"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6 10v8.5a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V10"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M10 19.5v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  );
}

/** Small keycap-with-stem glyph used for switch pickers. */
export function SwitchStemIcon({
  className,
  color,
}: IconProps & { color: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect x="2" y="10" width="28" height="18" rx="5" fill="#F4EFE9" />
      <rect x="2" y="10" width="28" height="18" rx="5" stroke="#D9CFC4" strokeWidth="1" />
      <rect x="11" y="2" width="10" height="14" rx="2.5" fill={color} />
      <rect x="14" y="5" width="4" height="8" rx="1" fill="white" fillOpacity="0.55" />
    </svg>
  );
}

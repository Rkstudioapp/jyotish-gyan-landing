import React from 'react';

export function LotusDivider({ className = '' }) {
  return (
    <div className={`lotus-divider ${className}`} aria-hidden="true">
      <span className="lotus-line" />
      <svg width="34" height="20" viewBox="0 0 34 20" fill="none">
        <path
          d="M17 2C14.5 6.2 14.5 10.6 17 14C19.5 10.6 19.5 6.2 17 2Z"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="currentColor"
          fillOpacity="0.22"
        />
        <path
          d="M17 14C12.5 13 8.8 10 6.5 6.5C10.5 6.5 14 8.8 17 14Z"
          stroke="currentColor"
          strokeWidth="1.4"
          fill="currentColor"
          fillOpacity="0.14"
        />
        <path
          d="M17 14C21.5 13 25.2 10 27.5 6.5C23.5 6.5 20 8.8 17 14Z"
          stroke="currentColor"
          strokeWidth="1.4"
          fill="currentColor"
          fillOpacity="0.14"
        />
        <circle cx="17" cy="17.2" r="1.6" fill="currentColor" />
      </svg>
      <span className="lotus-line" />
    </div>
  );
}

export function BrandEmblem({ size = 34 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="brand-emblem"
    >
      <rect width="64" height="64" rx="14" fill="#6B0D16" stroke="#D6A33A" strokeWidth="2.5" />
      <circle cx="32" cy="32" r="21" stroke="#D6A33A" strokeWidth="1.6" strokeOpacity="0.9" />
      <polygon
        points="32,12 52,32 32,52 12,32"
        stroke="#D6A33A"
        strokeWidth="1.6"
        fill="#D6A33A"
        fillOpacity="0.12"
      />
      <text
        x="32"
        y="40"
        textAnchor="middle"
        fontSize="22"
        fill="#FFF2DA"
        fontFamily="Noto Serif Gujarati, serif"
        fontWeight="700"
      >
        ૐ
      </text>
    </svg>
  );
}

export function FeatureIcon({ name }) {
  const props = {
    width: 24,
    height: 24,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  };

  switch (name) {
    case 'zodiac':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="4" />
          <path d="M12 3v5M12 16v5M3 12h5M16 12h5" />
        </svg>
      );
    case 'planet':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="5" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-24 12 12)" />
        </svg>
      );
    case 'chart':
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="1.5" />
          <path d="M3 3l18 18M21 3L3 21M12 3l9 9-9 9-9-9 9-9Z" />
        </svg>
      );
    case 'star':
      return (
        <svg {...props}>
          <polygon points="12 2.5 14.9 8.6 21.5 9.5 16.7 14.1 17.9 20.7 12 17.5 6.1 20.7 7.3 14.1 2.5 9.5 9.1 8.6 12 2.5" />
        </svg>
      );
    case 'compass':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <polygon points="16.2 7.8 14.1 14.1 7.8 16.2 9.9 9.9 16.2 7.8" />
        </svg>
      );
    case 'seed':
      return (
        <svg {...props}>
          <path d="M12 21V11" />
          <path d="M12 13C12 8.5 15.5 5 20 5c0 4.5-3.5 8-8 8Z" />
          <path d="M12 15C12 11 8.8 8 4.8 8c0 4 3.2 7 7.2 7Z" />
        </svg>
      );
    case 'book':
      return (
        <svg {...props}>
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16Z" />
          <path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20" />
        </svg>
      );
    case 'layers':
      return (
        <svg {...props}>
          <polygon points="12 3 21 8 12 13 3 8 12 3" />
          <polyline points="3 12.5 12 17.5 21 12.5" />
          <polyline points="3 16.5 12 21.5 21 16.5" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
  }
}

export function CheckIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className="check-icon"
    >
      <circle cx="10" cy="10" r="9" fill="#6B0D16" fillOpacity="0.1" stroke="#D6A33A" strokeWidth="1.4" />
      <path
        d="M6.2 10.3l2.4 2.5 5.2-5.4"
        stroke="#6B0D16"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowRightIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M4 10h11M11 5.5l4.5 4.5L11 14.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ZoomIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.8-3.8M11 8v6M8 11h6" strokeLinecap="round" />
    </svg>
  );
}

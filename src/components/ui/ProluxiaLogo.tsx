interface ProluxiaLogoProps {
  variant?: 'light' | 'dark';
  showMark?: boolean;
}

export function ProluxiaLogo({ variant = 'dark', showMark = true }: ProluxiaLogoProps) {
  const textColor = variant === 'light' ? 'text-[#FAF9F6]' : 'text-[#141414]';

  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      {showMark && (
        <svg
          width="32"
          height="32"
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect width="64" height="64" fill="#141414" />
          <rect x="2.5" y="2.5" width="59" height="59" stroke="#B59A68" strokeWidth="1.5" />
          <path
            d="M18 46C18 33 24 22 36 18C41 16.5 46 18.5 46 23.5C46 29 40 32.5 33 32.5C27 32.5 23 36 23 42.5"
            stroke="#B59A68"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M18 27C21 20 27 16 34 16C42 16 48 21 48 29C48 37.5 41 44 33 46.5"
            stroke="#B59A68"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.82"
          />
          <path
            d="M29 46C34 40 39 36 46 37"
            stroke="#B59A68"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      )}
      <span
        className={`font-display text-xl sm:text-2xl font-semibold tracking-[0.22em] uppercase ${textColor}`}
      >
        PROLUXIA
      </span>
    </span>
  );
}

interface ProluxiaLogoProps {
  variant?: 'light' | 'dark';
  showMark?: boolean;
}

export function ProluxiaLogo({ variant = 'dark', showMark = false }: ProluxiaLogoProps) {
  const textColor = variant === 'light' ? 'text-[#FFFFFF]' : 'text-[#0B0B0B]';

  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      {showMark && (
        <svg
          width="28"
          height="28"
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect width="64" height="64" fill="#0B0B0B" />
          <rect x="2.5" y="2.5" width="59" height="59" stroke="#B89B5E" strokeWidth="1.5" />
          <path
            d="M18 46C18 33 24 22 36 18C41 16.5 46 18.5 46 23.5C46 29 40 32.5 33 32.5C27 32.5 23 36 23 42.5"
            stroke="#B89B5E"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M18 27C21 20 27 16 34 16C42 16 48 21 48 29C48 37.5 41 44 33 46.5"
            stroke="#B89B5E"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.82"
          />
          <path
            d="M29 46C34 40 39 36 46 37"
            stroke="#B89B5E"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      )}
      <span
        className={`font-display text-xl sm:text-[1.65rem] font-medium tracking-[0.28em] uppercase ${textColor}`}
      >
        PROLUXIA
      </span>
    </span>
  );
}

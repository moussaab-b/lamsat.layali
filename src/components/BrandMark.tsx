import React from 'react';

interface BrandMarkProps {
  logoUrl: string;
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  logoUrl,
  size = 'sm',
  showWordmark = true,
}) => {
  const dimensionClass =
    size === 'lg' ? 'h-16 w-16' : size === 'md' ? 'h-11 w-11' : 'h-9 w-9';

  if (logoUrl) {
    return (
      <span className="inline-flex items-center gap-3 shrink-0">
        <img
          src={logoUrl}
          alt="Sweet Atelier Agadir"
          referrerPolicy="no-referrer"
          className={`${dimensionClass} object-contain shrink-0`}
        />
        {showWordmark && (
          <span className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#241C1A] whitespace-nowrap">
            Sweet Atelier Agadir
          </span>
        )}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-3 shrink-0">
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`${dimensionClass} shrink-0`}
      >
        <circle cx="32" cy="32" r="30" stroke="#B48A4E" strokeWidth="1.25" />
        <circle cx="32" cy="32" r="25.5" stroke="#E2C7C9" strokeWidth="1" />
        <path
          d="M22 41C24.5 43.2 28 44.5 32 44.5C36 44.5 39.5 43.2 42 41"
          stroke="#B48A4E"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <text
          x="32"
          y="36"
          textAnchor="middle"
          fill="#241C1A"
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: '21px',
            fontWeight: 600,
            letterSpacing: '0.04em',
          }}
        >
          SA
        </text>
      </svg>
      {showWordmark && (
        <span className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#241C1A] whitespace-nowrap">
          Sweet Atelier Agadir
        </span>
      )}
    </span>
  );
};

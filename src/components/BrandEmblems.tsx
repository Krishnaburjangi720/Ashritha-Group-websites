export function SupermarketLogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" aria-hidden="true" className={className}>
      <circle cx="22" cy="22" r="22" fill="#FFBF38" />
      <path
        d="M22 35c-8.5 0-12-6-11-14 5 0 9 2 11 6 2-4 6-6 11-6 1 8-2.5 14-11 14z"
        fill="#14583F"
      />
      <path d="M22 24c-3-4-3-10 0-15 3 5 3 11 0 15z" fill="#B63824" />
    </svg>
  );
}

export function ChitFundsLogoMark({ className }: { className?: string }) {
  const dots = Array.from({ length: 12 }, (_, idx) => {
    const angle = (idx * Math.PI) / 6;
    return {
      cx: (23 + 19 * Math.cos(angle)).toFixed(1),
      cy: (23 + 19 * Math.sin(angle)).toFixed(1),
    };
  });

  return (
    <svg viewBox="0 0 46 46" aria-hidden="true" className={className}>
      {dots.map((dot, idx) => (
        <circle key={idx} cx={dot.cx} cy={dot.cy} r="2.6" fill="#B68C47" />
      ))}
      <path
        d="M14.5 31 23 13l8.5 18M18 25.5h10"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
      />
    </svg>
  );
}

export function BasketDockIcon() {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 13h24l-2.5 13a2 2 0 0 1-2 1.5h-15a2 2 0 0 1-2-1.5z" />
      <path d="M10 13l4-8M22 13l-4-8M13 18v5M19 18v5" />
    </svg>
  );
}

export function CoinsDockIcon() {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <ellipse cx="16" cy="8" rx="10" ry="4" />
      <path d="M6 8v8c0 2.2 4.5 4 10 4s10-1.8 10-4V8M6 16v8c0 2.2 4.5 4 10 4s10-1.8 10-4v-8" />
    </svg>
  );
}

export function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M8 24h31M26 10l14 14-14 14" />
    </svg>
  );
}

export function MenuBarsIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M3 8h18M3 16h18" />
    </svg>
  );
}

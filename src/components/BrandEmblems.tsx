import { groupData } from '../data';

export function AshrithaGroupLogo({
  variant = 'header',
  decorative = true,
  className = '',
}: {
  variant?: 'header' | 'cf-header' | 'seal';
  decorative?: boolean;
  className?: string;
}) {
  const variantClass =
    variant === 'cf-header'
      ? 'brand-crest brand-crest--cf'
      : variant === 'seal'
        ? 'brand-crest brand-crest--seal'
        : 'brand-crest';

  return (
    <img
      src={groupData.logo}
      alt={decorative ? '' : groupData.logoAlt}
      aria-hidden={decorative ? true : undefined}
      className={`${variantClass} ${className}`.trim()}
    />
  );
}

export function SupermarketLogoMark({ className }: { className?: string }) {
  return <AshrithaGroupLogo variant="header" className={className} />;
}

export function ChitFundsLogoMark({ className }: { className?: string }) {
  return <AshrithaGroupLogo variant="cf-header" className={className} />;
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

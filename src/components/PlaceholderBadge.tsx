interface PlaceholderBadgeProps {
  label: string;
  variant?: 'sm' | 'cf';
  className?: string;
}

export function PlaceholderBadge({
  label,
  variant = 'sm',
  className = '',
}: PlaceholderBadgeProps) {
  const baseClass = variant === 'sm' ? 'sm-draft' : 'cf-ill';
  return <span className={`${baseClass} ${className}`.trim()}>{label}</span>;
}

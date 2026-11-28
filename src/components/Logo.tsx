import { useId } from 'react';

/**
 * The MK mark: a flat-top hexagon (same shape as the hero photo) with a monogram "M"
 * and a blinking terminal underscore. On mount the outline and the M draw themselves;
 * on hover the hexagon turns 60° — it lands on itself, so it reads as a quiet "click".
 */
export const Logo = ({ size = 32, animated = true, className = '' }: { size?: number; animated?: boolean; className?: string }) => {
  const id = useId().replace(/:/g, '');
  return (
    <svg
      viewBox="0 0 40 40" width={size} height={size} role="img" aria-label="Mehedy Kawser logo"
      className={`mk-logo ${animated ? 'mk-logo--animated' : ''} ${className}`}
    >
      <defs>
        <linearGradient id={`mk-g-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: 'hsl(var(--primary))' }} />
          <stop offset="1" style={{ stopColor: 'hsl(var(--primary) / 0.55)' }} />
        </linearGradient>
      </defs>
      <g className="mk-logo__hex">
        <polygon
          points="10.5,2.5 29.5,2.5 38.5,20 29.5,37.5 10.5,37.5 1.5,20"
          style={{ fill: 'hsl(var(--primary) / 0.08)' }} stroke={`url(#mk-g-${id})`} strokeWidth="2" strokeLinejoin="round"
          pathLength={100} className="mk-logo__outline"
        />
      </g>
      <path
        d="M12.5 27V13.5l7.5 9 7.5-9V27" fill="none" style={{ stroke: 'hsl(var(--foreground))' }} strokeWidth="2.6"
        strokeLinecap="round" strokeLinejoin="round" pathLength={100} className="mk-logo__m"
      />
      <rect x="12.5" y="30.2" width="6.5" height="2.2" rx="1.1" style={{ fill: 'hsl(var(--primary))' }} className="mk-logo__caret" />
    </svg>
  );
};

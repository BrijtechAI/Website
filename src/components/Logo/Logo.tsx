/**
 * BrijTech logo — "Brij" is a bridge.
 * A geometric B built from two bridge arcs on a single pylon (the stem).
 * The B's middle bar extends past the bowls as a bridge deck and ends in
 * the signal-orange agent node: the agent that crosses between your tools.
 * Sharp square caps, one accent colour, legible down to 16px (favicon).
 */
export type LogoVariant = 'ink' | 'paper' | 'orange';

const COLORS: Record<LogoVariant, { main: string; node: string }> = {
  ink: { main: '#111111', node: '#ff6a13' },
  paper: { main: '#f7f7f5', node: '#ff6a13' },
  orange: { main: '#ff6a13', node: '#111111' },
};

export function LogoMark({
  variant = 'ink',
  size = 32,
  className = '',
  title,
}: {
  variant?: LogoVariant;
  size?: number | string;
  className?: string;
  title?: string;
}) {
  const c = COLORS[variant];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {/* pylon */}
      <path d="M14 7v50" stroke={c.main} strokeWidth="9" strokeLinecap="square" />
      {/* upper bridge arc */}
      <path d="M14 11h19a10.5 10.5 0 0 1 0 21H14" stroke={c.main} strokeWidth="9" strokeLinecap="square" />
      {/* lower bridge arc */}
      <path d="M14 32h21a10.5 10.5 0 0 1 0 21H14" stroke={c.main} strokeWidth="9" strokeLinecap="square" />
      {/* deck extending to the agent node */}
      <path d="M40 32h11" stroke={c.node} strokeWidth="5" strokeLinecap="square" />
      <circle cx="56" cy="32" r="5.5" fill={c.node} />
    </svg>
  );
}

export function Logo({
  variant = 'ink',
  size = 32,
  wordmark = true,
  className = '',
  wordmarkClassName = '',
}: {
  variant?: LogoVariant;
  /** Mark height in px; wordmark scales with it. */
  size?: number;
  wordmark?: boolean;
  className?: string;
  wordmarkClassName?: string;
}) {
  const textColor = variant === 'paper' ? 'text-paper' : variant === 'orange' ? 'text-signal' : 'text-ink';
  return (
    <span className={`inline-flex items-center ${className}`} style={{ gap: Math.max(8, size * 0.32) }}>
      <LogoMark variant={variant} size={size} />
      {wordmark && (
        <span
          className={`font-display font-extrabold uppercase leading-none tracking-[-0.04em] ${textColor} ${wordmarkClassName}`}
          style={{ fontSize: size * 0.72 }}
        >
          BrijTech<span className="text-signal">.</span>
        </span>
      )}
    </span>
  );
}

export default Logo;

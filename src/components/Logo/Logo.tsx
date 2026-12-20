import { motion, useReducedMotion } from 'framer-motion';

/**
 * BrijTech logo, Aperture B + lowercase wordmark (samples 08 + 07).
 * Mark: two segmented aperture rings form the bowls of a B on a solid
 * stem; one segment is signal orange, the agent in the iris.
 * Wordmark: lowercase "brijtech." in Albert Sans extrabold, orange i
 * and full stop. Animations are transform/opacity only and respect
 * prefers-reduced-motion (see globals.css .bt-aperture-* rules).
 */
export type LogoVariant = 'ink' | 'paper' | 'orange';
export type LogoAnimate = 'load' | 'hover' | 'idle' | 'splash' | 'none';

const COLORS: Record<LogoVariant, { main: string; node: string }> = {
  ink: { main: '#111111', node: '#ff6a13' },
  paper: { main: '#f7f7f5', node: '#ff6a13' },
  orange: { main: '#ff6a13', node: '#111111' },
};

/** Aperture B mark. Bowls rotate around their own centres when animated. */
export function LogoMark({
  variant = 'ink',
  size = 32,
  className = '',
  title,
  animate = 'none',
}: {
  variant?: LogoVariant;
  size?: number | string;
  className?: string;
  title?: string;
  animate?: LogoAnimate;
}) {
  const c = COLORS[variant];
  const anim = animate === 'none' ? '' : `bt-aperture bt-aperture-${animate}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={`${anim} ${className}`}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {/* stem */}
      <rect x="11" y="7" width="8.5" height="50" fill={c.main} />
      {/* upper aperture bowl, 5 segments */}
      <g className="bt-bowl bt-bowl-top">
        <circle cx="34" cy="19" r="11" stroke={c.main} strokeWidth="7.5"
          strokeDasharray="9.8 4" transform="rotate(-18 34 19)" />
        {/* orange segment, upper right */}
        <path d="M41.8 11.2 A11 11 0 0 1 44.8 21.3" stroke={c.node} strokeWidth="7.5" />
      </g>
      {/* lower aperture bowl, 5 segments, larger */}
      <g className="bt-bowl bt-bowl-bottom">
        <circle cx="36" cy="43.5" r="12.5" stroke={c.main} strokeWidth="7.5"
          strokeDasharray="11.2 4.5" transform="rotate(14 36 43.5)" />
      </g>
    </svg>
  );
}

const LETTERS = 'brijtech'.split('');

export function Logo({
  variant = 'ink',
  size = 32,
  wordmark = true,
  className = '',
  wordmarkClassName = '',
  animate = 'none',
}: {
  variant?: LogoVariant;
  /** Mark height in px; wordmark scales with it. */
  size?: number;
  wordmark?: boolean;
  className?: string;
  wordmarkClassName?: string;
  animate?: LogoAnimate;
}) {
  const reduce = useReducedMotion();
  const textColor = variant === 'paper' ? 'text-paper' : variant === 'orange' ? 'text-signal' : 'text-ink';
  const stagger = !reduce && (animate === 'load' || animate === 'splash');
  const baseDelay = animate === 'splash' ? 0.35 : 0.15;
  return (
    <span
      className={`bt-logo inline-flex items-center ${animate === 'hover' || animate === 'load' ? 'bt-logo-hover' : ''} ${className}`}
      style={{ gap: Math.max(8, size * 0.3) }}
      aria-label="brijtech."
      role="img"
    >
      <LogoMark variant={variant} size={size} animate={animate} />
      {wordmark && (
        <span
          aria-hidden
          className={`-mb-[0.16em] pb-[0.16em] font-display font-extrabold lowercase leading-[1.08] tracking-[-0.045em] ${textColor} ${wordmarkClassName}`}
          style={{ fontSize: size * 0.8 }}
        >
          {LETTERS.map((ch, i) => (
            <motion.span
              key={i}
              className={`inline-block ${ch === 'i' ? 'text-signal' : ''}`}
              initial={stagger ? { y: '55%', opacity: 0 } : false}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.45, delay: baseDelay + i * 0.045, ease: [0.22, 1, 0.36, 1] }}
            >
              {ch}
            </motion.span>
          ))}
          <motion.span
            className="inline-block text-signal"
            initial={stagger ? { y: '-90%', opacity: 0, scale: 0.4 } : false}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 380, damping: 13, delay: baseDelay + LETTERS.length * 0.045 + 0.05 }}
          >
            .
          </motion.span>
        </span>
      )}
    </span>
  );
}

export function Wordmark({ variant = 'ink', fontSize, animate = 'none', className = '' }: {
  variant?: LogoVariant; fontSize?: number; animate?: LogoAnimate; className?: string;
}) {
  const reduce = useReducedMotion();
  const textColor = variant === 'paper' ? 'text-paper' : variant === 'orange' ? 'text-signal' : 'text-ink';
  const stagger = !reduce && (animate === 'load' || animate === 'splash');
  const baseDelay = animate === 'splash' ? 0.35 : 0.15;
  return (
    <span aria-label="brijtech." role="img" className={`-mb-[0.16em] inline-block pb-[0.16em] font-display font-extrabold lowercase leading-[1.08] tracking-[-0.045em] ${textColor} ${className}`} style={fontSize ? { fontSize } : undefined}>
      {LETTERS.map((ch, i) => (
        <motion.span key={i} aria-hidden className={`inline-block ${ch === 'i' ? 'text-signal' : ''}`}
          initial={stagger ? { y: '55%', opacity: 0 } : false} animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.45, delay: baseDelay + i * 0.045, ease: [0.22, 1, 0.36, 1] }}>{ch}</motion.span>
      ))}
      <motion.span aria-hidden className="inline-block text-signal"
        initial={stagger ? { y: '-90%', opacity: 0, scale: 0.4 } : false} animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 380, damping: 13, delay: baseDelay + LETTERS.length * 0.045 + 0.05 }}>.</motion.span>
    </span>
  );
}

/** Animated logo lockup, props: size, variant, animate load|hover|idle|splash|none. */
export function AnimatedLogo(props: {
  size?: number;
  variant?: LogoVariant;
  animate?: LogoAnimate;
  wordmark?: boolean;
  className?: string;
}) {
  return <Logo {...props} animate={props.animate ?? 'load'} />;
}

export default Logo;

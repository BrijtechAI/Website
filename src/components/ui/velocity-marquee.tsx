import { useRef } from 'react';
import {
  motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll,
  useSpring, useTransform, useVelocity, wrap,
} from 'framer-motion';

/** Scroll-velocity marquee: idles at base speed, accelerates and flips
 *  direction with scroll velocity, skews slightly under speed. */
export default function VelocityMarquee({ items, className = '' }: { items: string[]; className?: string }) {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], { clamp: false });
  const x = useTransform(baseX, (v) => `${wrap(-25, 0, v)}%`);
  const skewX = useTransform(smoothVelocity, [-1200, 1200], [3, -3]);
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let moveBy = direction.current * 1.6 * (delta / 1000);
    const vf = velocityFactor.get();
    if (vf < 0) direction.current = -1;
    else if (vf > 0) direction.current = 1;
    moveBy += direction.current * Math.abs(vf) * (delta / 1000) * 2.2;
    baseX.set(baseX.get() + moveBy);
  });

  const row = (copy: number) => (
    <span key={copy} className="flex shrink-0" aria-hidden={copy > 0}>
      {items.map((m) => (
        <span key={`${copy}-${m}`} className="flex items-center">
          {m}<span className="mx-6 text-signal">✳</span>
        </span>
      ))}
    </span>
  );

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        style={reduce ? undefined : { x, skewX }}
        className="flex w-max whitespace-nowrap font-display text-lg font-bold uppercase tracking-tight"
      >
        {[0, 1, 2, 3].map(row)}
      </motion.div>
    </div>
  );
}

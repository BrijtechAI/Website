import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

/** Custom cursor (21st.dev cursor pattern): orange dot + trailing ring.
 *  Grows with a mono label over [data-cursor] / links / buttons.
 *  Pointer-fine devices only; native cursor stays visible and usable;
 *  disabled for reduced motion and touch. */
export default function CustomCursor() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState('');
  const [down, setDown] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 260, damping: 24, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 260, damping: 24, mass: 0.6 });

  useEffect(() => {
    if (reduce) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    setEnabled(true);
    const move = (e: MouseEvent) => {
      x.set(e.clientX); y.set(e.clientY);
      const t = e.target as HTMLElement | null;
      const tagged = t?.closest?.('[data-cursor]') as HTMLElement | null;
      if (tagged) setLabel(tagged.dataset.cursor || 'Open');
      else if (t?.closest?.('a, button, summary, [role="tab"]')) setLabel('•');
      else setLabel('');
    };
    const dn = () => setDown(true);
    const up = () => setDown(false);
    window.addEventListener('mousemove', move, { passive: true });
    window.addEventListener('mousedown', dn);
    window.addEventListener('mouseup', up);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mousedown', dn);
      window.removeEventListener('mouseup', up);
    };
  }, [reduce, x, y]);

  if (!enabled) return null;
  const active = label !== '';
  return (
    <>
      <motion.div aria-hidden style={{ x, y }}
        className="pointer-events-none fixed left-0 top-0 z-[95] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal" />
      <motion.div aria-hidden style={{ x: ringX, y: ringY }}
        animate={{
          width: active ? (label.length > 1 ? 72 : 44) : 34,
          height: active ? (label.length > 1 ? 72 : 44) : 34,
          scale: down ? 0.85 : 1,
          backgroundColor: active && label.length > 1 ? 'rgba(255,106,19,0.92)' : 'rgba(255,106,19,0)',
        }}
        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
        className="pointer-events-none fixed left-0 top-0 z-[94] flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-signal">
        {active && label.length > 1 && (
          <span className="font-kicker text-[10px] font-medium uppercase tracking-[0.14em] text-ink">{label}</span>
        )}
      </motion.div>
    </>
  );
}

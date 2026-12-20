import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { LogoMark, Wordmark } from '../Logo/Logo';

/** Splash screen: aperture B iris opens, "brijtech." letters stagger in,
 *  mono tagline + progress, panel wipes up revealing the hero.
 *  First load only (sessionStorage), ~1.4s max, click/key skip,
 *  ?skip-intro bypasses, reduced-motion = no splash. Page content stays
 *  in the DOM underneath (SEO/no-JS safe). */
export default function Preloader() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (new URLSearchParams(window.location.search).has('skip-intro')) return false;
    try { return !sessionStorage.getItem('bt-intro'); } catch { return false; }
  });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!show) return;
    if (reduce) { setShow(false); return; }
    try { sessionStorage.setItem('bt-intro', '1'); } catch { /* private mode */ }
    const start = performance.now();
    let raf = 0;
    let done: ReturnType<typeof setTimeout>;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1050);
      setCount(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else done = setTimeout(() => setShow(false), 180);
    };
    raf = requestAnimationFrame(tick);
    const skip = () => setShow(false);
    window.addEventListener('keydown', skip);
    return () => { cancelAnimationFrame(raf); clearTimeout(done); window.removeEventListener('keydown', skip); };
  }, [show, reduce]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="status" aria-label="Loading BrijTech"
          onClick={() => setShow(false)}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          className="grain grain-dark fixed inset-0 z-[90] flex cursor-pointer flex-col overflow-hidden bg-ink px-5 py-8 text-paper md:px-10"
        >
          <div className="relative z-10 flex items-center justify-between font-kicker text-[11px] uppercase tracking-[0.2em] text-paper/55">
            <span className="hidden sm:inline">AI first development studio</span><span className="sm:hidden">brijtech.</span>
            <span>Click to skip</span>
          </div>

          <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-7 text-center">
            <motion.div
              initial={{ scale: 0.82, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <LogoMark variant="paper" size="clamp(6rem,18vw,10.5rem)" animate="splash" />
            </motion.div>
            <div className="-mb-[0.22em] overflow-hidden pb-[0.22em] pt-1">
              <Wordmark variant="paper" animate="splash" className="block text-[clamp(2.8rem,9vw,5.5rem)]" />
            </div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="font-kicker text-[11px] uppercase tracking-[0.34em] text-paper/60"
            >
              AI Agents <span className="text-signal">·</span> Automation <span className="text-signal">·</span> Software
            </motion.p>
          </div>

          <div className="relative z-10">
            <div className="flex items-baseline justify-between font-kicker text-[11px] uppercase tracking-[0.2em] text-paper/55">
              <span>Opening the aperture</span>
              <span className="font-display text-4xl font-extrabold tracking-tight text-paper">{count}<span className="text-signal">%</span></span>
            </div>
            <div className="mt-3 h-[3px] bg-paper/15">
              <div className="h-full bg-signal transition-[width] duration-100 ease-linear" style={{ width: `${count}%` }} />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

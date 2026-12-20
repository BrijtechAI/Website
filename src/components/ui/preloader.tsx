import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { LogoMark } from '../Logo/Logo';

const WORDS = ['agents', 'automation', 'software', 'brijtech.'];

/** First-load intro (21st.dev preloader pattern): logo mark + word cycle +
 *  counter, ink panel wipes up. Once per session, skippable by click/key,
 *  ?skip-intro bypasses, reduced-motion disables. Hard cap ~1.1s. */
export default function Preloader() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (new URLSearchParams(window.location.search).has('skip-intro')) return false;
    try { return !sessionStorage.getItem('bt-intro'); } catch { return false; }
  });
  const [count, setCount] = useState(0);
  const [word, setWord] = useState(0);

  useEffect(() => {
    if (!show) return;
    if (reduce) { setShow(false); return; }
    try { sessionStorage.setItem('bt-intro', '1'); } catch { /* private mode */ }
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 900);
      setCount(Math.round(p * 100));
      setWord(Math.min(WORDS.length - 1, Math.floor(p * WORDS.length)));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setShow(false), 140);
    };
    raf = requestAnimationFrame(tick);
    const skip = () => setShow(false);
    window.addEventListener('keydown', skip);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('keydown', skip); };
  }, [show, reduce]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="status" aria-label="Loading BrijTech"
          onClick={() => setShow(false)}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          className="grain grain-dark fixed inset-0 z-[90] flex cursor-pointer flex-col justify-between overflow-hidden bg-ink px-5 py-8 text-paper md:px-10"
        >
          <div className="relative z-10 flex items-center justify-between font-kicker text-[11px] uppercase tracking-[0.2em] text-paper/55">
            <span>AI-first development studio</span>
            <span>Click to skip</span>
          </div>
          <div className="relative z-10 flex items-end gap-5 md:gap-8">
            <motion.div initial={{ opacity: 0, y: 24, rotate: -4 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
              <LogoMark variant="paper" size="clamp(4.5rem,14vw,10rem)" />
            </motion.div>
            <div className="overflow-hidden pb-2">
                <motion.p key={WORDS[word]}
                  initial={{ y: '60%', opacity: 0 }} animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className={`font-display text-[clamp(2.6rem,9vw,7.5rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.04em] ${word === WORDS.length - 1 ? 'text-paper' : 'font-serif font-normal normal-case italic tracking-normal text-signal'}`}>
                  {WORDS[word]}
                </motion.p>
            </div>
          </div>
          <div className="relative z-10">
            <div className="flex items-baseline justify-between font-kicker text-[11px] uppercase tracking-[0.2em] text-paper/55">
              <span>Loading the agent layer</span>
              <span className="font-display text-4xl font-extrabold tracking-tight text-paper">{count}<span className="text-signal">%</span></span>
            </div>
            <div className="mt-3 h-[3px] bg-paper/15">
              <div className="h-full bg-signal" style={{ width: `${count}%` }} />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

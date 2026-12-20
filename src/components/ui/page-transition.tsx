import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { LogoMark, Wordmark } from '../Logo/Logo';

const LABELS: Record<string, string> = {
  '/': 'Home', '/about': 'About', '/services': 'Services', '/portfolio': 'Work',
  '/blog': 'Blog', '/careers': 'Careers', '/contact': 'Contact',
  '/privacy': 'Privacy', '/terms': 'Terms', '/cookies': 'Cookies', '/security': 'Security',
};

/** Route-change wipe (21st.dev page-transition pattern): ink panel sweeps
 *  up with logo + mono route label, then exits upward. ~650ms total,
 *  pointer-events none so content is never trapped, scrolls to top on
 *  navigation (unless a hash target is present). Reduced-motion: instant. */
export default function PageTransition() {
  const { pathname, hash } = useLocation();
  const reduce = useReducedMotion();
  const first = useRef(true);
  const [wipe, setWipe] = useState<string | null>(null);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    if (reduce) return;
    setWipe(pathname);
    const t = setTimeout(() => setWipe(null), 680);
    return () => clearTimeout(t);
  }, [pathname, hash, reduce]);

  return (
    <AnimatePresence>
      {wipe && (
        <motion.div key={wipe} aria-hidden
          initial={{ y: '100%' }} animate={{ y: ['100%', '0%', '0%', '-100%'] }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.68, times: [0, 0.38, 0.62, 1], ease: [0.76, 0, 0.24, 1] }}
          className="grain grain-dark pointer-events-none fixed inset-0 z-[80] flex items-center justify-center bg-ink text-paper">
          <div className="relative z-10 flex items-center gap-4">
            <LogoMark variant="paper" size={48} animate="splash" />
            <span className="font-kicker text-[12px] uppercase tracking-[0.3em]">
              {LABELS[wipe] ?? 'BrijTech'}<span className="text-signal">.</span>
            </span>
          </div>
          <span className="absolute bottom-8 left-5 font-kicker text-[11px] uppercase tracking-[0.2em] text-paper/45 md:left-10">
            brijtech. — AI-first studio
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

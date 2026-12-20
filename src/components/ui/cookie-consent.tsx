import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { getConsent, setConsent } from '../../utils/analytics';

/**
 * Editorial cookie banner. Analytics loads only after Accept.
 * Reopen from the footer "Cookie settings" button, which dispatches
 * the brijtech:open-cookie-settings event.
 */
const CookieConsent: React.FC = () => {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (getConsent() === null) {
      const t = window.setTimeout(() => setOpen(true), 900);
      return () => window.clearTimeout(t);
    }
  }, []);

  useEffect(() => {
    const reopen = () => setOpen(true);
    window.addEventListener('brijtech:open-cookie-settings', reopen);
    return () => window.removeEventListener('brijtech:open-cookie-settings', reopen);
  }, []);

  const choose = (choice: 'accepted' | 'declined') => {
    setConsent(choice);
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          role="dialog"
          aria-label="Cookie consent"
          initial={reduce ? false : { y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reduce ? undefined : { y: 40, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 left-4 right-4 z-[90] border border-ink bg-paper p-5 shadow-[10px_10px_0_#111] sm:right-auto sm:max-w-md md:bottom-6 md:left-6"
        >
          <p className="font-kicker text-[11px] uppercase tracking-[0.2em] text-signal">Cookies</p>
          <p className="mt-2 font-display text-xl font-extrabold tracking-tight">Your call, literally.</p>
          <p className="mt-2 text-[15px] leading-relaxed text-ink/70">
            We use analytics cookies only if you accept, so we can see which pages help people
            start projects. Nothing loads before you choose. Read the{' '}
            <Link to="/cookies" className="underline decoration-signal underline-offset-4 hover:text-signal">
              cookie policy
            </Link>{' '}
            and{' '}
            <Link to="/privacy" className="underline decoration-signal underline-offset-4 hover:text-signal">
              privacy policy
            </Link>
            .
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => choose('accepted')}
              className="bg-ink px-5 py-2.5 font-kicker text-[12px] uppercase tracking-[0.14em] text-paper transition-colors hover:bg-signal hover:text-ink"
            >
              Accept analytics
            </button>
            <button
              type="button"
              onClick={() => choose('declined')}
              className="border border-ink px-5 py-2.5 font-kicker text-[12px] uppercase tracking-[0.14em] transition-colors hover:bg-ink hover:text-paper"
            >
              Decline
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};

export default CookieConsent;

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Send } from 'lucide-react';

/* Contact success: the sheet folds into a paper plane, flies a dotted trail,
   thank-you card lands. Original adaptation; submission itself is untouched. */
export default function PaperPlaneSuccess({ active, message, onClose }: { active: boolean; message: string; onClose: () => void }) {
  const reduce = useReducedMotion();
  const [stage, setStage] = useState<'fold' | 'fly' | 'thanks'>('fold');

  useEffect(() => {
    if (!active) return;
    setStage(reduce ? 'thanks' : 'fold');
    if (reduce) return;
    const a = window.setTimeout(() => setStage('fly'), 1100);
    const b = window.setTimeout(() => setStage('thanks'), 2600);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [active, reduce]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="absolute inset-0 z-30 flex items-center justify-center overflow-hidden bg-paper/95 p-6" role="status" aria-live="polite">
          {stage === 'fold' && (
            <div style={{ perspective: 900 }} aria-hidden>
              <motion.div initial={{ rotateX: 0, scale: 1 }} animate={{ rotateX: [0, -38, 24, 0], scale: [1, 0.82, 0.6, 0.42], rotate: [0, -4, 6, -12] }}
                transition={{ duration: 1.05, ease: 'easeInOut' }}
                className="relative h-64 w-48 border border-ink bg-[#fffdf8] shadow-[10px_10px_0_#ff6a13]">
                <div className="absolute inset-x-0 top-1/2 h-px bg-ink/25" />
                <div className="absolute inset-y-0 left-1/2 w-px bg-ink/25" />
                <div className="space-y-3 p-5">
                  {[90, 75, 85, 55].map((w) => <div key={w} className="h-2 bg-ink/15" style={{ width: `${w}%` }} />)}
                </div>
                <Send className="absolute bottom-4 right-4 h-6 w-6 text-signal" />
              </motion.div>
              <p className="mt-6 text-center font-kicker text-[11px] uppercase tracking-[0.2em] text-ink/55">Folding your message…</p>
            </div>
          )}
          {stage === 'fly' && (
            <div className="relative h-64 w-full max-w-md" aria-hidden>
              <svg viewBox="0 0 400 240" className="h-full w-full">
                <motion.path d="M 20 210 C 120 90, 220 230, 300 110 S 380 40, 395 25" fill="none"
                  stroke="#ff6a13" strokeWidth="2.5" strokeDasharray="2 9" strokeLinecap="round"
                  initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4, ease: 'easeInOut' }} />
              </svg>
              <motion.div initial={{ left: '2%', top: '82%', rotate: -18, scale: 0.7 }}
                animate={{ left: ['2%', '38%', '72%', '96%'], top: ['82%', '38%', '52%', '4%'], rotate: [-18, 8, -14, -30], scale: [0.7, 1, 0.9, 0.55] }}
                transition={{ duration: 1.45, ease: 'easeInOut' }}
                className="absolute text-ink">
                <Send className="h-12 w-12 fill-paper text-signal" />
              </motion.div>
              <p className="absolute inset-x-0 -bottom-2 text-center font-kicker text-[11px] uppercase tracking-[0.2em] text-ink/55">On its way…</p>
            </div>
          )}
          {stage === 'thanks' && (
            <motion.div initial={reduce ? false : { opacity: 0, y: 24, rotate: -1 }} animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-md border border-ink bg-ink p-8 text-center text-paper shadow-[12px_12px_0_#ff6a13]">
              <CheckCircle2 className="mx-auto h-12 w-12 text-signal" />
              <h3 className="mt-5 font-display text-3xl font-extrabold uppercase tracking-tight">Message <span className="font-serif font-normal normal-case italic text-signal">landed.</span></h3>
              <p className="mt-3 leading-relaxed text-paper/75">{message || 'Thank you, we received your request. Our team will review your details.'}</p>
              <button type="button" onClick={onClose}
                className="mt-6 bg-signal px-6 py-3.5 font-kicker text-[12px] font-medium uppercase tracking-[0.12em] text-ink">
                Send another
              </button>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

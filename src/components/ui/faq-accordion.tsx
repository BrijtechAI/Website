import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Plus } from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1] as const;

export default function FaqAccordion({ faqs, idPrefix = 'faq' }: { faqs: { q: string; a: string }[]; idPrefix?: string }) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(0);
  return (
    <div>
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className="border-b border-ink/20 first:border-t">
            <button type="button" onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen} aria-controls={`${idPrefix}-${i}`}
              className="flex w-full items-center justify-between gap-6 py-5 text-left">
              <span className="flex items-baseline gap-4">
                <span className="font-kicker text-sm text-signal">0{i + 1}</span>
                <span className="font-display text-xl font-bold tracking-tight md:text-2xl">{f.q}</span>
              </span>
              <motion.span animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: reduce ? 0 : 0.3, ease: EASE }}>
                <Plus className="h-6 w-6 shrink-0 text-signal" />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div id={`${idPrefix}-${i}`}
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={reduce ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.38, ease: EASE }}
                  className="overflow-hidden">
                  <p className="max-w-2xl pb-6 pl-9 leading-relaxed text-ink/70">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

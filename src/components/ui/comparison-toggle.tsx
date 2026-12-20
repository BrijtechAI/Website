import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, X } from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1] as const;

const ROWS: [string, string, string][] = [
  ['New lead arrives', 'Sits in the inbox until someone notices', 'Qualified, enriched and drafted in minutes'],
  ['Follow-up', 'Depends on memory and sticky notes', 'Sent on schedule, every time, logged'],
  ['CRM updates', 'Re-typed at the end of a long day', 'Written by the agent as work happens'],
  ['Status reports', 'Assembled by hand every Monday', 'Delivered automatically, same format'],
  ['After hours', 'Waits until morning', 'Agent works; human approves in the morning'],
  ['Audit trail', '“Who sent that?” — nobody knows', 'Every action logged with its reasoning'],
];

/** Manual vs Agent before/after toggle (21st.dev comparison pattern). */
export default function ComparisonToggle() {
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<'manual' | 'agent'>('agent');
  const agent = mode === 'agent';
  return (
    <div>
      <div className="mb-8 inline-flex border border-ink" role="tablist" aria-label="Manual or agent">
        {(['manual', 'agent'] as const).map((m) => (
          <button key={m} role="tab" aria-selected={mode === m} type="button" onClick={() => setMode(m)}
            className={`relative px-6 py-3.5 font-kicker text-[12px] uppercase tracking-[0.14em] transition-colors ${mode === m ? 'text-paper' : 'text-ink/65 hover:text-signal'}`}>
            {mode === m && (
              <motion.span layoutId="compare-pill" aria-hidden
                transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 34 }}
                className={`absolute inset-0 ${m === 'agent' ? 'bg-signal' : 'bg-ink'}`} />
            )}
            <span className={`relative z-10 ${mode === m && m === 'agent' ? 'text-ink' : ''}`}>
              {m === 'manual' ? 'By hand' : 'With an agent'}
            </span>
          </button>
        ))}
      </div>
      <div className="border border-ink">
        {ROWS.map(([label, manual, agentText], i) => (
          <div key={label} className={`grid gap-2 px-5 py-5 md:grid-cols-12 md:items-center md:px-8 ${i > 0 ? 'border-t border-ink/15' : ''} ${agent ? 'bg-paper' : 'bg-ink/[0.03]'}`}>
            <p className="font-kicker text-[11px] uppercase tracking-[0.16em] text-ink/55 md:col-span-3">{label}</p>
            <AnimatePresence mode="wait" initial={false}>
              <motion.p key={mode}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.28, delay: reduce ? 0 : i * 0.045, ease: EASE }}
                className="flex items-start gap-3 text-base font-medium leading-relaxed md:col-span-9 md:text-lg">
                {agent
                  ? <Check className="mt-1 h-5 w-5 shrink-0 text-signal" />
                  : <X className="mt-1 h-5 w-5 shrink-0 text-ink/40" />}
                <span className={agent ? '' : 'text-ink/60'}>{agent ? agentText : manual}</span>
              </motion.p>
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}

import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

/** Interactive agent use-case tabs (21st.dev tabs + AI-chat pattern):
 *  layoutId pill, animated console transcript per use case,
 *  full keyboard support (arrows/Home/End, roving tabindex). */
const CASES = [
  {
    id: 'leads', label: 'Lead follow-up', headline: 'Every lead answered in minutes.',
    body: 'The agent qualifies, enriches and replies while the lead is still warm — then books the meeting and writes it all back to your CRM.',
    lines: [['task', 'New lead — pricing page, 40-person company'], ['tool', 'crm.lookup → enriched, owner assigned'], ['agent', 'Reply drafted with 2 slots — awaiting approval'], ['done', 'Sent · meeting booked · follow-up armed']],
    meta: 'Trigger: form / chat / WhatsApp · Approval: human, one tap',
  },
  {
    id: 'support', label: 'Support copilot', headline: 'Answers from your own docs.',
    body: 'Grounded in your help centre and past tickets. Drafts the reply, cites the source, and escalates anything it is unsure about.',
    lines: [['task', 'Ticket #4821 — “export is empty”'], ['tool', 'kb.search → 3 matching articles'], ['agent', 'Draft with citations — confidence high'], ['done', 'Approved · sent · ticket tagged']],
    meta: 'Trigger: helpdesk · Approval: human until trust is earned',
  },
  {
    id: 'docs', label: 'Documents', headline: 'Invoices in, data out.',
    body: 'PDFs, scans and email attachments read, validated against your rules, and posted to accounting — exceptions routed to a human.',
    lines: [['task', 'Invoice PDF received by email'], ['tool', 'extract → vendor, total, due date'], ['tool', 'validate → PO match, tax checks pass'], ['done', 'Posted to accounting · audit log saved']],
    meta: 'Trigger: inbox / upload · Approval: exceptions only',
  },
  {
    id: 'ops', label: 'Operations', headline: 'The daily chasing, handled.',
    body: 'Stock checks, status updates, report assembly, reminder loops — the recurring glue work between your tools, run on schedule.',
    lines: [['task', '07:00 — daily ops run'], ['tool', 'inventory.check → 2 SKUs below threshold'], ['agent', 'PO drafted · supplier emailed for quote'], ['done', 'Report posted to team channel']],
    meta: 'Trigger: schedule / webhook · Approval: configurable',
  },
] as const;

export default function UseCaseTabs() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const c = CASES[active];

  const onKey = (e: React.KeyboardEvent) => {
    let next: number | null = null;
    if (e.key === 'ArrowRight') next = (active + 1) % CASES.length;
    if (e.key === 'ArrowLeft') next = (active - 1 + CASES.length) % CASES.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = CASES.length - 1;
    if (next !== null) { e.preventDefault(); setActive(next); tabRefs.current[next]?.focus(); }
  };

  return (
    <div>
      <div role="tablist" aria-label="Agent use cases" onKeyDown={onKey}
        className="flex flex-wrap gap-2 border border-ink bg-paper p-2">
        {CASES.map((item, i) => (
          <button key={item.id} role="tab" id={`tab-${item.id}`}
            aria-selected={i === active} aria-controls={`panel-${item.id}`}
            tabIndex={i === active ? 0 : -1}
            ref={(el) => { tabRefs.current[i] = el; }}
            onClick={() => setActive(i)}
            className={`relative px-4 py-2.5 font-kicker text-[12px] uppercase tracking-[0.12em] transition-colors ${i === active ? 'text-paper' : 'text-ink/65 hover:text-ink'}`}>
            {i === active && (
              <motion.span layoutId="usecase-pill" aria-hidden
                transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 34 }}
                className="absolute inset-0 bg-ink" />
            )}
            <span className="relative z-10">{item.label}</span>
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`panel-${c.id}`} aria-labelledby={`tab-${c.id}`}
        className="grid border border-t-0 border-ink lg:grid-cols-12">
        <div className="px-7 py-9 md:px-10 lg:col-span-5">
          <AnimatePresence mode="wait">
            <motion.div key={c.id}
              initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}>
              <h3 className="font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-5xl">
                {c.headline.split(' ').slice(0, -2).join(' ')}{' '}
                <span className="font-serif font-normal normal-case italic tracking-normal text-signal">
                  {c.headline.split(' ').slice(-2).join(' ')}
                </span>
              </h3>
              <p className="mt-5 max-w-md leading-relaxed text-ink/72">{c.body}</p>
              <p className="mt-6 font-kicker text-[11px] uppercase tracking-[0.14em] text-ink/55">{c.meta}</p>
              <Link to="/contact" data-cursor="Start"
                className="group mt-8 inline-flex items-center gap-2 bg-signal px-6 py-3.5 font-kicker text-[12px] font-medium uppercase tracking-[0.12em] text-ink transition-transform hover:-translate-y-0.5">
                Build this one <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="border-t border-ink bg-ink text-paper lg:col-span-7 lg:border-l lg:border-t-0">
          <div className="flex items-center justify-between border-b border-paper/15 px-6 py-3 font-kicker text-[11px] uppercase tracking-[0.16em] text-paper/55">
            <span>agent / {c.id}</span>
            <span className="flex items-center gap-2"><span className="h-2 w-2 animate-pulse rounded-full bg-signal" />transcript</span>
          </div>
          <div className="min-h-[264px] px-6 py-6 font-kicker text-[13px] leading-relaxed md:text-sm">
            <AnimatePresence mode="wait">
              <motion.div key={c.id}>
                {c.lines.map(([kind, text], i) => (
                  <motion.p key={text}
                    initial={reduce ? false : { opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.35, delay: reduce ? 0 : 0.12 + i * 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="mb-4 flex gap-3">
                    <span className={kind === 'done' ? 'text-signal' : 'text-paper/40'}>{kind === 'done' ? '✓' : `0${i + 1}`}</span>
                    <span><span className="mr-2 uppercase text-signal">{kind}</span>{text}</span>
                  </motion.p>
                ))}
                <motion.p initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }}
                  transition={{ delay: reduce ? 0 : 1.05 }} className="text-paper/50">
                  $ agent run --use-case {c.id}<span className="ml-1 inline-block h-4 w-2 animate-blink bg-signal align-middle" />
                </motion.p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

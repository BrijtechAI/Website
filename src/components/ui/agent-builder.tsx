import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';

const WORKFLOWS = [
  { id: 'lead', label: 'Lead follow-up', line: 'Qualify, reply and book meetings from new enquiries' },
  { id: 'support', label: 'Support copilot', line: 'Draft grounded answers for your support team' },
  { id: 'docs', label: 'Document ops', line: 'Read invoices, forms and PDFs into your systems' },
  { id: 'ops', label: 'Internal ops', line: 'Reports, reminders and data entry between tools' },
] as const;

const TOOLS = ['CRM', 'Email', 'WhatsApp', 'Calendar', 'Billing', 'Chat', 'Sheets', 'Docs'] as const;

const AUTONOMY = [
  { id: 'assist', label: 'Assist', line: 'Agent drafts, human sends everything' },
  { id: 'copilot', label: 'Copilot', line: 'Agent sends routine items, human approves the rest' },
  { id: 'autopilot', label: 'Autopilot', line: 'Agent runs end to end, human reviews the log' },
] as const;

/**
 * Agent builder configurator: workflow + tools + autonomy → summary
 * that prefills the contact form via ?message=.
 */
export default function AgentBuilder() {
  const reduce = useReducedMotion();
  const [workflow, setWorkflow] = useState<(typeof WORKFLOWS)[number]>(WORKFLOWS[0]);
  const [tools, setTools] = useState<string[]>(['CRM', 'Email', 'Calendar']);
  const [autonomy, setAutonomy] = useState<(typeof AUTONOMY)[number]>(AUTONOMY[1]);

  const toggleTool = (t: string) =>
    setTools((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]));

  const summary = useMemo(
    () => `Agent builder: ${workflow.label} (${workflow.line.toLowerCase()}). Tools: ${tools.join(', ') || 'to be decided'}. Autonomy: ${autonomy.label} — ${autonomy.line.toLowerCase()}. Please scope a pilot.`,
    [workflow, tools, autonomy],
  );

  const Chip = ({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) => (
    <button type="button" onClick={onClick} aria-pressed={active}
      className={`inline-flex items-center gap-1.5 border px-4 py-2.5 font-kicker text-[12px] uppercase tracking-[0.1em] transition-colors ${
        active ? 'border-ink bg-ink text-paper' : 'border-ink/30 text-ink/70 hover:border-signal hover:text-signal'
      }`}>
      {active && <Check className="h-3.5 w-3.5 text-signal" />}{children}
    </button>
  );

  return (
    <div className="grid border border-ink lg:grid-cols-12">
      <div className="space-y-9 bg-paper px-6 py-8 md:px-10 md:py-10 lg:col-span-7">
        <div>
          <p className="font-kicker text-[11px] uppercase tracking-[0.18em] text-ink/55"><span className="text-signal">01</span>&nbsp;&nbsp;Pick a workflow</p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {WORKFLOWS.map((w) => (
              <button key={w.id} type="button" onClick={() => setWorkflow(w)} aria-pressed={workflow.id === w.id}
                className={`border px-5 py-4 text-left transition-colors ${workflow.id === w.id ? 'border-ink bg-ink text-paper' : 'border-ink/25 hover:border-signal'}`}>
                <span className="font-display text-lg font-bold tracking-tight">{w.label}</span>
                <span className={`mt-1 block text-sm leading-snug ${workflow.id === w.id ? 'text-paper/70' : 'text-ink/60'}`}>{w.line}</span>
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="font-kicker text-[11px] uppercase tracking-[0.18em] text-ink/55"><span className="text-signal">02</span>&nbsp;&nbsp;Connect your tools</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {TOOLS.map((t) => (
              <Chip key={t} active={tools.includes(t)} onClick={() => toggleTool(t)}>{t}</Chip>
            ))}
          </div>
        </div>
        <div>
          <p className="font-kicker text-[11px] uppercase tracking-[0.18em] text-ink/55"><span className="text-signal">03</span>&nbsp;&nbsp;Set autonomy</p>
          <div className="mt-4 grid gap-2 sm:grid-cols-3">
            {AUTONOMY.map((a) => (
              <button key={a.id} type="button" onClick={() => setAutonomy(a)} aria-pressed={autonomy.id === a.id}
                className={`border px-4 py-3.5 text-left transition-colors ${autonomy.id === a.id ? 'border-signal bg-signal text-ink' : 'border-ink/25 hover:border-signal'}`}>
                <span className="font-kicker text-[12px] font-medium uppercase tracking-[0.12em]">{a.label}</span>
                <span className={`mt-1 block text-[13px] leading-snug ${autonomy.id === a.id ? 'text-ink/75' : 'text-ink/60'}`}>{a.line}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="grain grain-dark relative overflow-hidden bg-ink px-6 py-8 text-paper md:px-10 md:py-10 lg:col-span-5">
        <div className="relative z-10 flex h-full flex-col">
          <p className="font-kicker text-[11px] uppercase tracking-[0.18em] text-paper/55">Your agent, on paper</p>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={summary}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}>
              <p className="mt-5 font-display text-3xl font-extrabold leading-[1.05] tracking-tight md:text-4xl">
                {workflow.label}<span className="text-signal">.</span>
              </p>
              <ul className="mt-7 space-y-3 font-kicker text-[13px] leading-relaxed text-paper/80">
                <li><span className="text-signal">TASK&nbsp;&nbsp;</span>{workflow.line}</li>
                <li><span className="text-signal">TOOLS&nbsp;&nbsp;</span>{tools.join(' · ') || 'To be decided together'}</li>
                <li><span className="text-signal">MODE&nbsp;&nbsp;</span>{autonomy.label} — {autonomy.line}</li>
                <li><span className="text-signal">START&nbsp;&nbsp;</span>Fixed-scope pilot from $8,000</li>
              </ul>
            </motion.div>
          </AnimatePresence>
          <div className="mt-auto pt-10">
            <Link to={`/contact?message=${encodeURIComponent(summary)}`} data-cursor="Build it"
              className="group inline-flex items-center gap-2 bg-signal px-7 py-4 font-kicker text-[13px] font-medium uppercase tracking-[0.12em] text-ink">
              Build this agent <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <p className="mt-4 font-kicker text-[11px] uppercase tracking-[0.14em] text-paper/45">Prefills the contact form — edit before sending</p>
          </div>
        </div>
      </div>
    </div>
  );
}

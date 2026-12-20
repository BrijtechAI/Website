import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { LogoMark } from '@/components/Logo/Logo';

/* Interactive three-ring orchestration diagram. Click a node to highlight its
   path to the agent core; tap the core to pause. Original adaptation. */
type Node = { id: string; label: string; ring: 0 | 1 | 2; detail: string };
const RINGS = ['Models', 'Tools', 'Workflows'] as const;
const NODES: Node[] = [
  { id: 'llm', label: 'LLM', ring: 0, detail: 'Reasoning and drafting — replies, summaries, classification, in your tone.' },
  { id: 'rag', label: 'RAG', ring: 0, detail: 'Your docs and knowledge base, retrieved with citations so answers stay grounded.' },
  { id: 'vision', label: 'Vision', ring: 0, detail: 'Reads invoices, IDs, screenshots and forms — structured data out.' },
  { id: 'crm', label: 'CRM', ring: 1, detail: 'Records created, updated and assigned. No copy-paste, no stale pipelines.' },
  { id: 'email', label: 'Email', ring: 1, detail: 'Triage, drafts and follow-ups from the inbox your team already lives in.' },
  { id: 'calendar', label: 'Calendar', ring: 1, detail: 'Real availability, timezone-aware proposals, reminders that actually fire.' },
  { id: 'billing', label: 'Billing', ring: 1, detail: 'Invoices issued, payments chased politely, exceptions flagged to a human.' },
  { id: 'leads', label: 'Lead follow-up', ring: 2, detail: 'Qualify, reply, book — in minutes, with your approval before anything sends.' },
  { id: 'support', label: 'Support copilot', ring: 2, detail: 'Drafts grounded in your help centre; agents approve, edit, send.' },
  { id: 'docs', label: 'Document ops', ring: 2, detail: 'Extract, validate and file documents into the systems that need them.' },
  { id: 'ops', label: 'Internal ops', ring: 2, detail: 'Reports, approvals and hand-offs between teams — logged to the last step.' },
];
const RADII = [24, 37, 48]; // % of half-size
const SPEEDS = [0.05, -0.035, 0.022]; // rad/s

export default function OrchestrationOrbit() {
  const reduce = useReducedMotion();
  const [selected, setSelected] = useState<Node>(NODES[7]);
  const [paused, setPaused] = useState(false);
  const [angle, setAngle] = useState(0);
  const raf = useRef(0);
  const last = useRef(0);

  useEffect(() => {
    if (reduce || paused) return;
    const tick = (t: number) => {
      if (last.current) setAngle((a) => a + (t - last.current) / 1000);
      last.current = t;
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf.current); last.current = 0; };
  }, [reduce, paused]);

  const pos = (n: Node, i: number) => {
    const ringNodes = NODES.filter((x) => x.ring === n.ring);
    const idx = ringNodes.indexOf(n);
    const a = (idx / ringNodes.length) * Math.PI * 2 + angle * SPEEDS[n.ring] * 10 + n.ring * 0.7;
    return { x: 50 + Math.cos(a) * RADII[n.ring], y: 50 + Math.sin(a) * RADII[n.ring] };
  };
  const sel = pos(selected, 0);

  return (
    <div className="grid items-center gap-10 lg:grid-cols-12">
      <div className="relative mx-auto aspect-square w-full max-w-[640px] scale-[0.84] sm:scale-100 lg:col-span-7" role="group" aria-label="Agent orchestration diagram">
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
          {RADII.map((r) => <circle key={r} cx="50" cy="50" r={r} fill="none" stroke="rgba(17,17,17,0.18)" strokeDasharray="1.2 1.6" strokeWidth="0.35" />)}
          <line x1="50" y1="50" x2={sel.x} y2={sel.y} stroke="#ff6a13" strokeWidth="0.7" />
          <circle cx={sel.x} cy={sel.y} r="1.6" fill="#ff6a13" />
        </svg>
        {RINGS.map((r, i) => (
          <span key={r} className="absolute left-1/2 -translate-x-1/2 bg-paper px-2 font-kicker text-[10px] uppercase tracking-[0.2em] text-ink/45"
            style={{ top: `calc(${50 - RADII[i]}% - 8px)` }}>{r}</span>
        ))}
        <button type="button" onClick={() => setPaused((p) => !p)} aria-pressed={paused}
          aria-label={paused ? 'Resume orbit rotation' : 'Pause orbit rotation'}
          className="absolute left-1/2 top-1/2 z-10 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-1 rounded-full border-2 border-ink bg-ink text-paper shadow-[6px_6px_0_#ff6a13] transition-transform hover:scale-105 md:h-28 md:w-28">
          <LogoMark className="h-7 w-7" variant="paper" animate="idle" />
          <span className="font-kicker text-[9px] uppercase tracking-[0.18em] text-paper/70">{paused ? 'paused' : 'agent core'}</span>
          {paused ? <Play className="h-3.5 w-3.5 text-signal" /> : <Pause className="h-3.5 w-3.5 text-signal" />}
        </button>
        {NODES.map((n, i) => {
          const p = pos(n, i);
          const active = selected.id === n.id;
          return (
            <button key={n.id} type="button" onClick={() => setSelected(n)} aria-pressed={active}
              className={`absolute z-10 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap border px-2.5 py-1.5 font-kicker text-[10px] uppercase tracking-[0.1em] transition-colors md:px-3 md:text-[11px] ${active ? 'border-signal bg-signal font-semibold text-ink' : 'border-ink/40 bg-paper text-ink hover:border-ink hover:bg-ink hover:text-paper'}`}
              style={{ left: `${p.x}%`, top: `${p.y}%` }}>
              {n.label}
            </button>
          );
        })}
      </div>
      <div className="lg:col-span-5">
        <p className="font-kicker text-[11px] uppercase tracking-[0.22em] text-ink/55">Ring 0{selected.ring + 1} — {RINGS[selected.ring]}</p>
        <AnimatePresence mode="wait">
          <motion.div key={selected.id} initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
            <h3 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-tight md:text-5xl">{selected.label}</h3>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-ink/70">{selected.detail}</p>
          </motion.div>
        </AnimatePresence>
        <p className="mt-8 border-t border-ink/15 pt-5 font-kicker text-[11px] uppercase tracking-[0.16em] text-ink/50">
          Click any node · Tap the core to {paused ? 'resume' : 'pause'} · Models think, tools act, workflows ship
        </p>
      </div>
    </div>
  );
}

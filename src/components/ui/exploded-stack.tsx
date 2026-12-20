import React, { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';

/* Exploded agent stack: scroll/drag separates the layers, an "autonomy"
   f-stop slider (Assist -> Copilot -> Autopilot) changes spacing + labels.
   Original adaptation of a scroll-driven lens mechanic — not a lens. */
const LAYERS = [
  { name: 'Interface', desc: 'Chat, WhatsApp, dashboard — where your team talks to it', tag: 'you see this' },
  { name: 'Agent', desc: 'Reasoning, planning, drafting in your tone', tag: 'the brain' },
  { name: 'Tools', desc: 'CRM, email, calendar, billing, your APIs', tag: 'the hands' },
  { name: 'Data', desc: 'Your docs and records, retrieved with citations', tag: 'the memory' },
  { name: 'Guardrails', desc: 'Permissions, spend limits, escalation rules', tag: 'the brakes' },
  { name: 'Approvals & logs', desc: 'Human sign-off + audit trail on every action', tag: 'the proof' },
];
const MODES = [
  { label: 'Assist', note: 'Agent drafts. Human does everything else.', max: 34 },
  { label: 'Copilot', note: 'Agent acts on low-risk steps, asks on the rest.', max: 66 },
  { label: 'Autopilot', note: 'Agent runs end-to-end inside guardrails you set.', max: 100 },
];

function Layer({ l, i, progress, autonomy }: { l: typeof LAYERS[number]; i: number; progress: MotionValue<number>; autonomy: number }) {
  const spread = useTransform(progress, [0, 1], [0, 1]);
  const gap = 10 + autonomy * 0.36;
  return (
    <motion.div
      style={{ y: useTransform(spread, (v) => (i - (LAYERS.length - 1) / 2) * gap * v), rotateX: 34, zIndex: LAYERS.length - i }}
      className={`relative mx-auto flex w-full max-w-xl items-baseline justify-between gap-4 border px-5 py-4 ${i === 1 ? 'border-signal bg-signal text-ink' : 'border-ink bg-paper text-ink'} shadow-[8px_8px_0_rgba(17,17,17,0.9)]`}>
      <span className="whitespace-nowrap font-display text-lg font-extrabold uppercase tracking-tight md:text-xl">{l.name}</span>
      <span className="hidden text-right text-sm opacity-70 md:block">{l.desc}</span>
      <span className="font-kicker text-[10px] uppercase tracking-[0.16em] opacity-60">{l.tag}</span>
    </motion.div>
  );
}

export default function ExplodedStack() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const [autonomy, setAutonomy] = useState(50);
  const [tilt, setTilt] = useState(0);
  const mode = MODES.find((m) => autonomy <= m.max) ?? MODES[2];

  return (
    <div className="grid items-center gap-12 lg:grid-cols-12">
      <div ref={ref} className="lg:col-span-7" style={{ perspective: 1100 }}
        onPointerMove={(e) => {
          if (reduce || e.pointerType !== 'mouse') return;
          const r = e.currentTarget.getBoundingClientRect();
          setTilt(((e.clientX - r.left) / r.width - 0.5) * 22);
        }}
        onPointerLeave={() => setTilt(0)}>
        <motion.div animate={{ rotateY: reduce ? 0 : tilt }} transition={{ type: 'spring', stiffness: 90, damping: 16 }}
          className="space-y-3 py-20" style={{ transformStyle: 'preserve-3d' }}>
          {LAYERS.map((l, i) => <Layer key={l.name} l={l} i={i} progress={scrollYProgress} autonomy={autonomy} />)}
        </motion.div>
        <p className="text-center font-kicker text-[11px] uppercase tracking-[0.16em] text-ink/45">Scroll to explode · Move to tilt</p>
      </div>
      <div className="lg:col-span-5">
        <p className="font-kicker text-[11px] uppercase tracking-[0.22em] text-ink/55">Autonomy dial</p>
        <h3 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-tight md:text-5xl">
          {mode.label}<span className="text-signal">.</span>
        </h3>
        <p className="mt-4 max-w-md text-lg leading-relaxed text-ink/70">{mode.note} You choose where the dial sits — per workflow, per action type. Guardrails and approvals never leave the stack.</p>
        <label className="mt-8 block">
          <span className="sr-only">Autonomy level</span>
          <input type="range" min={0} max={100} value={autonomy} onChange={(e) => setAutonomy(Number(e.target.value))}
            className="w-full accent-[#ff6a13]" aria-valuetext={mode.label} />
        </label>
        <div className="mt-2 flex justify-between font-kicker text-[11px] uppercase tracking-[0.14em]">
          {MODES.map((m) => <span key={m.label} className={m.label === mode.label ? 'font-semibold text-signal' : 'text-ink/45'}>{m.label}</span>)}
        </div>
        <ul className="mt-8 divide-y divide-ink/12 border-y border-ink/15 font-kicker text-[12px] uppercase tracking-[0.12em] text-ink/65">
          <li className="flex justify-between py-3"><span>Human approval</span><span className="text-ink">{autonomy < 34 ? 'Every action' : autonomy < 67 ? 'Customer-facing' : 'Exceptions only'}</span></li>
          <li className="flex justify-between py-3"><span>Audit log</span><span className="text-ink">Always on</span></li>
          <li className="flex justify-between py-3"><span>Kill switch</span><span className="text-ink">One tap, yours</span></li>
        </ul>
      </div>
    </div>
  );
}

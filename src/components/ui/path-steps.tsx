import React, { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { Rocket } from 'lucide-react';

/* Agent node travels an SVG path across the process steps; steps light up
   as it passes, then it launches. Scroll-driven. Original adaptation. */
const STEPS = [
  { n: '01', title: 'Map', body: 'We shadow the workflow, find the repeatable 80%, and scope a fixed-price pilot.' },
  { n: '02', title: 'Build', body: 'Agent, integrations and approval steps — demoed weekly, in your real tools.' },
  { n: '03', title: 'Approve', body: 'You test on live cases. Guardrails tuned until you trust it with customers.' },
  { n: '04', title: 'Launch', body: 'Go-live with audit logs, a kill switch, and us on call while it beds in.' },
];
const PATH = 'M 40 150 C 220 40, 380 240, 560 130 S 900 30, 1060 120 C 1140 165, 1200 110, 1260 30';

export default function PathSteps() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [point, setPoint] = useState({ x: 40, y: 150 });
  const [active, setActive] = useState(reduce ? STEPS.length : 0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const path = pathRef.current;
    if (path) {
      const p = path.getPointAtLength(v * path.getTotalLength());
      setPoint({ x: p.x, y: p.y });
    }
    setActive(Math.min(STEPS.length, Math.floor(v * (STEPS.length + 0.6))));
  });

  return (
    <div ref={ref}>
      <div className="relative hidden md:block" aria-hidden>
        <svg viewBox="0 0 1300 260" className="w-full">
          <path d={PATH} fill="none" stroke="rgba(17,17,17,0.2)" strokeWidth="2" strokeDasharray="3 8" />
          <motion.path ref={pathRef} d={PATH} fill="none" stroke="#ff6a13" strokeWidth="3"
            style={{ pathLength: reduce ? 1 : scrollYProgress }} />
          <circle cx={point.x} cy={point.y} r="14" fill="#ff6a13" stroke="#111" strokeWidth="3" />
          <circle cx={point.x} cy={point.y} r="26" fill="none" stroke="rgba(255,106,19,0.45)" strokeWidth="2" />
        </svg>
        <span className="absolute right-0 top-0 flex items-center gap-2 font-kicker text-[11px] uppercase tracking-[0.16em] text-signal">
          <Rocket className="h-4 w-4" /> launch
        </span>
      </div>
      <ol className="grid gap-px border border-ink bg-ink md:grid-cols-4">
        {STEPS.map((s, i) => {
          const on = i < active;
          return (
            <li key={s.n} className={`px-6 py-8 transition-colors duration-500 ${on ? 'bg-ink text-paper' : 'bg-paper text-ink'}`}>
              <p className="font-kicker text-sm text-signal">/{s.n}</p>
              <h3 className="mt-3 font-display text-3xl font-extrabold uppercase tracking-tight">{s.title}</h3>
              <p className={`mt-3 leading-relaxed ${on ? 'text-paper/70' : 'text-ink/65'}`}>{s.body}</p>
              <p className="mt-5 font-kicker text-[10px] uppercase tracking-[0.18em] text-signal">{on ? '✓ agent passed here' : 'awaiting agent'}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

/** Pinned horizontal-scroll process (21st.dev "scroll area" pattern).
 *  Vertical scroll drives translateX on desktop; mobile and reduced-motion
 *  get a plain vertical stack — no horizontal overflow anywhere. */
const PANELS = [
  { n: '01', title: 'Map', serif: 'the workflow', when: 'Week 1', log: '$ audit --workflow lead-followup', body: 'We audit the workflow or product idea, find the highest-value automation, and scope a fixed pilot. No 80-page deck — a map you can argue with.' },
  { n: '02', title: 'Build', serif: 'in the open', when: 'Weeks 2–6', log: '$ agent deploy --env staging', body: 'Weekly demos in your timezone. You see working software wired into your real tools, not status slides about working software.' },
  { n: '03', title: 'Approve', serif: 'every step', when: 'Human-in-the-loop', log: '$ approval.request(customer-facing)', body: 'Humans approve anything customer-facing. Logs, tests and docs ship with the code, so you can see exactly what the agent did and why.' },
  { n: '04', title: 'Scale', serif: 'what pays', when: 'Ongoing', log: '$ expand --next-workflow', body: 'Expand to the next workflow or product surface, with support and maintenance priced upfront — only once the pilot has paid for itself.' },
];

function Panel({ p }: { p: (typeof PANELS)[number] }) {
  return (
    <article className="flex h-full flex-col justify-between border border-ink bg-paper px-7 py-9 md:px-10 md:py-12">
      <div>
        <div className="flex items-baseline justify-between">
          <p className="font-kicker text-sm text-signal">/{p.n}</p>
          <p className="font-kicker text-[11px] uppercase tracking-[0.16em] text-ink/55">{p.when}</p>
        </div>
        <h3 className="mt-8 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-7xl">
          {p.title}<br />
          <span className="font-serif font-normal normal-case italic tracking-normal text-signal">{p.serif}</span>
        </h3>
        <p className="mt-6 max-w-md text-base leading-relaxed text-ink/72 md:text-lg">{p.body}</p>
      </div>
      <p className="mt-10 border-t border-ink/15 pt-4 font-kicker text-[12px] text-ink/60">{p.log}<span className="ml-2 text-signal">▸ ok</span></p>
    </article>
  );
}

export default function HorizontalWorkflow() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [range, setRange] = useState(0);
  const [desktop, setDesktop] = useState(false);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const xRaw = useTransform(scrollYProgress, [0, 1], [0, -range]);
  const x = useSpring(xRaw, { stiffness: 90, damping: 24, mass: 0.6 });
  const barScale = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  useLayoutEffect(() => {
    const measure = () => {
      const isDesktop = window.innerWidth >= 768;
      setDesktop(isDesktop);
      if (trackRef.current) {
        setRange(Math.max(0, trackRef.current.scrollWidth - window.innerWidth + 80));
      }
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [desktop]);

  const intro = (
    <div className="flex h-full flex-col justify-between px-1 py-2 md:py-12">
      <div>
        <p className="font-kicker text-[11px] uppercase tracking-[0.22em] text-ink/55">
          <span className="text-signal">06</span>&nbsp;&nbsp;How working with us works
        </p>
        <h2 className="mt-5 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-7xl">
          Pilot first.<br />
          <span className="font-serif font-normal normal-case italic tracking-normal text-signal">Proof before scale.</span>
        </h2>
        <p className="mt-6 max-w-sm leading-relaxed text-ink/70">
          Four steps from busywork to a system that runs itself — keep scrolling, the process moves sideways.
        </p>
      </div>
      <p className="mt-10 hidden font-kicker text-[11px] uppercase tracking-[0.18em] text-ink/50 md:block">
        Scroll <span className="text-signal">→</span> to move through the process
      </p>
    </div>
  );

  const cta = (
    <article className="grain grain-dark relative flex h-full flex-col justify-between overflow-hidden border border-ink bg-ink px-7 py-9 text-paper md:px-10 md:py-12">
      <div className="relative z-10">
        <p className="font-kicker text-sm text-signal">/05</p>
        <h3 className="mt-8 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-6xl">
          Start with<br />
          <span className="font-serif font-normal normal-case italic tracking-normal text-signal">one workflow.</span>
        </h3>
        <p className="mt-6 max-w-md leading-relaxed text-paper/70">
          Tell us the task your team repeats most. We will tell you honestly whether an agent should do it.
        </p>
      </div>
      <Link to="/contact" className="group relative z-10 mt-10 inline-flex w-max items-center gap-2 bg-signal px-7 py-4 font-kicker text-[13px] font-medium uppercase tracking-[0.12em] text-ink transition-transform hover:-translate-y-0.5">
        Book a free call <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
    </article>
  );

  if (!desktop || reduce) {
    return (
      <section className="border-y border-ink/15 bg-paper px-5 py-20 md:px-10">
        <div className="mx-auto max-w-[1440px] space-y-6">
          {intro}
          {PANELS.map((p) => <Panel key={p.n} p={p} />)}
          {cta}
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} className="relative border-y border-ink/15 bg-paper" style={{ height: '340vh' }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden py-16">
        <motion.div ref={trackRef} style={{ x }} className="flex w-max items-stretch gap-6 px-10 will-change-transform">
          <div className="w-[34vw] shrink-0">{intro}</div>
          {PANELS.map((p) => (
            <div key={p.n} className="w-[38vw] shrink-0"><Panel p={p} /></div>
          ))}
          <div className="w-[38vw] shrink-0">{cta}</div>
        </motion.div>
        <div className="mx-10 mt-10 h-[2px] bg-ink/10">
          <motion.div style={{ scaleX: barScale }} className="h-full origin-left bg-signal" />
        </div>
      </div>
    </section>
  );
}

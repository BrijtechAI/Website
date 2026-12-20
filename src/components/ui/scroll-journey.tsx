import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { Inbox, Database, CalendarCheck, PartyPopper } from 'lucide-react';

/* Scroll-scrubbed pinned journey: inbox -> CRM -> calendar -> booked.
   Original adaptation of a scroll-film hero mechanic, typographic panels only. */
const STAGES = [
  { icon: Inbox, time: '09:02', title: 'The inbox', serif: 'a lead lands', body: 'Website form, WhatsApp or email — the agent reads it the second it arrives, qualifies budget and timeline, and starts the run.', lines: ['New enquiry — “Need an agent for lead follow-up”', 'Budget signal: stated · Timeline: this quarter', 'Intent: high — route to sales workflow'] },
  { icon: Database, time: '09:03', title: 'The CRM', serif: 'record created', body: 'No copy-paste. The contact, company and conversation land in your CRM with owner assigned and notes attached.', lines: ['crm.lookup(contact) → no match', 'crm.create(record, owner: sales)', 'Notes + source attached automatically'] },
  { icon: CalendarCheck, time: '09:04', title: 'The calendar', serif: 'slots proposed', body: 'The agent checks real availability, drafts a reply in your tone, and proposes two slots in the client’s timezone.', lines: ['calendar.check(2 slots, client timezone)', 'Reply drafted — your tone, their context', 'Awaiting your one-tap approval'] },
  { icon: PartyPopper, time: '09:05', title: 'Booked', serif: 'three minutes later', body: 'You approve once. The agent sends, books, updates the CRM, and follows up politely if they go quiet.', lines: ['✓ Reply sent · meeting booked', '✓ CRM updated · reminder scheduled', '✓ Every step in the audit log'] },
];

function StagePanel({ s, i, total, progress }: { s: typeof STAGES[number]; i: number; total: number; progress: MotionValue<number> }) {
  const start = i / total, end = (i + 1) / total;
  const opacity = useTransform(progress, [start, start + 0.06, end - 0.06, end], i === 0 ? [1, 1, 1, 0] : i === total - 1 ? [0, 1, 1, 1] : [0, 1, 1, 0]);
  const y = useTransform(progress, [start, end], [70, -70]);
  const scale = useTransform(progress, [start, (start + end) / 2, end], [0.92, 1, 0.95]);
  const rotate = useTransform(progress, [start, end], [2.5, -2.5]);
  const Icon = s.icon;
  return (
    <motion.article style={{ opacity, y, scale, rotate }} className="absolute inset-0 flex flex-col justify-center" aria-hidden={i !== 0}>
      <div className="border border-paper/25 bg-[#161616] shadow-[16px_16px_0_#ff6a13]">
        <div className="flex items-center justify-between border-b border-paper/15 px-6 py-3.5 font-kicker text-[11px] uppercase tracking-[0.16em] text-paper/55">
          <span className="flex items-center gap-2"><Icon className="h-4 w-4 text-signal" /> stage 0{i + 1} / 0{total}</span>
          <span className="text-signal">{s.time}</span>
        </div>
        <div className="px-6 py-8 md:px-10">
          <h3 className="font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-6xl">
            {s.title} <span className="font-serif font-normal normal-case italic tracking-normal text-signal">{s.serif}</span>
          </h3>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-paper/70">{s.body}</p>
          <ul className="mt-7 space-y-2.5 font-kicker text-[13px] text-paper/80 md:text-sm">
            {s.lines.map((l) => <li key={l} className="border-l-2 border-signal pl-4">{l}</li>)}
          </ul>
        </div>
      </div>
    </motion.article>
  );
}

export default function ScrollJourney() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const barScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const bgWordX = useTransform(scrollYProgress, [0, 1], ['2%', '-28%']);

  if (reduce) {
    return (
      <section className="grain grain-dark bg-ink px-5 py-20 text-paper md:px-10">
        <div className="mx-auto max-w-[1440px]">
          <h2 className="font-display text-5xl font-extrabold uppercase tracking-tight">One lead, <span className="font-serif font-normal normal-case italic text-signal">four stops.</span></h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {STAGES.map((s) => (
              <article key={s.title} className="border border-paper/25 bg-[#161616] p-6">
                <p className="font-kicker text-sm text-signal">{s.time}</p>
                <h3 className="mt-2 font-display text-3xl font-bold">{s.title}</h3>
                <p className="mt-3 text-paper/70">{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="grain grain-dark relative bg-ink text-paper">
      <div ref={ref} className="relative" style={{ height: '340vh' }}>
        <div className="sticky top-0 flex h-screen flex-col overflow-hidden px-5 py-16 md:px-10">
          <motion.p aria-hidden style={{ x: bgWordX }} className="pointer-events-none absolute top-16 left-0 whitespace-nowrap font-display text-[22vw] font-extrabold uppercase leading-none text-paper/[0.045]">
            Inbox CRM Calendar Booked
          </motion.p>
          <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col">
            <p className="font-kicker text-[11px] uppercase tracking-[0.22em] text-paper/60"><span className="text-signal">04</span>&nbsp;&nbsp;One workflow, scrubbed — keep scrolling</p>
            <h2 className="mt-4 max-w-4xl font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-6xl">
              A lead lands. <span className="font-serif font-normal normal-case italic tracking-normal text-signal">Scroll it</span> to booked.
            </h2>
            <div className="relative mx-auto mt-8 w-full max-w-4xl flex-1">
              {STAGES.map((s, i) => <StagePanel key={s.title} s={s} i={i} total={STAGES.length} progress={scrollYProgress} />)}
            </div>
            <div className="mt-6 flex items-center gap-4">
              <span className="font-kicker text-[11px] uppercase tracking-[0.16em] text-paper/50">09:02</span>
              <div className="h-[3px] flex-1 bg-paper/15"><motion.div style={{ scaleX: barScale }} className="h-full origin-left bg-signal" /></div>
              <span className="font-kicker text-[11px] uppercase tracking-[0.16em] text-signal">09:05 booked</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

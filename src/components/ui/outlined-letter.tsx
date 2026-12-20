import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

/* Giant outlined wordmark + self-writing note + ink-spotlight hover.
   Original adaptation of an author-hero mechanic. */
const NOTE = 'Dear busy team — your agents are already on it. Replies drafted, records updated, meetings booked. You just approve.';

export default function OutlinedLetter() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.45 });
  const [chars, setChars] = useState(reduce ? NOTE.length : 0);
  const [spot, setSpot] = useState({ x: 50, y: 50 });

  useEffect(() => {
    if (!inView || reduce) return;
    const id = setInterval(() => setChars((c) => {
      if (c >= NOTE.length) { clearInterval(id); return c; }
      return c + 2;
    }), 28);
    return () => clearInterval(id);
  }, [inView, reduce]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-paper px-5 py-24 md:px-10 md:py-32"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setSpot({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
      }}>
      <div aria-hidden className="pointer-events-none absolute inset-0 transition-[background] duration-200"
        style={{ background: `radial-gradient(420px circle at ${spot.x}% ${spot.y}%, rgba(255,106,19,0.13), transparent 65%)` }} />
      <motion.p aria-hidden
        initial={reduce ? false : { x: 60, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-x-0 top-6 select-none whitespace-nowrap text-center font-display text-[19vw] font-extrabold uppercase leading-none tracking-[-0.03em] text-transparent"
        style={{ WebkitTextStroke: '1.5px rgba(17,17,17,0.22)' }}>
        BRIJTECH
      </motion.p>
      <div className="relative z-10 mx-auto max-w-[1440px] pt-[13vw] md:pt-[10vw]">
        <div className="mx-auto max-w-2xl rotate-[-1.2deg] border border-ink bg-[#fffdf8] p-8 shadow-[14px_14px_0_#111] md:p-12">
          <p className="font-kicker text-[11px] uppercase tracking-[0.22em] text-ink/50">A note, <span className="text-signal">self-written</span></p>
          <p className="mt-6 min-h-[9rem] font-serif text-3xl italic leading-snug text-ink md:text-4xl">
            {NOTE.slice(0, chars)}
            {chars < NOTE.length && <span className="ml-1 inline-block h-7 w-[3px] animate-blink bg-signal align-middle" />}
          </p>
          <p className="mt-8 flex items-baseline justify-between">
            <span className="font-serif text-2xl italic text-signal">— the BrijTech agents</span>
            <span className="font-kicker text-[11px] uppercase tracking-[0.16em] text-ink/45">human-approved, always</span>
          </p>
        </div>
        <p className="mt-10 text-center font-kicker text-[11px] uppercase tracking-[0.18em] text-ink/45">Move your cursor — the ink follows</p>
      </div>
    </section>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1] as const;

export function Kicker({ n, children, dark = false }: { n: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`font-kicker text-[11px] uppercase tracking-[0.22em] ${dark ? 'text-paper/60' : 'text-ink/55'}`}>
      <span className="text-signal">{n}</span>&nbsp;&nbsp;{children}
    </p>
  );
}

export function PageHero({
  kicker, title, serif, body, dark = false, children,
}: {
  kicker: string; title: string; serif: string; body: string; dark?: boolean; children?: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  return (
    <section className={`grain relative overflow-hidden border-b ${dark ? 'grain-dark border-paper/15 bg-ink text-paper' : 'border-ink/15 bg-paper'}`}>
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24">
        <motion.div initial={reduce ? false : { opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}>
          <Kicker n="●" dark={dark}>{kicker}</Kicker>
          <h1 className="mt-5 font-display text-[clamp(2.8rem,8vw,6.5rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.04em]">
            {title}<br />
            <span className="font-serif font-normal normal-case italic tracking-normal text-signal">{serif}</span>
          </h1>
          <p className={`mt-6 max-w-2xl text-lg leading-relaxed ${dark ? 'text-paper/75' : 'text-ink/70'}`}>{body}</p>
          {children}
        </motion.div>
      </div>
    </section>
  );
}

export function Breadcrumb({ trail }: { trail: [string, string][] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 font-kicker text-[11px] uppercase tracking-[0.16em] text-ink/55">
      {trail.map(([label, to], i) => (
        <span key={to + label} className="flex items-center gap-2">
          {i > 0 && <span className="text-signal">/</span>}
          {i === trail.length - 1
            ? <span aria-current="page" className="text-ink">{label}</span>
            : <Link to={to} className="hover:text-signal">{label}</Link>}
        </span>
      ))}
    </nav>
  );
}

export function CtaBand({ title = 'Automate', serif = 'the busywork.' }: { title?: string; serif?: string }) {
  return (
    <section className="grain grain-dark relative overflow-hidden bg-ink px-5 py-20 text-paper md:px-10 md:py-28">
      <div className="relative z-10 mx-auto max-w-[1440px]">
        <Kicker n="●" dark>Next step — 30 minutes, no pitch deck</Kicker>
        <h2 className="mt-5 font-display text-[clamp(2.6rem,7.5vw,6rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.04em]">
          {title} <span className="font-serif font-normal normal-case italic tracking-normal text-signal">{serif}</span>
        </h2>
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <Link to="/contact" data-cursor="Start" className="btn-shine group inline-flex items-center gap-2 bg-signal px-8 py-4 font-kicker text-[13px] font-medium uppercase tracking-[0.12em] text-ink">
            Book a free consultation <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <a href="mailto:support@brijtech.in" className="font-kicker text-[13px] uppercase tracking-[0.12em] text-paper/80 underline decoration-signal underline-offset-8 hover:text-signal">support@brijtech.in</a>
        </div>
        <p className="mt-6 font-kicker text-[11px] uppercase tracking-[0.16em] text-paper/50">Working worldwide · Reply within 1 business day</p>
      </div>
    </section>
  );
}

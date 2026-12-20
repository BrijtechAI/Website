import React from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export interface LegalSection {
  id: string;
  title: string;
  body: React.ReactNode;
}

interface LegalLayoutProps {
  title: string;
  serifAccent: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
}

const EASE = [0.22, 1, 0.36, 1] as const;

export default function LegalLayout({ title, serifAccent, intro, updated, sections }: LegalLayoutProps) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  return (
    <div className="overflow-x-clip bg-paper text-ink">
      {/* Reading progress */}
      <motion.div
        aria-hidden
        style={{ scaleX: reduce ? scrollYProgress : progress }}
        className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-signal"
      />

      {/* Editorial hero */}
      <header className="grain relative overflow-hidden border-b border-ink/15">
        <div className="relative mx-auto w-full max-w-[1440px] px-5 pb-16 pt-16 md:px-10 md:pb-24 md:pt-24">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="font-kicker text-[11px] uppercase tracking-[0.22em] text-ink/55"
          >
            <span className="text-signal">/ Legal</span>&nbsp;&nbsp;BrijTech
          </motion.p>
          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: EASE }}
            className="mt-8 max-w-5xl break-words font-display text-[13vw] font-bold uppercase leading-[0.95] tracking-tight sm:text-6xl md:text-8xl"
          >
            {title}{' '}
            <span className="font-serif font-normal normal-case italic tracking-normal text-signal">{serifAccent}</span>
          </motion.h1>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18, ease: EASE }}
            className="mt-10 flex flex-col gap-8 border-t border-ink/15 pt-8 md:flex-row md:items-end md:justify-between"
          >
            <p className="max-w-2xl text-lg leading-relaxed text-ink/70 md:text-xl">{intro}</p>
            <p className="shrink-0 font-kicker text-[11px] uppercase tracking-[0.18em] text-ink/55">
              Last updated<br />
              <span className="mt-1 block text-[13px] text-ink">{updated}</span>
            </p>
          </motion.div>
        </div>
      </header>

      {/* Body + sticky TOC */}
      <div className="mx-auto grid w-full max-w-[1440px] gap-12 px-5 py-16 md:px-10 md:py-24 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20">
        <aside className="min-w-0">
          <nav aria-label="Table of contents" className="lg:sticky lg:top-28">
            <p className="font-kicker text-[11px] uppercase tracking-[0.22em] text-ink/55">
              <span className="text-signal">/</span>&nbsp;&nbsp;Contents
            </p>
            <ol className="mt-5 divide-y divide-ink/15 border-y border-ink/15">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="group flex items-baseline gap-3 py-3 text-sm leading-snug text-ink/70 transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                  >
                    <span className="font-kicker text-[11px] text-signal">{String(i + 1).padStart(2, '0')}</span>
                    <span className="min-w-0 flex-1">{s.title}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
                  </a>
                </li>
              ))}
            </ol>
            <p className="mt-6 font-kicker text-[11px] uppercase leading-relaxed tracking-[0.16em] text-ink/65">
              Questions?<br />
              <a href="mailto:support@brijtech.in" className="normal-case tracking-normal text-ink underline decoration-signal underline-offset-4 hover:text-signal">
                support@brijtech.in
              </a>
            </p>
          </nav>
        </aside>

        <div className="min-w-0">
          {sections.map((s, i) => (
            <motion.section
              key={s.id}
              id={s.id}
              initial={reduce ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, ease: EASE }}
              className={`scroll-mt-28 ${i > 0 ? 'mt-16 border-t border-ink/15 pt-16 md:mt-20 md:pt-20' : ''}`}
            >
              <p className="font-kicker text-sm text-signal">/{String(i + 1).padStart(2, '0')}</p>
              <h2 className="mt-4 break-words font-display text-3xl font-bold uppercase leading-[1.02] tracking-tight md:text-5xl">
                {s.title}
              </h2>
              <div
                className="mt-7 max-w-3xl text-[16px] leading-[1.8] text-ink/75
                  [&_a]:text-ink [&_a]:underline [&_a]:decoration-signal [&_a]:underline-offset-4 hover:[&_a]:text-signal
                  [&_li]:relative [&_li]:pl-6 [&_li]:before:absolute [&_li]:before:left-0 [&_li]:before:top-[0.72em] [&_li]:before:h-[5px] [&_li]:before:w-[5px] [&_li]:before:bg-signal
                  [&_p+p]:mt-5 [&_strong]:font-semibold [&_strong]:text-ink
                  [&_ul]:mt-5 [&_ul]:space-y-2.5"
              >
                {s.body}
              </div>
            </motion.section>
          ))}
        </div>
      </div>
    </div>
  );
}

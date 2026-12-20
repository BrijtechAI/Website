import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { SERVICES, type Service } from '../data/services';
import { CtaBand, Kicker, PageHero } from '../components/ui/page-hero';
import ComparisonToggle from '../components/ui/comparison-toggle';

const EASE = [0.22, 1, 0.36, 1] as const;

/* Expanding panels (21st.dev image-accordion pattern, typographic):
   hover/click widens a practice; each panel links to its detail page. */
function ExpandingPanels() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  return (
    <div className="flex flex-col gap-2 lg:h-[520px] lg:flex-row">
      {SERVICES.map((s, i) => {
        const isActive = active === i;
        return (
          <motion.div key={s.slug}
            layout={!reduce}
            onMouseEnter={() => setActive(i)}
            onClick={() => setActive(i)}
            animate={{ flexGrow: isActive ? 3.4 : 1 }}
            transition={{ duration: reduce ? 0 : 0.55, ease: EASE }}
            className={`grain relative min-w-0 overflow-hidden border border-ink ${s.dark ? 'grain-dark bg-ink text-paper' : 'bg-paper'}`}>
            <div className="relative z-10 flex h-full flex-col justify-between px-5 py-6 md:px-7 md:py-8">
              <div className="flex items-start justify-between gap-3">
                <p className="font-kicker text-sm text-signal">/{s.n}</p>
                <p className={`hidden font-kicker text-[10px] uppercase tracking-[0.16em] lg:block ${s.dark ? 'text-paper/50' : 'text-ink/50'}`}>
                  From ${s.price.toLocaleString('en-US')}
                </p>
              </div>
              <div className="mt-10 lg:mt-0">
                <h3 className={`font-display font-extrabold uppercase leading-[0.95] tracking-tight transition-all duration-500 ${
                  isActive ? 'text-4xl md:text-5xl' : 'text-2xl lg:[writing-mode:vertical-rl] lg:rotate-180'
                }`}>
                  {s.title}
                  {isActive && <> <span className="font-serif font-normal normal-case italic tracking-normal text-signal">{s.serif}</span></>}
                </h3>
                {isActive && (
                  <motion.div initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.12, ease: EASE }}>
                    <p className={`mt-4 max-w-md leading-relaxed ${s.dark ? 'text-paper/75' : 'text-ink/70'}`}>{s.short}</p>
                    <ul className="mt-5 space-y-2">
                      {s.build.slice(0, 3).map((b) => (
                        <li key={b.title} className="flex items-center gap-2.5 text-[15px] font-medium">
                          <Check className="h-4 w-4 shrink-0 text-signal" />{b.title}
                        </li>
                      ))}
                    </ul>
                    <Link to={`/services/${s.slug}`} data-cursor="Open"
                      className="group mt-6 inline-flex items-center gap-2 font-kicker text-[12px] uppercase tracking-[0.14em] text-signal">
                      Explore {s.title} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

function StackCard({ s, i, total, progress }: { s: Service; i: number; total: number; progress: MotionValue<number> }) {
  const reduce = useReducedMotion();
  const scale = useTransform(progress, [i / total, 1], [1, reduce ? 1 : 1 - (total - i) * 0.03]);
  return (
    <div className="sticky" style={{ top: `${88 + i * 12}px` }}>
      <motion.article style={{ scale }}
        className={`grain relative overflow-hidden border border-ink px-6 py-9 md:px-12 md:py-12 ${s.dark ? 'grain-dark bg-ink text-paper' : 'bg-paper'}`}>
        <div className="relative z-10 grid gap-7 md:grid-cols-12">
          <p className="font-kicker text-sm text-signal md:col-span-2">/{s.n}</p>
          <div className="md:col-span-6">
            <h3 className="font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-5xl">
              {s.title} <span className="font-serif font-normal normal-case italic tracking-normal text-signal">{s.serif}</span>
            </h3>
            <p className={`mt-4 max-w-xl leading-relaxed md:text-lg ${s.dark ? 'text-paper/75' : 'text-ink/70'}`}>{s.short}</p>
            <Link to={`/services/${s.slug}`} data-cursor="Open"
              className="group mt-6 inline-flex items-center gap-2 font-kicker text-[12px] uppercase tracking-[0.14em] text-signal">
              Full service page <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="md:col-span-4">
            <ul className={`divide-y border-y ${s.dark ? 'divide-paper/15 border-paper/15' : 'divide-ink/12 border-ink/15'}`}>
              {s.deliverables.slice(0, 4).map((d) => (
                <li key={d} className="flex items-center gap-3 py-3 text-[15px] font-medium">
                  <Check className="h-4 w-4 shrink-0 text-signal" />{d}
                </li>
              ))}
            </ul>
            <p className={`mt-4 font-kicker text-[11px] uppercase tracking-[0.16em] ${s.dark ? 'text-paper/55' : 'text-ink/55'}`}>
              {s.priceLabel} · {s.timeline}
            </p>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

const Services: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  return (
    <>
      <PageHero
        kicker="Services — AI-first, end to end"
        title="Everything,"
        serif="AI-first."
        body="AI agents and automation first, with custom software, web, mobile, cloud and design in-house. Six practices, one team, fixed-scope pricing in USD — reply within 1 business day."
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/pricing" className="group inline-flex items-center gap-2 bg-ink px-6 py-3.5 font-kicker text-[12px] uppercase tracking-[0.12em] text-paper transition-colors hover:bg-signal hover:text-ink">
            See pricing <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link to="/contact" className="inline-flex items-center gap-2 border border-ink px-6 py-3.5 font-kicker text-[12px] uppercase tracking-[0.12em] transition-colors hover:bg-ink hover:text-paper">
            Book a free call
          </Link>
        </div>
      </PageHero>

      <section className="bg-paper px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <Kicker n="01">Six practices</Kicker>
              <h2 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-6xl">
                Hover to open<span className="text-signal">.</span>
              </h2>
            </div>
            <p className="max-w-sm text-ink/70">Each panel is a practice with its own page, deliverables and starting price. Start with one; expand when it pays for itself.</p>
          </div>
          <ExpandingPanels />
        </div>
      </section>

      <section className="border-y border-ink/15 bg-paper px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-[1440px]">
          <Kicker n="02">In detail</Kicker>
          <h2 className="mb-12 mt-4 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-6xl">
            Scroll the stack<span className="text-signal">.</span>
          </h2>
          <div ref={ref} className="space-y-6">
            {SERVICES.map((s, i) => (
              <StackCard key={s.slug} s={s} i={i} total={SERVICES.length} progress={scrollYProgress} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <Kicker n="03">Why agents</Kicker>
              <h2 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-6xl">
                By hand, or<br /><span className="font-serif font-normal normal-case italic tracking-normal text-signal">by agent?</span>
              </h2>
            </div>
            <p className="max-w-sm text-ink/70">Flip the toggle. Same workflow, two very different Tuesdays.</p>
          </div>
          <ComparisonToggle />
        </div>
      </section>

      <CtaBand />
    </>
  );
};
export default Services;

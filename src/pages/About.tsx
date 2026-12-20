import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import ScrollTextReveal from '@/components/ui/scroll-text-reveal';
import CompanyProof from '@/components/ui/company-proof';

const EASE = [0.22, 1, 0.36, 1] as const;

function Kicker({ n, children, dark = false }: { n: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`font-kicker text-[11px] uppercase tracking-[0.22em] ${dark ? 'text-paper/60' : 'text-ink/55'}`}>
      <span className="text-signal">{n}</span>&nbsp;&nbsp;{children}
    </p>
  );
}

const PRINCIPLES = [
  {
    n: '01',
    title: 'Ship working software',
    body: 'Demos over decks. We build in small, visible increments so you can see, and use, what is taking shape, not just hear about it.',
    span: 'md:col-span-3',
    dark: true,
  },
  {
    n: '02',
    title: 'AI where it earns its place',
    body: 'Automation and AI features have to save real time or open real revenue. If a simpler tool does the job, we will say so.',
    span: 'md:col-span-3',
    dark: false,
  },
  {
    n: '03',
    title: 'Written clarity',
    body: 'Clear USD pricing, written milestones and regular demos, so you always know where your project stands and what comes next.',
    span: 'md:col-span-2',
    dark: false,
  },
  {
    n: '04',
    title: 'Honest scope',
    body: 'We would rather narrow a first release and ship it well than promise everything and deliver late. Trade offs are stated up front.',
    span: 'md:col-span-2',
    dark: false,
  },
  {
    n: '05',
    title: 'Built to be handed over',
    body: 'Readable code, sensible architecture and documentation as we go, your product should never be hostage to whoever built it.',
    span: 'md:col-span-2',
    dark: false,
  },
];

const STEPS = [
  {
    n: '01',
    title: 'Listen first',
    body: 'Tell us what you are building. We reply within 1 business day with honest next steps, including if we are not the right fit.',
  },
  {
    n: '02',
    title: 'Scope in writing',
    body: 'Milestones, deliverables and USD pricing agreed before work starts. No vague estimates, no surprise line items later.',
  },
  {
    n: '03',
    title: 'Build in the open',
    body: 'Regular demos and daily overlap with your working day, across time zones. You see progress as it happens, not at the end.',
  },
  {
    n: '04',
    title: 'Launch, then improve',
    body: 'We ship, measure what real users do, and iterate on what matters, with maintenance and support if you want it.',
  },
];

const STRIP = [
  { value: 'Remote first', label: 'How we work, by default' },
  { value: 'Global', label: 'Clients across time zones' },
  { value: 'USD', label: 'Transparent pricing' },
  { value: '1 business day', label: 'Reply to every enquiry' },
];

const About: React.FC = () => {
  const reduce = useReducedMotion();
  const rise = (delay = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 32 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.8, delay, ease: EASE },
  });

  return (
    <div className="overflow-x-clip bg-paper text-ink">
      {/* Editorial hero */}
      <section className="grain relative overflow-hidden border-b border-ink/15">
        <div className="relative mx-auto w-full max-w-[1440px] px-5 pb-16 pt-16 md:px-10 md:pb-24 md:pt-24">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <Kicker n="/ About">BrijTech, AI &amp; software studio</Kicker>
            <p className="hidden font-kicker text-[11px] uppercase tracking-[0.18em] text-ink/55 md:block">
              Remote first · Working worldwide
            </p>
          </div>
          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.08, ease: EASE }}
            className="mt-10 max-w-6xl break-words font-display text-[13vw] font-bold uppercase leading-[0.95] tracking-tight sm:text-7xl md:text-8xl lg:text-9xl"
          >
            We build software that{' '}
            <span className="font-serif font-normal normal-case italic tracking-normal text-signal">works</span>{' '}
            for a living
          </motion.h1>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22, ease: EASE }}
            className="mt-12 grid gap-8 border-t border-ink/15 pt-8 md:grid-cols-2"
          >
            <p className="max-w-xl text-lg leading-relaxed text-ink/70 md:text-xl">
              BrijTech is a remote first AI and software development studio. We help founders
              and businesses around the world turn ambitious ideas into working web, mobile
              and AI products.
            </p>
            <p className="max-w-xl text-base leading-relaxed text-ink/60 md:justify-self-end">
              Our focus areas are AI/ML and automation, cloud native architecture, and modern
              web and mobile applications, delivered with written milestones, regular demos
              and clear USD pricing.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Manifesto */}
      <section className="mx-auto w-full max-w-[1440px] px-5 py-20 md:px-10 md:py-32">
        <Kicker n="/ 01">Manifesto</Kicker>
        <ScrollTextReveal
          className="mt-10 max-w-5xl font-display text-3xl font-bold uppercase leading-[1.15] tracking-tight sm:text-4xl md:text-6xl"
          text="Most software fails quietly, late, over budget, and *unused.* We would rather ship something *smaller,* sooner, that people actually rely on, then earn the right to build the rest."
        />
      </section>

      {/* Values / principles bento */}
      <section className="border-y border-ink/15">
        <div className="mx-auto w-full max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Kicker n="/ 02">Principles</Kicker>
              <h2 className="mt-6 font-display text-4xl font-bold uppercase leading-[0.98] tracking-tight md:text-6xl">
                What we{' '}
                <span className="font-serif font-normal normal-case italic tracking-normal text-signal">hold</span>{' '}
                to
              </h2>
            </div>
            <p className="max-w-sm text-[15px] leading-relaxed text-ink/60">
              Trust, speed, scalability and innovation, expressed as working habits, not
              wall posters.
            </p>
          </div>

          <div className="mt-12 grid gap-px border border-ink/15 bg-ink/15 md:grid-cols-6">
            {PRINCIPLES.map((p, i) => (
              <motion.article
                key={p.n}
                {...rise(i * 0.06)}
                className={`${p.span} ${p.dark ? 'grain grain-dark relative overflow-hidden bg-ink text-paper' : 'bg-paper'} p-7 md:p-10`}
              >
                <p className="relative font-kicker text-sm text-signal">/{p.n}</p>
                <h3 className="relative mt-14 font-display text-2xl font-bold uppercase leading-tight tracking-tight md:mt-20 md:text-3xl">
                  {p.title}
                </h3>
                <p className={`relative mt-4 max-w-md text-[15px] leading-relaxed ${p.dark ? 'text-paper/70' : 'text-ink/65'}`}>
                  {p.body}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* How we work timeline */}
      <section className="mx-auto w-full max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
        <Kicker n="/ 03">How we work</Kicker>
        <h2 className="mt-6 max-w-3xl font-display text-4xl font-bold uppercase leading-[0.98] tracking-tight md:text-6xl">
          From first call to{' '}
          <span className="font-serif font-normal normal-case italic tracking-normal text-signal">launched</span>
        </h2>

        <ol className="relative mt-14 border-l border-ink/15 md:ml-2">
          {STEPS.map((s, i) => (
            <motion.li key={s.n} {...rise(i * 0.05)} className="relative pb-12 pl-8 last:pb-0 md:pl-14">
              <span aria-hidden className="absolute -left-[5px] top-2 h-[9px] w-[9px] bg-signal" />
              <div className="grid gap-3 md:grid-cols-[120px_minmax(0,1fr)_minmax(0,1.2fr)] md:items-baseline md:gap-8">
                <p className="font-kicker text-sm text-signal">Step {s.n}</p>
                <h3 className="font-display text-2xl font-bold uppercase leading-tight tracking-tight md:text-3xl">
                  {s.title}
                </h3>
                <p className="max-w-xl text-[15px] leading-relaxed text-ink/65">{s.body}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </section>

      {/* Honest-labels strip */}
      <section aria-label="How we work, in short" className="border-y border-ink/15">
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-2 lg:grid-cols-4">
          {STRIP.map((item, i) => (
            <motion.div
              key={item.value}
              {...rise(i * 0.06)}
              className={`px-5 py-10 md:px-10 md:py-14 ${i > 0 ? 'border-l border-ink/15' : ''} ${i >= 2 ? 'max-lg:border-t max-lg:border-ink/15' : ''} ${i === 2 ? 'max-lg:border-l-0' : ''}`}
            >
              <p className="break-words font-display text-2xl font-bold uppercase leading-none tracking-tight sm:text-3xl md:text-4xl">
                {item.value}
              </p>
              <p className="mt-3 font-kicker text-[11px] uppercase leading-relaxed tracking-[0.16em] text-ink/55">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="grain grain-dark relative overflow-hidden bg-ink text-paper">
        <div className="relative mx-auto w-full max-w-[1440px] px-5 py-20 md:px-10 md:py-32">
          <Kicker n="/ 04" dark>Start a project</Kicker>
          <motion.h2
            {...rise()}
            className="mt-8 max-w-5xl break-words font-display text-4xl font-bold uppercase leading-[0.98] tracking-tight sm:text-6xl md:text-7xl"
          >
            Tell us what you are{' '}
            <span className="font-serif font-normal normal-case italic tracking-normal text-signal">building</span>
          </motion.h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/70">
            Book a call to meet the people who would actually work on your project. We reply
            within 1 business day with honest next steps.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 bg-signal px-7 py-4 font-kicker text-[13px] font-medium uppercase tracking-[0.12em] text-ink transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
            >
              Book a free consultation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
            <Link
              to="/careers"
              className="group inline-flex items-center gap-2 border border-paper/40 px-7 py-4 font-kicker text-[13px] uppercase tracking-[0.12em] text-paper transition-colors hover:border-paper hover:bg-paper hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
            >
              Work with us
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <p className="mt-10 font-kicker text-[11px] uppercase tracking-[0.16em] text-paper/50">
            Remote first · Working worldwide · Reply within 1 business day
          </p>
        </div>
      </section>
      <CompanyProof />
    </div>
  );
};

export default About;

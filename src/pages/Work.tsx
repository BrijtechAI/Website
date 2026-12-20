import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { CtaBand, Kicker, PageHero } from '../components/ui/page-hero';
import FilterTabs from '../components/ui/filter-tabs';
import TracingBeam from '../components/ui/tracing-beam';
import { CASE_STUDIES } from '../data/caseStudies';

const EASE = [0.22, 1, 0.36, 1] as const;

interface Project {
  title: string; sector: string; category: string; body: string; stack: string;
  challenge: string; build: string; outcome: string;
}

const PROJECTS: Project[] = [
  {
    title: 'FinTech AI Dashboard', sector: 'Financial technology', category: 'AI',
    body: 'Real time market data, ML pipelines and dashboards a trading team can read at a glance.',
    stack: 'React · Python · TensorFlow · AWS',
    challenge: 'Analysts were stitching together feeds by hand before they could even start analysing.',
    build: 'Streaming ingestion, ML signal pipelines and a dashboard designed for glanceability under pressure.',
    outcome: 'Illustrative scope: the pattern we would propose, measure analyst hours saved, not vanity metrics.',
  },
  {
    title: 'Healthcare IoT Platform', sector: 'Healthcare', category: 'Enterprise',
    body: 'Medical devices streaming into cloud analytics for patient monitoring and faster response.',
    stack: 'Node.js · MongoDB · AWS IoT · React',
    challenge: 'Device data existed, but nobody saw it until a problem had already escalated.',
    build: 'Device ingestion, threshold alerting and a monitoring console with an audit trail.',
    outcome: 'Illustrative scope: alert latency and false-alarm rate are the numbers that matter here.',
  },
  {
    title: 'Ecommerce Mobile App', sector: 'Retail', category: 'Mobile',
    body: 'Cross platform shopping with AR product preview and secure payments.',
    stack: 'React Native · ARKit/ARCore · Stripe',
    challenge: 'Returns driven by “it looked different in the room”, a visualisation problem, not a catalogue problem.',
    build: 'AR preview in the product flow, one tap checkout and store publishing handled end to end.',
    outcome: 'Illustrative scope: we would judge it on conversion and return rate, agreed before build.',
  },
  {
    title: 'Smart City Management', sector: 'Public sector', category: 'Web',
    body: 'Traffic, energy and citizen services in one operations platform.',
    stack: 'React · Node.js · PostgreSQL · Maps API',
    challenge: 'Three departments, three systems, one city, and no shared picture of what was happening.',
    build: 'A unified operations console with role-based views and live map layers.',
    outcome: 'Illustrative scope: response coordination time is the metric we would baseline first.',
  },
  {
    title: 'AI Content Generator', sector: 'Marketing', category: 'AI',
    body: 'On brand content generation with custom tuned models and approval workflows.',
    stack: 'Python · OpenAI · React · PostgreSQL',
    challenge: 'A small team, a large content calendar, and brand voice that generic tools kept flattening.',
    build: 'Retrieval over brand assets, draft generation and a human approval queue with edit tracking.',
    outcome: 'Illustrative scope: drafts approved without edits is the honest quality signal.',
  },
  {
    title: 'Logistics Management', sector: 'Logistics', category: 'Enterprise',
    body: 'Route optimisation, live tracking and automated scheduling for delivery fleets.',
    stack: 'Angular · Spring Boot · Maps API',
    challenge: 'Dispatchers planned routes from memory while customers asked “where is my delivery?” all day.',
    build: 'Route optimisation, live tracking links and automated customer notifications.',
    outcome: 'Illustrative scope: kilometres per delivery and “where is it” calls are the scoreboard.',
  },
];

const CATEGORIES = ['All', 'AI', 'Web', 'Mobile', 'Enterprise'];

const Work: React.FC = () => {
  const reduce = useReducedMotion();
  const [cat, setCat] = useState('All');
  const [selected, setSelected] = useState<Project | null>(null);
  const shown = cat === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === cat);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setSelected(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <PageHero
        kicker="Work, illustrative examples"
        title="The kind of"
        serif="things we ship."
        body="These are illustrative examples of our delivery range, labelled as such, not client case studies. Ask on a call and we will walk you through verifiable work relevant to your industry."
      />
      <section className="bg-paper px-5 py-14 md:px-10 md:py-20">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-5">
            <FilterTabs tabs={CATEGORIES} value={cat} onChange={setCat} idPrefix="work" />
            <p className="font-kicker text-[11px] uppercase tracking-[0.16em] text-ink/55">
              {shown.length} illustrative project{shown.length === 1 ? '' : 's'} · Click to open
            </p>
          </div>
          <TracingBeam>
            <motion.div layout={!reduce} className="border-t border-ink">
              <AnimatePresence mode="popLayout" initial={false}>
                {shown.map((p, i) => (
                  <motion.button key={p.title} layout={!reduce} type="button" onClick={() => setSelected(p)}
                    initial={reduce ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -12 }}
                    transition={{ duration: 0.4, delay: reduce ? 0 : i * 0.05, ease: EASE }}
                    className="group grid w-full gap-2 border-b border-ink/20 py-6 text-left transition-colors hover:bg-ink hover:text-paper md:grid-cols-12 md:items-baseline md:px-4">
                    <span className="font-kicker text-sm text-signal md:col-span-1">0{i + 1}</span>
                    <span className="font-display text-3xl font-bold tracking-tight md:col-span-5 md:text-4xl">{p.title}</span>
                    <span className="font-kicker text-[11px] uppercase tracking-[0.16em] opacity-60 md:col-span-2">{p.sector}</span>
                    <span className="max-w-md text-[15px] leading-relaxed opacity-75 md:col-span-3">
                      {p.body}
                      <span className="mt-1 block font-kicker text-[11px] uppercase tracking-[0.12em] opacity-60">{p.stack}</span>
                    </span>
                    <ArrowUpRight className="hidden h-6 w-6 justify-self-end text-signal transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 md:col-span-1 md:block" />
                  </motion.button>
                ))}
              </AnimatePresence>
            </motion.div>
          </TracingBeam>
          <p className="mt-8 max-w-2xl text-ink/65">
            Want the real thing? <Link to="/contact" className="font-medium text-ink underline decoration-signal underline-offset-4 hover:text-signal">Book a call</Link> and
            we will share verifiable, relevant work directly, with permission from the people it belongs to.
          </p>
        </div>
      </section>

      <section className="border-t border-ink/15 bg-paper px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-[1440px]">
          <Kicker n="●">Sample case studies</Kicker>
          <h2 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-6xl">
            How a pilot<br /><span className="font-serif font-normal normal-case italic tracking-normal text-signal">actually runs.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/70">
            Detailed sample scenarios based on our capabilities and live demos. Problem,
            approach, architecture, timeline and the target outcomes we would agree before
            building. Labelled samples, not client engagements.
          </p>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {CASE_STUDIES.map((c, i) => (
              <Link key={c.slug} to={`/work/${c.slug}`}
                className="group flex flex-col border border-ink p-7 transition-colors hover:bg-ink hover:text-paper">
                <p className="font-kicker text-[11px] uppercase tracking-[0.16em] text-signal">0{i + 1} · {c.sector}</p>
                <p className="mt-4 font-display text-2xl font-extrabold leading-tight tracking-tight">{c.title}</p>
                <p className="mt-3 flex-1 leading-relaxed opacity-75">{c.summary}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-kicker text-[12px] uppercase tracking-[0.14em]">
                  Read the scenario <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            ))}
          </div>

          <div className="grain grain-dark relative mt-14 overflow-hidden bg-ink px-7 py-10 text-paper md:px-10">
            <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="font-kicker text-[11px] uppercase tracking-[0.18em] text-signal">Client stories</p>
                <p className="mt-3 font-display text-3xl font-extrabold tracking-tight md:text-4xl">
                  Real testimonials are <span className="font-serif font-normal italic text-signal">coming soon.</span>
                </p>
                <p className="mt-3 max-w-2xl leading-relaxed text-paper/75">
                  We would rather show you labelled samples and live demos than invented quotes.
                  Pilot clients who agree get featured here with their real numbers, and only
                  with permission. Want to be the first story on this page?
                </p>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <Link to="/contact?source=pilot-client-story"
                  className="inline-flex items-center gap-2 bg-signal px-7 py-4 font-kicker text-[13px] font-medium uppercase tracking-[0.12em] text-ink">
                  Become a pilot client <ArrowUpRight className="h-4 w-4" />
                </Link>
                <p className="mt-3 font-kicker text-[11px] uppercase tracking-[0.14em] text-paper/65">Two week pilot · Reply within 1 business day</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selected && (
          <motion.div className="fixed inset-0 z-[70] flex items-end justify-center bg-ink/70 p-0 sm:items-center sm:p-6"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setSelected(null)} role="dialog" aria-modal="true" aria-label={selected.title}>
            <motion.div
              initial={reduce ? false : { y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={reduce ? undefined : { y: 60, opacity: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="grain max-h-[92vh] w-full max-w-3xl overflow-y-auto border border-ink bg-paper px-6 py-8 shadow-[12px_12px_0_#ff6a13] md:px-10 md:py-10">
              <div className="relative z-10">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <Kicker n="●">Illustrative example, {selected.sector}</Kicker>
                    <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight md:text-5xl">{selected.title}</h2>
                  </div>
                  <button type="button" onClick={() => setSelected(null)} aria-label="Close"
                    className="shrink-0 border border-ink p-2 transition-colors hover:bg-ink hover:text-paper">
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <p className="mt-4 font-kicker text-[11px] uppercase tracking-[0.16em] text-ink/55">{selected.stack}</p>
                <div className="mt-8 space-y-7">
                  {([['The challenge', selected.challenge], ['What we would build', selected.build], ['How we would judge it', selected.outcome]] as const).map(([h, b]) => (
                    <div key={h} className="border-t border-ink/15 pt-5">
                      <h3 className="font-kicker text-[11px] uppercase tracking-[0.18em] text-signal">{h}</h3>
                      <p className="mt-2 text-lg leading-relaxed text-ink/80">{b}</p>
                    </div>
                  ))}
                </div>
                <Link to={`/contact?message=${encodeURIComponent(`I saw the illustrative “${selected.title}” example and want something similar. `)}`}
                  className="group mt-9 inline-flex items-center gap-2 bg-signal px-7 py-4 font-kicker text-[13px] font-medium uppercase tracking-[0.12em] text-ink">
                  Build something like this <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <CtaBand />
    </>
  );
};
export default Work;

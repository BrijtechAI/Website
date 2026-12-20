import React, { Suspense, lazy } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { SERVICES, serviceBySlug } from '../data/services';
import { Breadcrumb, CtaBand, Kicker } from '../components/ui/page-hero';
import FaqAccordion from '../components/ui/faq-accordion';
import { SpotlightCard } from '../components/ui/spotlight-card';
const AgentPlayground = lazy(() => import('../components/ui/agent-playground'));
const RagPipeline = lazy(() => import('../components/ui/rag-pipeline'));
const ComputerUseDemo = lazy(() => import('../components/ui/computer-use-demo'));
const PromptToProduct = lazy(() => import('../components/ui/prompt-to-product'));

const DEMOS: Record<string, { kicker: string; title: string; serif: string; body: string; el: React.ReactNode }> = {
  'ai-agents': {
    kicker: 'Live sample simulation', title: 'Run the agent.', serif: 'Approve the send.',
    body: 'This is the shape of every agent we ship: plan, tool calls, human approval, audit trail. Try approving and rejecting.',
    el: <AgentPlayground />,
  },
  automation: {
    kicker: 'Live sample simulation', title: 'No API.', serif: 'Still automated.',
    body: 'When tools do not talk, the agent uses the browser like a person and lifts the data into your systems. Watch the sample run.',
    el: <ComputerUseDemo />,
  },
  'custom-software': {
    kicker: 'Live sample simulation', title: 'Prompt in.', serif: 'Product out.',
    body: 'Pilots start as a prompt and a skeleton you can click. Watch a sample interface assemble itself with code streaming beside it.',
    el: <PromptToProduct />,
  },
};

const EASE = [0.22, 1, 0.36, 1] as const;

const ServiceDetail: React.FC = () => {
  const { slug } = useParams();
  const reduce = useReducedMotion();
  const s = slug ? serviceBySlug(slug) : undefined;
  if (!s) return <Navigate to="/services" replace />;
  const others = SERVICES.filter((x) => x.slug !== s.slug);

  return (
    <>
      <section className={`grain relative overflow-hidden border-b ${s.dark ? 'grain-dark border-paper/15 bg-ink text-paper' : 'border-ink/15 bg-paper'}`}>
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-14 md:px-10 md:py-20">
          <div className={s.dark ? '[&_a]:text-paper/60 [&_span]:text-paper/60' : ''}>
            <Breadcrumb trail={[['Home', '/'], ['Services', '/services'], [s.title, `/services/${s.slug}`]]} />
          </div>
          <motion.div initial={reduce ? false : { opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}>
            <Kicker n={`/${s.n}`} dark={s.dark}>Service, working worldwide</Kicker>
            <h1 className="mt-5 font-display text-[clamp(2.8rem,8vw,6.5rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.04em]">
              {s.title}<br />
              <span className="font-serif font-normal normal-case italic tracking-normal text-signal">{s.serif}</span>
            </h1>
            <div className="mt-9 grid items-start gap-10 lg:grid-cols-12">
              <p className={`max-w-2xl text-lg leading-relaxed lg:col-span-7 ${s.dark ? 'text-paper/75' : 'text-ink/70'}`}>{s.hero}</p>
              <div className={`border px-6 py-6 lg:col-span-5 ${s.dark ? 'border-paper/25' : 'border-ink'}`}>
                <p className="font-kicker text-[11px] uppercase tracking-[0.18em] text-signal">How it is priced</p>
                <p className="mt-2 font-display text-4xl font-extrabold tracking-tight">{s.scopeLabel}</p>
                <p className={`mt-2 font-kicker text-[12px] uppercase tracking-[0.12em] ${s.dark ? 'text-paper/60' : 'text-ink/60'}`}>{s.timeline} · USD · Fixed scope</p>
                <Link to={`/contact?message=${encodeURIComponent(`I am interested in ${s.title} (${s.scopeLabel}). `)}`}
                  className="group mt-6 inline-flex items-center gap-2 bg-signal px-6 py-3.5 font-kicker text-[13px] font-medium uppercase tracking-[0.12em] text-ink">
                  Start with this <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>


      <section className="border-b border-ink/15 bg-paper px-5 py-10 md:px-10" aria-label="Summary">
        <div className="mx-auto grid max-w-[1440px] gap-6 md:grid-cols-12">
          <p className="font-kicker text-[11px] uppercase tracking-[0.2em] text-signal md:col-span-2">In short</p>
          <p className="text-lg leading-relaxed text-ink/80 md:col-span-10">
            {s.short} Timeline: {s.timeline}. {s.scopeLabel}, fixed scope and quoted in writing.
            Human approval is built in where it matters, and every step is logged.
          </p>
        </div>
      </section>

      <section className="bg-paper px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-[1440px]">
          <Kicker n="01">What we build</Kicker>
          <h2 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-6xl">
            Four ways in<span className="text-signal">.</span>
          </h2>
          <div className="mt-12 grid border border-ink md:grid-cols-2">
            {s.build.map((b, i) => (
              <SpotlightCard key={b.title} delay={(i % 2) * 0.08}
                className={`bg-paper px-6 py-8 md:px-9 ${i % 2 === 0 ? 'md:border-r md:border-ink/15' : ''} ${i < 2 ? 'border-b border-ink/15' : ''}`}>
                <p className="font-kicker text-sm text-signal">0{i + 1}</p>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight md:text-3xl">{b.title}</h3>
                <p className="mt-3 leading-relaxed text-ink/70">{b.body}</p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>


      {DEMOS[s.slug] && (
        <section className="border-b border-ink/15 bg-paper px-5 py-16 md:px-10 md:py-24">
          <div className="mx-auto max-w-[1440px]">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
              <div>
                <Kicker n="●">{DEMOS[s.slug].kicker}</Kicker>
                <h2 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-6xl">
                  {DEMOS[s.slug].title}<br />
                  <span className="font-serif font-normal normal-case italic tracking-normal text-signal">{DEMOS[s.slug].serif}</span>
                </h2>
              </div>
              <p className="max-w-sm leading-relaxed text-ink/70">
                {DEMOS[s.slug].body}{' '}
                <Link to="/showcase" className="font-medium text-ink underline decoration-signal underline-offset-4 hover:text-signal">More demos</Link>
              </p>
            </div>
            <Suspense fallback={<div className="grid min-h-[320px] place-items-center border border-ink/20 font-kicker text-[12px] uppercase tracking-[0.16em] text-ink/55">Loading sample</div>}>
              {DEMOS[s.slug].el}
            </Suspense>
            {s.slug === 'ai-agents' && (
              <div className="mt-16">
                <Kicker n="●">RAG pipeline · Sample simulation</Kicker>
                <h3 className="mt-4 font-display text-3xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-5xl">
                  Answers with <span className="font-serif font-normal normal-case italic tracking-normal text-signal">receipts.</span>
                </h3>
                <div className="mt-8">
                  <Suspense fallback={null}><RagPipeline /></Suspense>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      <section className="border-y border-ink/15 bg-paper px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Kicker n="02">Deliverables</Kicker>
            <h2 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-5xl">
              What you<br /><span className="font-serif font-normal normal-case italic tracking-normal text-signal">actually get.</span>
            </h2>
            <ul className="mt-9 divide-y divide-ink/12 border-y border-ink/15">
              {s.deliverables.map((d) => (
                <li key={d} className="flex items-center gap-3 py-3.5 font-medium">
                  <Check className="h-4 w-4 shrink-0 text-signal" />{d}
                </li>
              ))}
            </ul>
            <p className="mt-6 font-kicker text-[11px] uppercase tracking-[0.16em] text-ink/55">
              Stack: {s.stack.join(' · ')}
            </p>
          </div>
          <div className="lg:col-span-7">
            <Kicker n="03">Process</Kicker>
            <h2 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-5xl">
              Map. Build.<br /><span className="font-serif font-normal normal-case italic tracking-normal text-signal">Approve. Launch.</span>
            </h2>
            <div className="mt-9 grid gap-px border border-ink bg-ink sm:grid-cols-2">
              {s.process.map((p, i) => (
                <motion.div key={p.step}
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
                  className={`px-6 py-7 ${i === 3 ? 'bg-ink text-paper' : 'bg-paper'}`}>
                  <p className="font-kicker text-sm text-signal">0{i + 1}</p>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-tight">{p.step}</h3>
                  <p className={`mt-2 leading-relaxed ${i === 3 ? 'text-paper/70' : 'text-ink/70'}`}>{p.body}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Kicker n="04">Questions</Kicker>
            <h2 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-5xl">
              Before<br /><span className="font-serif font-normal normal-case italic tracking-normal text-signal">you ask.</span>
            </h2>
            <p className="mt-5 max-w-xs text-ink/70">{s.scopeLabel}. {s.timeline}.</p>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion faqs={s.faqs} idPrefix={`svc-${s.slug}`} />
          </div>
        </div>
      </section>

      <section className="border-t border-ink/15 bg-paper px-5 py-16 md:px-10">
        <div className="mx-auto max-w-[1440px]">
          <Kicker n="●">Keep exploring</Kicker>
          <div className="mt-8 border-t border-ink">
            {others.map((o) => (
              <Link key={o.slug} to={`/services/${o.slug}`}
                className="group grid items-baseline gap-2 border-b border-ink/20 py-5 transition-colors hover:bg-ink hover:text-paper md:grid-cols-12 md:px-4">
                <span className="font-kicker text-sm text-signal md:col-span-1">/{o.n}</span>
                <span className="font-display text-3xl font-bold tracking-tight md:col-span-6">
                  {o.title} <span className="font-serif font-normal italic text-signal">{o.serif}</span>
                </span>
                <span className="font-kicker text-[11px] uppercase tracking-[0.14em] opacity-60 md:col-span-4">{o.scopeLabel}</span>
                <ArrowRight className="hidden h-6 w-6 justify-self-end text-signal transition-transform group-hover:translate-x-1 md:col-span-1 md:block" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
};
export default ServiceDetail;

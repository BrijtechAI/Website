import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { LANDING_PAGES, landingBySlug } from '../data/landing';
import { SERVICES } from '../data/services';
import { Breadcrumb, CtaBand, Kicker } from '../components/ui/page-hero';
import FaqAccordion from '../components/ui/faq-accordion';
import { SpotlightCard } from '../components/ui/spotlight-card';

const PROCESS = [
  { step: 'Map', body: 'We shadow one workflow and mark the trigger, tools, decisions and approval points.' },
  { step: 'Build', body: 'Agent and integrations built in weekly demos, tested against your real cases.' },
  { step: 'Approve', body: 'Your team approves real outputs. Tone, thresholds and escalation get tuned.' },
  { step: 'Launch', body: 'Go live with monitoring, audit logs and a clear owner on your side.' },
];

export default function Landing({ kind }: { kind: 'industry' | 'compare' }) {
  const { slug } = useParams();
  const page = slug ? landingBySlug(kind, slug) : undefined;
  if (!page) return <Navigate to="/services" replace />;
  const services = SERVICES.filter((s) => page.services.includes(s.slug));
  const related = LANDING_PAGES.filter((p) => p.slug !== page.slug);
  const base = kind === 'industry' ? '/industries' : '/compare';
  const baseLabel = kind === 'industry' ? 'Industries' : 'Compare';

  return (
    <>
      <section className="grain relative overflow-hidden border-b border-ink/15 bg-paper">
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-14 md:px-10 md:py-20">
          <Breadcrumb trail={[['Home', '/'], [baseLabel, base], [page.title, `${base}/${page.slug}`]]} />
          <Kicker n="●">{kind === 'industry' ? 'Industry' : 'Comparison'}, working worldwide</Kicker>
          <h1 className="mt-5 font-display text-[clamp(2.8rem,8vw,6.5rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.04em]">
            {page.title}<br />
            <span className="font-serif font-normal normal-case italic tracking-normal text-signal">{page.serif}</span>
          </h1>
          <div className="mt-9 grid items-start gap-10 lg:grid-cols-12">
            <p className="max-w-2xl text-lg leading-relaxed text-ink/75 lg:col-span-7">{page.answer}</p>
            <div className="border border-ink px-6 py-6 lg:col-span-5">
              <p className="font-kicker text-[11px] uppercase tracking-[0.18em] text-signal">How it starts</p>
              <p className="mt-2 font-display text-3xl font-extrabold tracking-tight">Free audit, fixed scope pilot</p>
              <p className="mt-2 text-ink/70">Quoted in writing after the audit. Human approval built in.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to={`/contact?message=${encodeURIComponent(`I am interested in ${page.title}. `)}`}
                  className="inline-flex items-center gap-2 bg-signal px-6 py-3.5 font-kicker text-[13px] font-medium uppercase tracking-[0.12em] text-ink">
                  Book a free audit <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link to="/showcase" className="inline-flex items-center gap-2 border border-ink px-6 py-3.5 font-kicker text-[13px] font-medium uppercase tracking-[0.12em]">
                  See live demos
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-[1440px]">
          <Kicker n="01">{kind === 'industry' ? 'Where time leaks' : 'How to choose'}</Kicker>
          <h2 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-6xl">
            The pain<span className="text-signal">.</span>
          </h2>
          <div className="mt-12 grid border border-ink md:grid-cols-2">
            {page.pains.map((b, i) => (
              <SpotlightCard key={b.title} delay={(i % 2) * 0.08}
                className={`bg-paper px-6 py-8 md:px-9 ${i % 2 === 0 ? 'md:border-r md:border-ink/15' : ''} border-b border-ink/15`}>
                <p className="font-kicker text-sm text-signal">0{i + 1}</p>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight md:text-3xl">{b.title}</h3>
                <p className="mt-3 leading-relaxed text-ink/70">{b.body}</p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {page.table && (
        <section className="border-y border-ink/15 bg-paper px-5 py-16 md:px-10 md:py-24">
          <div className="mx-auto max-w-[1440px]">
            <Kicker n="02">Side by side</Kicker>
            <h2 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-6xl">
              The table<span className="text-signal">.</span>
            </h2>
            <div className="mt-12 overflow-x-auto border border-ink">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="bg-ink text-paper">
                    {page.table.head.map((h) => (
                      <th key={h} className="px-6 py-4 font-kicker text-[12px] uppercase tracking-[0.16em]">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {page.table.rows.map((row) => (
                    <tr key={row[0]} className="border-t border-ink/15">
                      {row.map((cell, i) => (
                        <td key={i} className={`px-6 py-4 ${i === 0 ? 'font-display font-bold' : 'text-ink/75'}`}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      <section className="bg-paper px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-[1440px]">
          <Kicker n={page.table ? '03' : '02'}>Illustrative examples, sample scenarios</Kicker>
          <h2 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-6xl">
            What it looks like<span className="text-signal">.</span>
          </h2>
          <div className="mt-12 grid gap-px border border-ink bg-ink md:grid-cols-3">
            {page.examples.map((e) => (
              <div key={e.title} className="bg-paper px-6 py-8">
                <Check className="h-5 w-5 text-signal" />
                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight">{e.title}</h3>
                <p className="mt-3 leading-relaxed text-ink/70">{e.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-ink/60">
            Examples are illustrative scenarios, not client engagements. Run the sample agents yourself in the{' '}
            <Link to="/showcase" className="font-medium text-ink underline decoration-signal underline-offset-4 hover:text-signal">agentic showcase</Link>.
          </p>
        </div>
      </section>

      <section className="border-y border-ink/15 bg-paper px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-[1440px]">
          <Kicker n="●">Process</Kicker>
          <h2 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-6xl">
            Map. Build. <span className="font-serif font-normal normal-case italic tracking-normal text-signal">Approve. Launch.</span>
          </h2>
          <div className="mt-12 grid gap-px border border-ink bg-ink sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((p, i) => (
              <div key={p.step} className={`px-6 py-7 ${i === 3 ? 'bg-ink text-paper' : 'bg-paper'}`}>
                <p className="font-kicker text-sm text-signal">0{i + 1}</p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight">{p.step}</h3>
                <p className={`mt-2 leading-relaxed ${i === 3 ? 'text-paper/70' : 'text-ink/70'}`}>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Kicker n="●">Questions</Kicker>
            <h2 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-5xl">
              Before<br /><span className="font-serif font-normal normal-case italic tracking-normal text-signal">you ask.</span>
            </h2>
            <div className="mt-8 space-y-3">
              {services.map((s) => (
                <Link key={s.slug} to={`/services/${s.slug}`} className="group flex items-center justify-between border border-ink/20 px-5 py-4 font-medium hover:bg-ink hover:text-paper">
                  {s.title} <ArrowRight className="h-4 w-4 text-signal transition-transform group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion faqs={page.faqs} idPrefix={`landing-${page.slug}`} />
          </div>
        </div>
      </section>

      <section className="border-t border-ink/15 bg-paper px-5 py-16 md:px-10">
        <div className="mx-auto max-w-[1440px]">
          <Kicker n="●">Keep exploring</Kicker>
          <div className="mt-8 border-t border-ink">
            {related.map((o) => (
              <Link key={o.kind + o.slug} to={`/${o.kind === 'industry' ? 'industries' : 'compare'}/${o.slug}`}
                className="group grid items-baseline gap-2 border-b border-ink/20 py-5 transition-colors hover:bg-ink hover:text-paper md:grid-cols-12 md:px-4">
                <span className="font-kicker text-[11px] uppercase tracking-[0.14em] text-signal md:col-span-2">{o.kind}</span>
                <span className="font-display text-3xl font-bold tracking-tight md:col-span-9">
                  {o.title} <span className="font-serif font-normal italic text-signal">{o.serif}</span>
                </span>
                <ArrowRight className="hidden h-6 w-6 justify-self-end text-signal transition-transform group-hover:translate-x-1 md:col-span-1 md:block" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

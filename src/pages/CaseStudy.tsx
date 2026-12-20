import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { CASE_STUDIES } from '../data/caseStudies';
import { Breadcrumb, CtaBand, Kicker } from '../components/ui/page-hero';

const Section: React.FC<{ n: string; title: string; items: string[] }> = ({ n, title, items }) => (
  <section className="border-t border-ink/15 py-10">
    <Kicker n={n}>{title}</Kicker>
    <ul className="mt-6 space-y-4">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-lg leading-relaxed text-ink/80">
          <Check className="mt-1.5 h-4 w-4 shrink-0 text-signal" aria-hidden />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </section>
);

const CaseStudy: React.FC = () => {
  const { slug } = useParams();
  const study = CASE_STUDIES.find((c) => c.slug === slug);
  if (!study) return <Navigate to="/work" replace />;
  const others = CASE_STUDIES.filter((c) => c.slug !== study.slug);

  return (
    <>
      <section className="grain relative overflow-hidden border-b border-ink/15 bg-paper">
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-14 md:px-10 md:py-20">
          <Breadcrumb trail={[['Home', '/'], ['Work', '/work'], ['Sample case study', '/work']]} />
          <Kicker n="●">{study.sector}</Kicker>
          <h1 className="mt-5 max-w-5xl font-display text-[clamp(2.4rem,6.5vw,5.25rem)] font-extrabold leading-[0.98] tracking-[-0.03em]">
            {study.title}
          </h1>
          <p className="mt-6 max-w-3xl text-xl leading-relaxed text-ink/70">{study.summary}</p>
          <p className="mt-8 max-w-3xl border border-ink bg-paper px-5 py-4 font-medium leading-relaxed shadow-[8px_8px_0_#ff6a13]">
            Illustrative case study. This is a sample scenario based on our capabilities and
            live demos, not a client engagement. Outcomes are targets we would agree and
            measure with you, not achieved results.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={`/services/${study.serviceSlug}`}
              className="inline-flex items-center gap-2 border border-ink px-6 py-3.5 font-kicker text-[12px] font-medium uppercase tracking-[0.12em] hover:bg-ink hover:text-paper">
              {study.serviceLabel} service <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link to="/showcase"
              className="inline-flex items-center gap-2 border border-ink px-6 py-3.5 font-kicker text-[12px] font-medium uppercase tracking-[0.12em] hover:bg-ink hover:text-paper">
              See the live demos <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-paper px-5 py-6 md:px-10">
        <div className="mx-auto max-w-[1100px]">
          <Section n="01" title="The problem" items={study.problem} />
          <Section n="02" title="How we would approach it" items={study.approach} />
          <Section n="03" title="Architecture" items={study.architecture} />

          <section className="border-t border-ink/15 py-10">
            <Kicker n="04">Timeline</Kicker>
            <div className="mt-6 grid border border-ink md:grid-cols-4">
              {study.timeline.map((t, i) => (
                <div key={t.phase} className={`p-6 ${i > 0 ? 'border-t border-ink md:border-l md:border-t-0' : ''}`}>
                  <p className="font-kicker text-[11px] uppercase tracking-[0.18em] text-signal">{t.phase}</p>
                  <p className="mt-3 leading-relaxed text-ink/75">{t.detail}</p>
                </div>
              ))}
            </div>
          </section>

          <Section n="05" title="Example target outcomes" items={study.targets} />
          <Section n="06" title="Guardrails" items={study.guardrails} />

          <div className="grain grain-dark relative my-12 overflow-hidden bg-ink px-6 py-9 text-paper md:px-9">
            <div className="relative z-10">
              <p className="font-kicker text-[11px] uppercase tracking-[0.18em] text-signal">Your version of this</p>
              <p className="mt-3 font-display text-3xl font-extrabold tracking-tight">
                Run it as a two week pilot, <span className="font-serif font-normal italic text-signal">measured honestly.</span>
              </p>
              <p className="mt-3 max-w-2xl leading-relaxed text-paper/75">
                Fixed scope, quoted in writing after a free audit. If the pilot misses the
                agreed targets, you get the evidence and a stop recommendation, not a sales pitch.
              </p>
              <Link to={`/contact?source=case-study-${study.slug}&message=${encodeURIComponent(`I read the sample case study "${study.title}" and want to discuss a pilot. `)}`}
                className="group mt-6 inline-flex items-center gap-2 bg-signal px-6 py-3.5 font-kicker text-[12px] font-medium uppercase tracking-[0.12em] text-ink">
                Discuss a pilot <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          <section className="border-t border-ink/15 py-10">
            <Kicker n="●">More sample case studies</Kicker>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {others.map((o) => (
                <Link key={o.slug} to={`/work/${o.slug}`} className="group border border-ink p-7 transition-colors hover:bg-ink hover:text-paper">
                  <p className="font-kicker text-[11px] uppercase tracking-[0.16em] text-signal">{o.sector}</p>
                  <p className="mt-3 font-display text-2xl font-extrabold tracking-tight">{o.title}</p>
                  <p className="mt-2 leading-relaxed opacity-75">{o.summary}</p>
                </Link>
              ))}
            </div>
            <Link to="/work" className="group mt-8 inline-flex items-center gap-2 font-kicker text-[12px] uppercase tracking-[0.14em] text-ink/70 hover:text-signal">
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" /> All work
            </Link>
          </section>
        </div>
      </section>
      <CtaBand title="Want this in" serif="your stack?" />
    </>
  );
};
export default CaseStudy;

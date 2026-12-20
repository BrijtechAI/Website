import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Minus } from 'lucide-react';
import { SERVICES } from '../data/services';
import { CtaBand, Kicker, PageHero } from '../components/ui/page-hero';
import FaqAccordion from '../components/ui/faq-accordion';
import RoiCalculator from '../components/ui/roi-calculator';
import { Counter, SpotlightCard } from '../components/ui/spotlight-card';
import PilotAudit from '../components/ui/pilot-audit';

const TIERS = [
  {
    name: 'Automation pilot', price: 8000, dark: false,
    body: 'One workflow, live in weeks. Fixed scope, fixed price, human approval built in.',
    items: ['One workflow mapped and built', 'Integrations with your stack', 'Human approval checkpoints', 'Run logs and alerting', 'Team handover'],
  },
  {
    name: 'Product build', price: 15000, dark: true,
    body: 'MVP to platform: design, engineering, cloud and launch by one senior team.',
    items: ['Everything in the pilot', 'Product design and design system', 'Web and/or mobile build', 'Cloud, CI/CD and analytics', 'Launch and iteration support'],
  },
  {
    name: 'Ongoing team', price: 0, dark: false,
    body: 'Agents, features and support on a retainer, priced before we start, not after.',
    items: ['Dedicated senior capacity', 'New agents and features monthly', 'Monitoring and improvements', 'Priority response', 'Monthly planning, written'],
  },
];

const COMPARE: [string, boolean, boolean, boolean][] = [
  ['Fixed scope, known price upfront', true, true, true],
  ['Human approval built in', true, true, true],
  ['You own the code and data', true, true, true],
  ['Product design included', false, true, true],
  ['Cloud and CI/CD setup', false, true, true],
  ['New workflows every month', false, false, true],
  ['Monitoring and improvements', false, false, true],
];

const FAQS = [
  { q: 'Why fixed scope instead of hourly?', a: 'Because you should know the price before we start, not after. We scope tightly, price in USD, and absorb the estimation risk on agreed work.' },
  { q: 'What if the pilot proves the idea but needs more?', a: 'That is the intended path. The pilot is priced to prove value; expansion is scoped from evidence, not from a sales deck.' },
  { q: 'Are there costs beyond your price?', a: 'Third party costs (model usage, hosting, tool subscriptions) are billed in your accounts at cost, so you see exactly what the system costs to run.' },
  { q: 'How do payments work?', a: 'Milestone-based, agreed in writing before work starts. Reply within 1 business day if you want the exact structure for your project.' },
];

const Pricing: React.FC = () => (
  <>
    <PageHero
      kicker="Pricing, USD, fixed scope"
      title="Fixed scope."
      serif="Known price."
      body="Projects start from $8,000. Most clients begin with a fixed scope pilot, one workflow or an MVP, so value is proven before a larger commitment. No hourly meters, no surprise invoices."
    />

    <section className="bg-paper px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid border border-ink md:grid-cols-3">
          {TIERS.map((t, i) => (
            <SpotlightCard key={t.name} dark={t.dark} delay={i * 0.1}
              className={`px-7 py-9 ${t.dark ? 'bg-ink text-paper' : 'bg-paper'} ${i > 0 ? 'border-t border-ink md:border-l md:border-t-0' : ''}`}>
              <p className="font-kicker text-[11px] uppercase tracking-[0.18em] text-signal">{t.name}</p>
              <p className="mt-4 font-display text-4xl font-extrabold tracking-tight">
                {t.price > 0 ? <>From <Counter value={t.price} prefix="$" /></> : 'Monthly'}
              </p>
              <p className={`mt-3 leading-relaxed ${t.dark ? 'text-paper/70' : 'text-ink/70'}`}>{t.body}</p>
              <ul className={`mt-7 space-y-2.5 border-t pt-6 ${t.dark ? 'border-paper/15' : 'border-ink/15'}`}>
                {t.items.map((it) => (
                  <li key={it} className="flex items-start gap-2.5 text-[15px] font-medium">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-signal" />{it}
                  </li>
                ))}
              </ul>
              <Link to={`/contact?message=${encodeURIComponent(`I am interested in the ${t.name} tier. `)}`}
                className="mt-8 inline-flex items-center gap-2 font-kicker text-[12px] uppercase tracking-[0.14em] text-signal">
                Discuss <ArrowRight className="h-4 w-4" />
              </Link>
            </SpotlightCard>
          ))}
        </div>

        <div className="mt-16 overflow-x-auto">
          <Kicker n="01">Compare</Kicker>
          <table className="mt-6 w-full min-w-[640px] border border-ink text-left">
            <thead>
              <tr className="border-b border-ink bg-ink text-paper">
                <th className="px-5 py-4 font-kicker text-[11px] uppercase tracking-[0.16em]">Included</th>
                {TIERS.map((t) => (
                  <th key={t.name} className="px-5 py-4 font-kicker text-[11px] uppercase tracking-[0.16em]">{t.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARE.map(([label, a, b, c]) => (
                <tr key={label} className="border-b border-ink/12 last:border-0 hover:bg-ink/[0.03]">
                  <td className="px-5 py-4 font-medium">{label}</td>
                  {[a, b, c].map((v, i) => (
                    <td key={i} className="px-5 py-4">
                      {v ? <Check className="h-5 w-5 text-signal" aria-label="Included" /> : <Minus className="h-5 w-5 text-ink/30" aria-label="Not included" />}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section className="border-y border-ink/15 bg-paper px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Kicker n="02">Run your numbers</Kicker>
            <h2 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-6xl">
              What does manual<br /><span className="font-serif font-normal normal-case italic tracking-normal text-signal">really cost?</span>
            </h2>
          </div>
          <p className="max-w-sm text-ink/70">An honest estimate with your inputs, the same maths we would do together on a scoping call.</p>
        </div>
        <RoiCalculator />
      </div>
    </section>

    <section className="bg-paper px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-[1440px]">
        <Kicker n="03">Starting prices by service</Kicker>
        <div className="mt-8 border-t border-ink">
          {SERVICES.map((s) => (
            <Link key={s.slug} to={`/services/${s.slug}`}
              className="group grid items-baseline gap-2 border-b border-ink/20 py-5 transition-colors hover:bg-ink hover:text-paper md:grid-cols-12 md:px-4">
              <span className="font-kicker text-sm text-signal md:col-span-1">/{s.n}</span>
              <span className="font-display text-2xl font-bold tracking-tight md:col-span-5 md:text-3xl">{s.title}</span>
              <span className="font-kicker text-[11px] uppercase tracking-[0.14em] opacity-60 md:col-span-3">{s.timeline}</span>
              <span className="font-display text-xl font-extrabold tracking-tight md:col-span-3 md:text-right">From ${s.price.toLocaleString('en-US')}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>

    <section className="border-t border-ink/15 bg-paper px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Kicker n="04">Questions</Kicker>
          <h2 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-5xl">
            Before<br /><span className="font-serif font-normal normal-case italic tracking-normal text-signal">you ask.</span>
          </h2>
        </div>
        <div className="lg:col-span-8"><FaqAccordion faqs={FAQS} idPrefix="pricing" /></div>
      </div>
    </section>

    <PilotAudit />
    <CtaBand title="Start with" serif="a pilot." />
  </>
);
export default Pricing;

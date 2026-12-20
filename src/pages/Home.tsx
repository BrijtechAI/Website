import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform,
  type MotionValue,
} from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Plus } from 'lucide-react';
import NeonScriptPartners from '@/components/ui/neon-script-partners';
import ScrollTextReveal from '@/components/ui/scroll-text-reveal';
import VelocityMarquee from '@/components/ui/velocity-marquee';
import MagneticButton from '@/components/ui/magnetic-button';
import ScrollJourney from '@/components/ui/scroll-journey';
import OutlinedLetter from '@/components/ui/outlined-letter';
import GradientReveal from '@/components/ui/gradient-reveal';
import OrchestrationOrbit from '@/components/ui/orchestration-orbit';
import VoiceDemo from '@/components/ui/voice-demo';
import ExplodedStack from '@/components/ui/exploded-stack';
import PathSteps from '@/components/ui/path-steps';
import ProjectWorkbench from '@/components/ui/project-workbench';
import UseCaseTabs from '@/components/ui/use-case-tabs';
import { SpotlightCard, Counter } from '@/components/ui/spotlight-card';
import TracingBeam from '@/components/ui/tracing-beam';
import ComparisonToggle from '@/components/ui/comparison-toggle';
import IntegrationsWall from '@/components/ui/integrations-wall';
import AgentBuilder from '@/components/ui/agent-builder';
import RoiCalculator from '@/components/ui/roi-calculator';
import PilotAudit from '@/components/ui/pilot-audit';
import CompanyProof from '@/components/ui/company-proof';
import AgentPlayground from '@/components/ui/agent-playground';
import AgentOsPanel from '@/components/ui/agent-os-panel';
import Contact from '../components/Contact/Contact';

const AgentSphere = lazy(() => import('@/components/ui/agent-sphere'));
const HeroCanvas = lazy(() => import('@/components/ui/hero-canvas'));

const EASE = [0.22, 1, 0.36, 1] as const;
const ROTATE = ['AI agents', 'automations', 'products', 'systems'];
const MARQUEE = ['AI Agents', 'Lead Follow up', 'Support Copilots', 'Document Processing', 'WhatsApp + CRM', 'Custom Software', 'Web & Mobile', 'Cloud & DevOps'];

function Kicker({ n, children, dark = false }: { n: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`font-kicker text-[11px] uppercase tracking-[0.22em] ${dark ? 'text-paper/60' : 'text-ink/55'}`}>
      <span className="text-signal">{n}</span>&nbsp;&nbsp;{children}
    </p>
  );
}


/* Defer heavy decorative mounts (canvas / Three.js) until idle or near
   viewport, so they stay out of the initial load and LCP path. */
function useIdleMount() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const w = window as unknown as { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(() => setReady(true), { timeout: 2000 });
      return () => w.cancelIdleCallback?.(id);
    }
    const id = window.setTimeout(() => setReady(true), 600);
    return () => window.clearTimeout(id);
  }, []);
  return ready;
}

function useNearViewport<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    const io = new IntersectionObserver(
      (entries) => { if (entries.some((e) => e.isIntersecting)) setNear(true); },
      { rootMargin: '600px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [near]);
  return { ref, near };
}

/* ---------- Agent console ---------- */
const CONSOLE_STEPS = [
  ['task', 'New lead from website, qualify and follow up'],
  ['tool', 'crm.lookup(contact) → no match, create record'],
  ['tool', 'calendar.check(2 slots, client timezone)'],
  ['agent', 'Drafted reply in your tone, awaiting approval'],
  ['done', 'Follow up sent, meeting booked · CRM updated'],
] as const;

function AgentConsole() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(reduce ? CONSOLE_STEPS.length : 1);
  const ref = useRef<HTMLDivElement>(null);
  const rx = useSpring(0, { stiffness: 120, damping: 16 });
  const ry = useSpring(0, { stiffness: 120, damping: 16 });
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setStep((s) => (s >= CONSOLE_STEPS.length ? 1 : s + 1)), 1400);
    return () => clearInterval(id);
  }, [reduce]);
  const onMove = (e: React.MouseEvent) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 10);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 10);
  };
  return (
    <div style={{ perspective: 1200 }} onMouseMove={onMove} onMouseLeave={() => { rx.set(0); ry.set(0); }}>
      <motion.div ref={ref} style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
        className="border border-ink bg-ink text-paper shadow-[12px_12px_0_#ff6a13]">
        <div className="flex items-center justify-between border-b border-paper/15 px-5 py-3 font-kicker text-[11px] uppercase tracking-[0.16em] text-paper/60">
          <span>brijtech · agent console</span>
          <span className="flex items-center gap-2"><span className="h-2 w-2 animate-pulse rounded-full bg-signal" />live demo</span>
        </div>
        <div className="min-h-[248px] px-5 py-5 font-kicker text-[13px] leading-relaxed md:text-sm">
          {CONSOLE_STEPS.slice(0, step).map(([kind, text], i) => (
            <motion.p key={text} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35, ease: EASE }} className="mb-3 flex gap-3">
              <span className={kind === 'done' ? 'text-signal' : 'text-paper/60'}>{kind === 'done' ? '✓' : `0${i + 1}`}</span>
              <span><span className="mr-2 uppercase text-signal">{kind}</span>{text}</span>
            </motion.p>
          ))}
          <p className="text-paper/65">$ agent run --workflow lead-followup<span className="ml-1 inline-block h-4 w-2 animate-blink bg-signal align-middle" /></p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-1 border-t border-paper/15 px-5 py-3 font-kicker text-[11px] uppercase tracking-[0.14em] text-paper/65">
          <span>Human approval built in</span><span>Your CRM, your data</span><span className="text-signal">Ships in weeks</span>
        </div>
      </motion.div>
    </div>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  const idle = useIdleMount();
  const reduce = useReducedMotion();
  const [word, setWord] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90]);
  const opacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.25]);
  const headScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 0.94]);
  const headSpacing = useTransform(scrollYProgress, [0, 1], ['-0.04em', reduce ? '-0.04em' : '-0.01em']);
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setWord((w) => (w + 1) % ROTATE.length), 2200);
    return () => clearInterval(id);
  }, [reduce]);
  return (
    <section ref={ref} className="grain relative overflow-hidden bg-paper">
      {idle && (
        <Suspense fallback={null}>
          <HeroCanvas className="pointer-events-none absolute inset-0 h-full w-full opacity-80" />
        </Suspense>
      )}
      <motion.div style={{ y, opacity }} className="relative z-10 mx-auto max-w-[1440px] px-5 pb-14 pt-10 md:px-10 md:pb-20 md:pt-16">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 pb-5">
          <Kicker n="●">AI first development studio, working worldwide</Kicker>
          <p className="hidden font-kicker text-[11px] uppercase tracking-[0.18em] text-ink/55 md:block">Clients across time zones · USD</p>
        </div>
        <motion.h1 style={{ scale: headScale, letterSpacing: headSpacing, transformOrigin: 'left top' }}
          className="mt-10 font-display text-[clamp(3rem,9.5vw,8.75rem)] font-extrabold uppercase leading-[0.92]">
          <span className="sr-only">We build AI agents, automations, products and systems that do the work.</span>
          <span aria-hidden>
            {'We build'.split('').map((ch, i) => (
              <motion.span key={i} className="inline-block"
                initial={reduce ? false : { y: '0.55em', opacity: 0, rotate: 3 }}
                animate={{ y: 0, opacity: 1, rotate: 0 }}
                transition={{ duration: 0.65, delay: 0.05 + i * 0.045, ease: EASE }}>
                {ch === ' ' ? '\u00A0' : ch}
              </motion.span>
            ))}
          </span><br />
          <span className="relative block h-[0.98em] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.span key={ROTATE[word]} initial={reduce ? false : { y: '55%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={reduce ? undefined : { y: '-55%', opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE }} className="block font-serif font-normal normal-case italic tracking-normal text-signal">
                {ROTATE[word]}
              </motion.span>
            </AnimatePresence>
          </span>
          <motion.span aria-hidden className="inline-block"
            initial={reduce ? false : { y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.45, ease: EASE }}>
            that do the work.
          </motion.span>
        </motion.h1>
        <div className="mt-10 grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="max-w-md text-lg leading-relaxed text-ink/75">
              BrijTech is a remote first, AI first studio helping companies worldwide automate the busywork, 
              lead follow up, support, documents, operations, and ship the custom software around it.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <MagneticButton to="/contact" className="btn-shine group inline-flex items-center gap-2 bg-signal px-7 py-4 font-kicker text-[13px] font-medium uppercase tracking-[0.12em] text-ink">
                Book a free call <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>
              <Link to="/services" className="inline-flex items-center gap-2 border border-ink px-7 py-4 font-kicker text-[13px] uppercase tracking-[0.12em] transition-colors hover:bg-ink hover:text-paper">
                See services <ArrowDown className="h-4 w-4" />
              </Link>
            </div>
            <p className="mt-5 font-kicker text-[11px] uppercase tracking-[0.16em] text-ink/55">Quoted after a free audit</p>
          </div>
          <div className="lg:col-span-7"><AgentConsole /></div>
        </div>
      </motion.div>
      <div className="relative z-10 border-y border-ink bg-ink py-3.5 text-paper" aria-hidden>
        <VelocityMarquee items={MARQUEE} />
      </div>
    </section>
  );
}

/* ---------- Sticky services ---------- */
const SERVICES = [
  { slug: 'ai-agents', n: '01', title: 'AI Agents', serif: 'that act', dark: true, body: 'Agents that qualify leads, answer support, chase invoices and update your CRM, with human approval where it matters, audit logs everywhere.', items: ['Lead follow up agent', 'Support copilot', 'Internal ops agents'], price: 'Quoted after a free audit' },
  { slug: 'automation', n: '02', title: 'Automation', serif: 'end to end', dark: false, body: 'WhatsApp, email, CRM, sheets, billing and internal tools wired into one workflow. We map the process first, then automate the parts that repeat.', items: ['WhatsApp + CRM workflows', 'Document processing', 'Reporting pipelines'], price: 'Pilot workflow scoped in week one' },
  { slug: 'custom-software', n: '03', title: 'Custom Software', serif: 'built to last', dark: false, body: 'Platforms, portals and internal systems in React, Node and Python, microservices where they earn their keep, boring reliability everywhere else.', items: ['SaaS platforms', 'API integrations', 'Legacy modernisation'], price: 'Quoted after scoping · 8 to 16 weeks' },
  { slug: 'web-mobile-apps', n: '04', title: 'Web & Mobile', serif: 'people keep', dark: true, body: 'Next.js web apps and React Native / Flutter mobile apps, designed and shipped by one team, including app store publishing.', items: ['Web applications', 'Cross platform apps', 'PWA development'], price: 'Quoted after scoping · 6 to 12 weeks' },
  { slug: 'cloud-devops', n: '05', title: 'Cloud & DevOps', serif: 'without drama', dark: false, body: 'AWS, Azure and GCP with Kubernetes, CI/CD and infrastructure as code. Deploys you can repeat, bills you can read.', items: ['Cloud migration', 'CI/CD pipelines', 'Cost & reliability reviews'], price: 'Quoted after scoping · 4 to 8 weeks' },
  { slug: 'ui-ux-data', n: '06', title: 'UI/UX & Data', serif: 'that converts', dark: false, body: 'Product strategy, design systems and analytics dashboards that turn raw data into decisions your team actually makes.', items: ['UX research & design systems', 'BI dashboards', 'Real time analytics'], price: 'Quoted after scoping · 4 to 8 weeks' },
];

function ServiceCard({ s, i, total, progress }: { s: typeof SERVICES[number]; i: number; total: number; progress: MotionValue<number> }) {
  const reduce = useReducedMotion();
  const scale = useTransform(progress, [i / total, 1], [1, reduce ? 1 : 1 - (total - i) * 0.035]);
  return (
    <div className="sticky" style={{ top: `${88 + i * 14}px` }}>
      <motion.article style={{ scale }} className={`grain ${s.dark ? 'grain-dark bg-ink text-paper' : 'bg-paper text-ink'} relative overflow-hidden border border-ink px-6 py-10 md:px-12 md:py-14`}>
        <div className="relative z-10 grid gap-8 md:grid-cols-12">
          <p className="font-kicker text-sm text-signal md:col-span-2">/{s.n}</p>
          <div className="md:col-span-6">
            <h3 className="font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-6xl">
              {s.title} <span className="font-serif font-normal normal-case italic tracking-normal text-signal">{s.serif}</span>
            </h3>
            <p className={`mt-5 max-w-xl text-base leading-relaxed md:text-lg ${s.dark ? 'text-paper/75' : 'text-ink/75'}`}>{s.body}</p>
            <Link to={`/services/${s.slug}`} className="group mt-7 inline-flex items-center gap-2 font-kicker text-[12px] uppercase tracking-[0.14em] text-signal">
              Explore this service <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="md:col-span-4">
            <ul className={`divide-y ${s.dark ? 'divide-paper/15 border-paper/15' : 'divide-ink/12 border-ink/15'} border-y`}>
              {s.items.map((it) => (
                <li key={it} className="flex items-center gap-3 py-3.5 font-medium"><Check className="h-4 w-4 shrink-0 text-signal" />{it}</li>
              ))}
            </ul>
            <p className={`mt-4 font-kicker text-[11px] uppercase tracking-[0.16em] ${s.dark ? 'text-paper/55' : 'text-ink/55'}`}>{s.price}</p>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  return (
    <section className="bg-paper px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Kicker n="01">What we build</Kicker>
            <h2 className="mt-4 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-7xl">
              Everything,<br /><span className="font-serif font-normal normal-case italic tracking-normal text-signal">AI first.</span>
            </h2>
          </div>
          <p className="max-w-sm text-ink/70">Six practices, one team. Scroll, each card stacks. Start with one workflow or one product; expand when it pays for itself.</p>
        </div>
        <div ref={ref} className="space-y-6">
          {SERVICES.map((s, i) => <ServiceCard key={s.n} s={s} i={i} total={SERVICES.length} progress={scrollYProgress} />)}
        </div>
      </div>
    </section>
  );
}

/* ---------- Manifesto ---------- */
function Manifesto() {
  return (
    <section className="bg-paper px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1440px]">
        <Kicker n="●">The short version</Kicker>
        <ScrollTextReveal
          text="Your team should not spend its days *copy pasting* between tools, chasing replies and re-typing invoices. That is *agent* work now, supervised by humans, logged to the last step."
          className="mt-8 max-w-5xl font-display text-[clamp(2rem,5.2vw,4.4rem)] font-extrabold uppercase leading-[1.04] tracking-[-0.03em]"
        />
      </div>
    </section>
  );
}

/* ---------- The agent layer (Three.js) ---------- */
function AgentLayer() {
  const { ref, near } = useNearViewport<HTMLElement>();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const copyY = useTransform(scrollYProgress, [0, 1], [50, -50]);
  return (
    <section ref={ref} className="grain grain-dark relative overflow-hidden bg-ink text-paper">
      <div className="pointer-events-none absolute inset-y-0 right-0 w-full opacity-45 md:w-[62%] md:opacity-100" aria-hidden>
        {near && (
          <Suspense fallback={null}>
            <AgentSphere progress={scrollYProgress} className="h-full w-full" />
          </Suspense>
        )}
      </div>
      <div className="relative z-10 mx-auto flex min-h-[92vh] max-w-[1440px] flex-col justify-center px-5 py-24 md:px-10">
        <motion.div style={{ y: copyY }} className="max-w-xl">
          <Kicker n="02" dark>The agent layer</Kicker>
          <h2 className="mt-5 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-7xl">
            One agent,<br />
            <span className="font-serif font-normal normal-case italic tracking-normal text-signal">every tool</span><br />
            you already use.
          </h2>
          <p className="mt-7 max-w-md text-lg leading-relaxed text-paper/75">
            The sphere is the point: your CRM, inbox, calendar, billing and chat are already
            connected by hand, by your team, all day. We put an agent on those wires, with a
            human approving anything that leaves the building.
          </p>
          <ul className="mt-10 max-w-md divide-y divide-paper/15 border-y border-paper/15 font-kicker text-[12px] uppercase tracking-[0.14em]">
            {[
              ['Nodes', 'Your existing tools'],
              ['Wires', 'APIs + automations we build'],
              ['Orange node', 'The agent, on the bridge'],
            ].map(([k, v]) => (
              <li key={k} className="flex items-baseline justify-between gap-6 py-3.5">
                <span className="text-signal">{k}</span><span className="text-right text-paper/70">{v}</span>
              </li>
            ))}
          </ul>
          <MagneticButton to="/contact" className="group mt-10 inline-flex items-center gap-2 bg-signal px-7 py-4 font-kicker text-[13px] font-medium uppercase tracking-[0.12em] text-ink">
            Map my workflow <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </MagneticButton>
        </motion.div>
      </div>
      <p className="relative z-10 border-t border-paper/15 px-5 py-4 font-kicker text-[11px] uppercase tracking-[0.16em] text-paper/65 md:px-10">
        Scroll to rotate the network · Move your cursor, it leans in
      </p>
    </section>
  );
}

/* ---------- Orchestration orbit + workbench ---------- */
function OrbitSection() {
  return (
    <section className="bg-paper px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Kicker n="03">Orchestration</Kicker>
            <h2 className="mt-4 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-7xl">
              Everything<br />
              <span className="font-serif font-normal normal-case italic tracking-normal text-signal">in orbit.</span>
            </h2>
          </div>
          <p className="max-w-sm text-ink/70">Models think, tools act, workflows ship, one agent core coordinating all three rings. Click around.</p>
        </div>
        <OrchestrationOrbit />
      </div>
    </section>
  );
}

function WorkbenchSection() {
  return (
    <section className="border-y border-ink/15 bg-paper px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Kicker n="●">The workbench</Kicker>
            <h2 className="mt-4 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-7xl">
              Pick a project.<br />
              <span className="font-serif font-normal normal-case italic tracking-normal text-signal">We pack the kit.</span>
            </h2>
          </div>
          <p className="max-w-sm text-ink/70">Your existing tools, lifted off the bench and wired together. Nothing rip and replace.</p>
        </div>
        <ProjectWorkbench />
      </div>
    </section>
  );
}

/* ---------- Use-case tabs ---------- */
function UseCases() {
  const reduce = useReducedMotion();
  return (
    <section className="bg-paper px-5 py-20 md:px-10 md:py-28">
      <motion.div className="mx-auto max-w-[1440px]"
        initial={reduce ? false : { clipPath: 'inset(0 0 12% 0)' }}
        whileInView={{ clipPath: 'inset(0 0 0% 0)' }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.9, ease: EASE }}>
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Kicker n="●">Pick a workflow</Kicker>
            <h2 className="mt-4 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-7xl">
              See it <span className="font-serif font-normal normal-case italic tracking-normal text-signal">run.</span>
            </h2>
          </div>
          <p className="max-w-sm text-ink/70">Four starting points, one pattern: trigger, tools, human approval, audit log. Switch tabs, the transcript is the product.</p>
        </div>
        <UseCaseTabs />
        <div className="mx-auto mt-14 max-w-3xl"><VoiceDemo /></div>
      </motion.div>
    </section>
  );
}

/* ---------- Exploded stack + path steps ---------- */
function StackSection() {
  return (
    <section className="border-y border-ink/15 bg-paper px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Kicker n="06">Inside an agent</Kicker>
            <h2 className="mt-4 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-7xl">
              The stack,<br />
              <span className="font-serif font-normal normal-case italic tracking-normal text-signal">exploded.</span>
            </h2>
          </div>
          <p className="max-w-sm text-ink/70">Six layers between your team and the busywork. Scroll to pull them apart; turn the autonomy dial.</p>
        </div>
        <ExplodedStack />
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section className="bg-paper px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Kicker n="●">How it ships</Kicker>
            <h2 className="mt-4 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-7xl">
              Map. Build. Approve.<br />
              <span className="font-serif font-normal normal-case italic tracking-normal text-signal">Launch.</span>
            </h2>
          </div>
          <p className="max-w-sm text-ink/70">Follow the orange node, that is your agent, taxiing from first workshop to go live.</p>
        </div>
        <PathSteps />
      </div>
    </section>
  );
}

/* ---------- Portfolio rows ---------- */
const WORK = [
  ['FinTech AI Dashboard', 'Financial technology', 'Real time market data, ML pipelines and dashboards a trading team can read at a glance.', 'React · Python · TensorFlow · AWS'],
  ['Healthcare IoT Platform', 'Healthcare', 'Medical devices streaming into cloud analytics for patient monitoring and faster response.', 'Node.js · MongoDB · AWS IoT · React'],
  ['Ecommerce Mobile App', 'Retail', 'Cross platform shopping with AR product preview and secure payments.', 'React Native · ARKit/ARCore · Stripe'],
  ['AI Content Generator', 'Marketing', 'On brand content generation with custom tuned models and approval workflows.', 'Python · OpenAI · React · PostgreSQL'],
  ['Logistics Management', 'Logistics', 'Route optimisation, live tracking and automated scheduling for delivery fleets.', 'Angular · Spring Boot · Maps API'],
];
function Work() {
  return (
    <section className="bg-paper px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Kicker n="05">Selected work</Kicker>
            <h2 className="mt-4 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-7xl">The kind of<br /><span className="font-serif font-normal normal-case italic tracking-normal text-signal">things we ship.</span></h2>
          </div>
          <p className="max-w-sm text-ink/70">Illustrative examples of our delivery range. Ask on a call and we'll walk you through verifiable work relevant to your industry.</p>
        </div>
        <TracingBeam>
        <div className="border-t border-ink">
          {WORK.map(([title, sector, body, stack], i) => (
            <Link key={title} to="/work" className="group grid gap-2 border-b border-ink/20 py-6 transition-colors hover:bg-ink hover:text-paper md:grid-cols-12 md:items-baseline md:px-4">
              <span className="font-kicker text-sm text-signal md:col-span-1">0{i + 1}</span>
              <span className="font-display text-3xl font-bold tracking-tight md:col-span-5 md:text-4xl">{title}</span>
              <span className="font-kicker text-[11px] uppercase tracking-[0.16em] opacity-60 md:col-span-2">{sector}</span>
              <span className="max-w-md text-[15px] leading-relaxed opacity-75 md:col-span-3">{body}<span className="mt-1 block font-kicker text-[11px] uppercase tracking-[0.12em] opacity-60">{stack}</span></span>
              <ArrowUpRight className="hidden h-6 w-6 justify-self-end text-signal transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 md:col-span-1 md:block" />
            </Link>
          ))}
        </div>
        </TracingBeam>
      </div>
    </section>
  );
}

/* ---------- Pricing + FAQ ---------- */
function Pricing() {
  return (
    <section className="bg-paper px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1440px]">
        <Kicker n="07">Pricing</Kicker>
        <h2 className="mt-4 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-7xl">
          Fixed scope.<br /><span className="font-serif font-normal normal-case italic tracking-normal text-signal">Known price.</span>
        </h2>
        <div className="mt-14 grid border border-ink md:grid-cols-3">
          {[
            ['Automation pilot', 'Quoted after free audit', 'One workflow, live in weeks. Fixed scope, fixed price, human approval built in.'],
            ['Product build', 'Quoted after scoping', 'MVP to platform: design, engineering, cloud and launch by one senior team.'],
            ['Ongoing team', 'Monthly retainer', 'Agents, features and support on a retainer, priced before we start, not after.'],
          ].map(([title, quote, body], i) => (
            <SpotlightCard key={title as string} dark={i === 1} delay={i * 0.1}
              className={`px-7 py-9 ${i === 1 ? 'bg-ink text-paper' : 'bg-paper'} ${i > 0 ? 'border-t border-ink md:border-l md:border-t-0' : ''}`}>
              <p className="font-kicker text-[11px] uppercase tracking-[0.18em] text-signal">{title}</p>
              <p className="mt-4 font-display text-4xl font-extrabold tracking-tight">
                {quote}
              </p>
              <p className={`mt-3 leading-relaxed ${i === 1 ? 'text-paper/70' : 'text-ink/70'}`}>{body}</p>
              <Link to="/contact" className="mt-6 inline-flex items-center gap-2 font-kicker text-[12px] uppercase tracking-[0.14em] text-signal">Discuss <ArrowRight className="h-4 w-4" /></Link>
            </SpotlightCard>
          ))}
        </div>
        <p className="mt-8 font-kicker text-[12px] uppercase tracking-[0.14em] text-ink/60">
          Full tiers, comparison and ROI calculator on the{' '}
          <Link to="/pricing" className="text-signal underline underline-offset-4">pricing page</Link>
        </p>
      </div>
    </section>
  );
}

const FAQS = [
  ['How do you work across time zones?', 'We are a remote first studio working with clients across time zones worldwide. We keep daily overlap with your working day, and price in USD.'],
  ['What does an AI agent project actually include?', 'Process mapping, agent and workflow build, integration with your CRM/tools, human approval steps, testing, documentation and handover. You own the code and your data stays in your systems.'],
  ['How much does it cost to start?', 'Every project is quoted after a free audit, based on scope. Most clients begin with a fixed scope pilot, one workflow or an MVP, so value is proven before a larger commitment.'],
  ['Can you build the product around the automation too?', 'Yes. Custom software, web and mobile apps, cloud/DevOps, UI/UX and data are in house, so the agent and the product it lives in ship from one team.'],
];
function Faq() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(0);
  return (
    <section className="bg-paper px-5 py-20 md:px-10">
      <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Kicker n="08">Questions</Kicker>
          <h2 className="mt-4 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight">Before<br /><span className="font-serif font-normal normal-case italic tracking-normal text-signal">you ask.</span></h2>
          <p className="mt-6 max-w-xs text-ink/70">
            Straight answers, no pitch.
          </p>
        </div>
        <div className="lg:col-span-8">
          <TracingBeam>
            {FAQS.map(([q, a], i) => {
              const isOpen = open === i;
              return (
                <div key={q} className="border-b border-ink/20 first:border-t">
                  <button type="button" onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen} aria-controls={`faq-${i}`}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left">
                    <span className="flex items-baseline gap-4">
                      <span className="font-kicker text-sm text-signal">0{i + 1}</span>
                      <span className="font-display text-xl font-bold tracking-tight md:text-2xl">{q}</span>
                    </span>
                    <motion.span animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: reduce ? 0 : 0.3, ease: EASE }}>
                      <Plus className="h-6 w-6 shrink-0 text-signal" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div id={`faq-${i}`}
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reduce ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.38, ease: EASE }}
                        className="overflow-hidden">
                        <p className="max-w-2xl pb-6 pl-9 leading-relaxed text-ink/70">{a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </TracingBeam>
        </div>
      </div>
    </section>
  );
}


/* ---------- Comparison + integrations + builder + ROI (iteration 5) ---------- */
function CompareSection() {
  return (
    <section id="compare" className="scroll-mt-16 bg-paper px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Kicker n="●">The difference</Kicker>
            <h2 className="mt-4 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-7xl">
              By hand, or<br /><span className="font-serif font-normal normal-case italic tracking-normal text-signal">by agent?</span>
            </h2>
          </div>
          <p className="max-w-sm text-ink/70">Same workflow, two very different Tuesdays. Flip the toggle.</p>
        </div>
        <ComparisonToggle />
      </div>
    </section>
  );
}

function IntegrationsSection() {
  return (
    <section id="integrations" className="scroll-mt-16 border-y border-ink/15 bg-paper px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Kicker n="●">Integrations</Kicker>
            <h2 className="mt-4 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-7xl">
              Works with<br /><span className="font-serif font-normal normal-case italic tracking-normal text-signal">your stack.</span>
            </h2>
          </div>
          <p className="max-w-sm text-ink/70">No rip and replace. The agent plugs into the tools your team already opens every morning.</p>
        </div>
        <IntegrationsWall />
      </div>
    </section>
  );
}

function BuilderSection() {
  return (
    <section id="builder" className="scroll-mt-16 bg-paper px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Kicker n="●">Agent builder</Kicker>
            <h2 className="mt-4 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-7xl">
              Build yours<br /><span className="font-serif font-normal normal-case italic tracking-normal text-signal">in 30 seconds.</span>
            </h2>
          </div>
          <p className="max-w-sm text-ink/70">Pick a workflow, connect your tools, set autonomy. We scope the pilot from exactly this.</p>
        </div>
        <AgentBuilder />
      </div>
    </section>
  );
}

function RoiSection() {
  return (
    <section id="roi" className="scroll-mt-16 border-y border-ink/15 bg-paper px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Kicker n="●">Run your numbers</Kicker>
            <h2 className="mt-4 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-7xl">
              What does manual<br /><span className="font-serif font-normal normal-case italic tracking-normal text-signal">really cost?</span>
            </h2>
          </div>
          <p className="max-w-sm text-ink/70">
            Your inputs, honest maths. Full tiers on the{' '}
            <Link to="/pricing" className="font-medium text-ink underline decoration-signal underline-offset-4 hover:text-signal">pricing page</Link>.
          </p>
        </div>
        <RoiCalculator compact />
      </div>
    </section>
  );
}

/* ---------- Agentic showcase (iteration 6) ---------- */
function PlaygroundSection() {
  return (
    <section id="playground" className="scroll-mt-16 border-y border-ink/15 bg-paper px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Kicker n="●">Live agent playground · Sample simulation</Kicker>
            <h2 className="mt-4 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-7xl">
              Press run.<br /><span className="font-serif font-normal normal-case italic tracking-normal text-signal">Watch it work.</span>
            </h2>
          </div>
          <p className="max-w-sm text-ink/70">
            A working sample of an agent on a real workflow. It plans, calls tools, then asks you before sending. Six more demos live on the{' '}
            <Link to="/showcase" className="font-medium text-ink underline decoration-signal underline-offset-4 hover:text-signal">showcase page</Link>.
          </p>
        </div>
        <AgentPlayground />
      </div>
    </section>
  );
}

function AgentOsSection() {
  return (
    <section id="agent-os" className="grain grain-dark scroll-mt-16 border-b border-paper/15 bg-ink px-5 py-20 text-paper md:px-10 md:py-28">
      <div className="relative z-10 mx-auto max-w-[1440px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Kicker n="●" dark>Agentic OS · Sample operations data</Kicker>
            <h2 className="mt-4 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-7xl">
              Mission control<br /><span className="font-serif font-normal normal-case italic tracking-normal text-signal">for agents.</span>
            </h2>
          </div>
          <p className="max-w-sm text-paper/70">
            Queues, approvals and live agent status in one panel. Explore the swarm, computer use and RAG demos on the{' '}
            <Link to="/showcase" className="font-medium text-paper underline decoration-signal underline-offset-4 hover:text-signal">showcase</Link>.
          </p>
        </div>
        <AgentOsPanel />
      </div>
    </section>
  );
}

function BigCta() {
  return (
    <section className="grain grain-dark relative overflow-hidden bg-ink px-5 py-24 text-paper md:px-10 md:py-36">
      <div className="relative z-10 mx-auto max-w-[1440px]">
        <Kicker n="09" dark>Next step, 30 minutes, no pitch deck</Kicker>
        <h2 className="mt-6 font-display text-[clamp(3rem,9vw,8rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.04em]">
          Automate<br />the <span className="font-serif font-normal normal-case italic tracking-normal text-signal">busywork.</span>
        </h2>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <MagneticButton to="/contact" className="group inline-flex items-center gap-2 bg-signal px-8 py-4 font-kicker text-[13px] font-medium uppercase tracking-[0.12em] text-ink">
            Book a free consultation <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </MagneticButton>
          <a href="mailto:support@brijtech.in" className="font-kicker text-[13px] uppercase tracking-[0.12em] text-paper/80 underline decoration-signal underline-offset-8 hover:text-signal">support@brijtech.in</a>
        </div>
        <p className="mt-6 font-kicker text-[11px] uppercase tracking-[0.16em] text-paper/65">Working worldwide · Clients across time zones</p>
      </div>
    </section>
  );
}

const Home: React.FC = () => (
  <>
    <Hero />
    <Manifesto />
    <OutlinedLetter />
    <Services />
    <GradientReveal />
    <AgentLayer />
    <OrbitSection />
    <WorkbenchSection />
    <UseCases />
    <PlaygroundSection />
    <CompareSection />
    <ScrollJourney />
    <NeonScriptPartners />
    <Work />
    <IntegrationsSection />
    <StackSection />
    <ProcessSection />
    <BuilderSection />
    <AgentOsSection />
    <PilotAudit />
    <CompanyProof />
    <RoiSection />
    <Pricing />
    <Faq />
    <BigCta />
    <Contact />
  </>
);
export default Home;

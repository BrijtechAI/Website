import React, { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Breadcrumb, CtaBand, Kicker, PageHero } from '../components/ui/page-hero';
import AgentPlayground from '../components/ui/agent-playground';
import ComputerUseDemo from '../components/ui/computer-use-demo';
import RagPipeline from '../components/ui/rag-pipeline';
import PromptToProduct from '../components/ui/prompt-to-product';
import MemoryGraph from '../components/ui/memory-graph';
import AgentOsPanel from '../components/ui/agent-os-panel';

const AgentSwarmThree = lazy(() => import('../components/ui/agent-swarm-three'));

function DemoSection({
  id, n, kicker, title, serif, body, dark = false, children,
}: {
  id: string; n: string; kicker: string; title: string; serif: string; body: string;
  dark?: boolean; children: React.ReactNode;
}) {
  return (
    <section id={id} className={`scroll-mt-20 border-b px-5 py-16 md:px-10 md:py-24 ${dark ? 'grain grain-dark border-paper/15 bg-ink text-paper' : 'border-ink/15 bg-paper'}`}>
      <div className="relative z-10 mx-auto max-w-[1440px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Kicker n={n} dark={dark}>{kicker}</Kicker>
            <h2 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-6xl">
              {title}<br />
              <span className="font-serif font-normal normal-case italic tracking-normal text-signal">{serif}</span>
            </h2>
          </div>
          <p className={`max-w-sm leading-relaxed ${dark ? 'text-paper/70' : 'text-ink/70'}`}>{body}</p>
        </div>
        {children}
      </div>
    </section>
  );
}

const INDEX: [string, string, string][] = [
  ['01', 'Agent playground', '#playground'],
  ['02', 'Multi agent swarm', '#swarm'],
  ['03', 'Computer use agent', '#computer-use'],
  ['04', 'RAG pipeline', '#rag'],
  ['05', 'Prompt to product', '#prompt-to-product'],
  ['06', 'Agent memory', '#memory'],
  ['07', 'Agentic OS', '#agent-os'],
];

const Showcase: React.FC = () => (
  <>
    <PageHero
      dark
      kicker="Agentic showcase · Sample simulations"
      title="Agents,"
      serif="live on stage."
      body="Seven interactive samples of the systems we build: agents that plan, call tools, ask for approval, remember, and ship. Everything here is a labelled simulation running in your browser. No real data is sent anywhere."
    >
      <div className="mt-10 flex flex-wrap gap-2">
        {INDEX.map(([n, label, href]) => (
          <a key={href} href={href}
            className="group inline-flex items-center gap-2 border border-paper/30 px-4 py-2.5 font-kicker text-[11px] uppercase tracking-[0.14em] text-paper/85 transition-colors hover:border-signal hover:bg-signal hover:text-ink">
            <span className="text-signal group-hover:text-ink">{n}</span>{label}
          </a>
        ))}
      </div>
      <p className="mt-8 font-kicker text-[11px] uppercase tracking-[0.16em] text-paper/65">
        Want one of these on your workflow?{' '}
        <Link to="/contact" className="text-signal underline underline-offset-4">Book a free consultation</Link>
      </p>
    </PageHero>

    <div className="bg-paper px-5 pt-8 md:px-10">
      <div className="mx-auto max-w-[1440px]">
        <Breadcrumb trail={[['Home', '/'], ['Showcase', '/showcase']]} />
      </div>
    </div>

    <DemoSection id="playground" n="01" kicker="Live agent playground · Sample simulation"
      title="Press run." serif="Watch it work."
      body="Pick a scenario and run the agent. It thinks, calls tools, then stops and asks you before anything leaves the building. Approve or reject and watch the outcome change.">
      <AgentPlayground />
    </DemoSection>

    <DemoSection id="swarm" n="02" kicker="Multi agent swarm · Three.js sample" dark
      title="Five agents." serif="One core."
      body="Planner, Researcher, Writer, Reviewer and Tools orbit a shared core, passing message packets along the wires. Select an agent to see its job in the swarm.">
      <Suspense fallback={<div className="grid min-h-[420px] place-items-center border border-paper/20 font-kicker text-[12px] uppercase tracking-[0.16em] text-paper/60">Loading swarm</div>}>
        <AgentSwarmThree />
      </Suspense>
    </DemoSection>

    <DemoSection id="computer-use" n="03" kicker="Computer use agent · Sample simulation"
      title="It uses the" serif="browser too."
      body="No API? No problem. The agent drives the interface like a person: opens pages, clicks, types, and lifts rows straight into your CRM panel.">
      <ComputerUseDemo />
    </DemoSection>

    <DemoSection id="rag" n="04" kicker="RAG pipeline · Sample simulation"
      title="Answers with" serif="receipts."
      body="Your documents are chunked and embedded. A question lands in vector space, the nearest chunks light up, and the answer streams back with its sources attached.">
      <RagPipeline />
    </DemoSection>

    <DemoSection id="prompt-to-product" n="05" kicker="Prompt to product · Sample simulation" dark
      title="One prompt." serif="A product skeleton."
      body="Describe the tool you need. The interface assembles itself block by block while the code streams beside it. This is how our pilots start.">
      <PromptToProduct />
    </DemoSection>

    <DemoSection id="memory" n="06" kicker="Agent memory graph · Sample simulation"
      title="Agents that" serif="remember."
      body="Preferences, policies and past tickets become a living memory graph. Hover a node, then add a memory and watch it join the web.">
      <MemoryGraph />
    </DemoSection>

    <DemoSection id="agent-os" n="07" kicker="Agentic OS · Sample operations data"
      title="Mission control" serif="for agents."
      body="Every agent, queue and approval in one panel. Statuses pulse, work flows, and humans only step in where judgement matters.">
      <AgentOsPanel />
      <div className="mt-10 flex flex-wrap items-center gap-4">
        <Link to="/services/ai-agents" className="group inline-flex items-center gap-2 bg-ink px-7 py-4 font-kicker text-[13px] font-medium uppercase tracking-[0.12em] text-paper transition-colors hover:bg-signal hover:text-ink">
          AI agents service <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
        <Link to="/pricing" className="font-kicker text-[13px] uppercase tracking-[0.12em] text-ink underline decoration-signal underline-offset-8 hover:text-signal">
          See pricing and ROI
        </Link>
      </div>
    </DemoSection>

    <CtaBand />
  </>
);
export default Showcase;

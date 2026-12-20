import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Brain,
  Calendar,
  Check,
  Gauge,
  Mail,
  MessageSquare,
  Play,
  Receipt,
  RotateCcw,
  Search,
  ShieldCheck,
  Timer,
  Wrench,
  X,
  type LucideIcon,
} from 'lucide-react';

/**
 * Live Agent Playground: a labelled sample simulation of an agent run.
 * Pick a scenario, stream the think and tool steps, then approve or
 * reject at the checkpoint to see the two different outcomes.
 * No real tools are called and no real data is used.
 */

type StepKind = 'think' | 'tool' | 'observe';
type Phase = 'idle' | 'running' | 'awaiting' | 'done';
type Decision = 'approve' | 'reject';

interface AgentStep {
  kind: StepKind;
  title: string;
  detail: string;
  payload?: string;
  tokens: number;
  durationMs: number;
}

interface Outcome {
  title: string;
  detail: string;
  metrics: Array<[string, string]>;
}

interface Scenario {
  id: string;
  label: string;
  icon: LucideIcon;
  trigger: string;
  goal: string;
  steps: AgentStep[];
  approval: { title: string; prompt: string; approveLabel: string; rejectLabel: string };
  approve: Outcome;
  reject: Outcome;
}

const SCENARIOS: Scenario[] = [
  {
    id: 'lead-follow-up',
    label: 'Lead follow up',
    icon: Mail,
    trigger: 'New sample lead: Maya R. requested a demo 2 hours ago.',
    goal: 'Qualify the lead, draft a reply, and propose call times.',
    steps: [
      {
        kind: 'think',
        title: 'Reading the enquiry',
        detail: 'Sample lead asked about automating invoice entry for a 12 person team. Intent looks like a buying enquiry, not support.',
        tokens: 412,
        durationMs: 1100,
      },
      {
        kind: 'tool',
        title: 'crm.lookup',
        detail: 'Checking whether this sample contact already exists before drafting anything.',
        payload: '{\n  "email": "maya@sample-co.example",\n  "match": "none",\n  "source": "website form"\n}',
        tokens: 286,
        durationMs: 1200,
      },
      {
        kind: 'think',
        title: 'Scoring fit',
        detail: 'Team size and use case match the sample ideal profile. Score 82 of 100, so this goes to the hot queue.',
        tokens: 358,
        durationMs: 1000,
      },
      {
        kind: 'tool',
        title: 'calendar.check',
        detail: 'Finding three open slots in the lead timezone over the next two days.',
        payload: '{\n  "timezone": "Europe/London",\n  "slots": ["Tue 10:30", "Tue 15:00", "Wed 09:15"]\n}',
        tokens: 244,
        durationMs: 1150,
      },
      {
        kind: 'tool',
        title: 'email.draft',
        detail: 'Drafting a short reply that answers the invoice question and offers the three slots.',
        payload: '{\n  "to": "maya@sample-co.example",\n  "subject": "Re: automating invoice entry",\n  "tone": "plain, specific"\n}',
        tokens: 521,
        durationMs: 1300,
      },
      {
        kind: 'observe',
        title: 'Ready for review',
        detail: 'Draft saved, CRM record staged. Nothing has been sent yet.',
        tokens: 132,
        durationMs: 900,
      },
    ],
    approval: {
      title: 'Approval checkpoint',
      prompt: 'Send the drafted reply to the sample lead and create the CRM record?',
      approveLabel: 'Approve and send',
      rejectLabel: 'Reject draft',
    },
    approve: {
      title: 'Reply sent in the simulation',
      detail: 'The sample email goes out with the three call slots, and the CRM record is created with the fit score and source attached.',
      metrics: [
        ['Time to first reply', 'Sample: 4 min'],
        ['Human effort', 'One approval click'],
        ['Next step', 'Wait for slot pick'],
      ],
    },
    reject: {
      title: 'Draft held back',
      detail: 'Nothing is sent. The draft and score stay in the review queue with your rejection noted, so a person can rewrite it.',
      metrics: [
        ['Sent', 'Nothing'],
        ['Queue', 'Human review'],
        ['Next step', 'Manual rewrite'],
      ],
    },
  },
  {
    id: 'support-ticket',
    label: 'Support ticket',
    icon: MessageSquare,
    trigger: 'Sample ticket: "Export button spins forever on large reports."',
    goal: 'Classify the ticket, find the likely cause, and draft a reply.',
    steps: [
      {
        kind: 'think',
        title: 'Classifying the ticket',
        detail: 'Sample ticket reads as a performance bug on exports, not a billing or access issue. Priority: normal.',
        tokens: 389,
        durationMs: 1050,
      },
      {
        kind: 'tool',
        title: 'tickets.search',
        detail: 'Looking for similar sample tickets and how they were resolved.',
        payload: '{\n  "query": "export large report timeout",\n  "matches": 3,\n  "resolved": 3\n}',
        tokens: 472,
        durationMs: 1200,
      },
      {
        kind: 'tool',
        title: 'account.lookup',
        detail: 'Checking the sample account plan and recent export sizes.',
        payload: '{\n  "plan": "sample growth",\n  "last_export_rows": 48210,\n  "limit_rows": 25000\n}',
        tokens: 301,
        durationMs: 1150,
      },
      {
        kind: 'tool',
        title: 'kb.search',
        detail: 'Pulling the help article on scheduled exports for large reports.',
        payload: '{\n  "article": "Scheduled exports",\n  "section": "Reports over 25k rows"\n}',
        tokens: 264,
        durationMs: 1100,
      },
      {
        kind: 'think',
        title: 'Drafting the reply',
        detail: 'Likely cause found: the sample export is over the row limit. Reply explains the limit and offers the scheduled export workaround.',
        tokens: 546,
        durationMs: 1300,
      },
      {
        kind: 'observe',
        title: 'Ready for review',
        detail: 'Reply drafted with the article linked. The ticket is still untouched.',
        tokens: 118,
        durationMs: 900,
      },
    ],
    approval: {
      title: 'Approval checkpoint',
      prompt: 'Post the drafted reply to the sample ticket and mark it pending?',
      approveLabel: 'Approve and post',
      rejectLabel: 'Reject reply',
    },
    approve: {
      title: 'Reply posted in the simulation',
      detail: 'The sample customer gets the explanation and the workaround link, and the ticket moves to pending with an internal note.',
      metrics: [
        ['First response', 'Sample: 3 min'],
        ['Human effort', 'One approval click'],
        ['Next step', 'Customer confirms'],
      ],
    },
    reject: {
      title: 'Reply held back',
      detail: 'The ticket stays open and unanswered in the simulation. The draft is saved for an agent to edit before anything is posted.',
      metrics: [
        ['Posted', 'Nothing'],
        ['Ticket state', 'Open'],
        ['Next step', 'Human edits draft'],
      ],
    },
  },
  {
    id: 'invoice-chase',
    label: 'Invoice chase',
    icon: Receipt,
    trigger: 'Sample invoice INV-1042 is 9 days past due.',
    goal: 'Verify the balance, check for payment, and draft a polite chase.',
    steps: [
      {
        kind: 'think',
        title: 'Reading the ageing report',
        detail: 'One sample invoice is 9 days overdue. This is a first chase, so the tone should stay friendly.',
        tokens: 344,
        durationMs: 1050,
      },
      {
        kind: 'tool',
        title: 'accounting.list',
        detail: 'Pulling open sample invoices for this customer.',
        payload: '{\n  "customer": "Sample Co",\n  "open": [{ "id": "INV-1042", "days_overdue": 9 }]\n}',
        tokens: 398,
        durationMs: 1200,
      },
      {
        kind: 'tool',
        title: 'payments.check',
        detail: 'Confirming no payment has landed since the invoice was issued.',
        payload: '{\n  "invoice": "INV-1042",\n  "payments_found": 0,\n  "balance": "sample amount due"\n}',
        tokens: 277,
        durationMs: 1150,
      },
      {
        kind: 'think',
        title: 'Choosing the tone',
        detail: 'Sample customer usually pays on time, so this is likely an oversight. Draft keeps it short and assumes good faith.',
        tokens: 366,
        durationMs: 1000,
      },
      {
        kind: 'tool',
        title: 'email.draft',
        detail: 'Drafting the chase with the invoice attached and a payment link included.',
        payload: '{\n  "to": "accounts@sample-co.example",\n  "attach": "INV-1042.pdf",\n  "tone": "friendly first chase"\n}',
        tokens: 503,
        durationMs: 1300,
      },
      {
        kind: 'observe',
        title: 'Ready for review',
        detail: 'Draft staged. No reminder has been sent and no late fee applied.',
        tokens: 121,
        durationMs: 900,
      },
    ],
    approval: {
      title: 'Approval checkpoint',
      prompt: 'Send the friendly chase for sample invoice INV-1042?',
      approveLabel: 'Approve and send',
      rejectLabel: 'Reject chase',
    },
    approve: {
      title: 'Chase sent in the simulation',
      detail: 'The sample reminder goes out with the invoice and payment link, and a follow up check is scheduled in 5 days.',
      metrics: [
        ['Chase sent', 'Sample: day 9'],
        ['Human effort', 'One approval click'],
        ['Next step', 'Recheck in 5 days'],
      ],
    },
    reject: {
      title: 'Chase held back',
      detail: 'No email is sent. The invoice stays on the ageing list and the draft waits for a person to decide on timing.',
      metrics: [
        ['Sent', 'Nothing'],
        ['Invoice state', 'Still overdue'],
        ['Next step', 'Manual decision'],
      ],
    },
  },
  {
    id: 'meeting-prep',
    label: 'Meeting prep',
    icon: Calendar,
    trigger: 'Sample discovery call starts in 45 minutes.',
    goal: 'Build a one page brief from the calendar, CRM, and docs.',
    steps: [
      {
        kind: 'think',
        title: 'Reading the invite',
        detail: 'Sample call with two attendees from a logistics company. Agenda: warehouse reporting.',
        tokens: 298,
        durationMs: 1000,
      },
      {
        kind: 'tool',
        title: 'calendar.read',
        detail: 'Pulling attendees, agenda notes, and the previous meeting link.',
        payload: '{\n  "attendees": ["ops lead", "finance lead"],\n  "starts_in": "45 min",\n  "agenda": "warehouse reporting"\n}',
        tokens: 331,
        durationMs: 1150,
      },
      {
        kind: 'tool',
        title: 'crm.lookup',
        detail: 'Fetching sample account history and open questions from last time.',
        payload: '{\n  "account": "Sample Logistics",\n  "open_questions": 2,\n  "last_call": "sample date"\n}',
        tokens: 415,
        durationMs: 1200,
      },
      {
        kind: 'tool',
        title: 'docs.search',
        detail: 'Finding the sample proposal and the reporting one pager.',
        payload: '{\n  "found": ["proposal v2", "reporting one pager"],\n  "shared": false\n}',
        tokens: 289,
        durationMs: 1100,
      },
      {
        kind: 'think',
        title: 'Writing the brief',
        detail: 'Brief covers who is coming, what they asked last time, and three questions worth asking about reporting.',
        tokens: 612,
        durationMs: 1350,
      },
      {
        kind: 'observe',
        title: 'Ready for review',
        detail: 'Brief staged in the meeting notes. Nothing has been shared with attendees.',
        tokens: 126,
        durationMs: 900,
      },
    ],
    approval: {
      title: 'Approval checkpoint',
      prompt: 'Attach the brief to the sample meeting notes for the team?',
      approveLabel: 'Approve and attach',
      rejectLabel: 'Reject brief',
    },
    approve: {
      title: 'Brief attached in the simulation',
      detail: 'The one page brief lands in the meeting notes, so everyone joining the sample call sees the same context.',
      metrics: [
        ['Prep time', 'Sample: 2 min'],
        ['Human effort', 'One approval click'],
        ['Next step', 'Join the call'],
      ],
    },
    reject: {
      title: 'Brief held back',
      detail: 'The meeting notes stay as they were. The brief is saved privately so a person can trim it before sharing.',
      metrics: [
        ['Shared', 'Nothing'],
        ['Notes state', 'Unchanged'],
        ['Next step', 'Manual trim'],
      ],
    },
  },
];

const STEP_ICON: Record<StepKind, LucideIcon> = {
  think: Brain,
  tool: Wrench,
  observe: Search,
};

const STEP_LABEL: Record<StepKind, string> = {
  think: 'Think',
  tool: 'Tool call',
  observe: 'Observe',
};

export interface AgentPlaygroundProps {
  className?: string;
  defaultScenarioId?: string;
}

export default function AgentPlayground({ className = '', defaultScenarioId }: AgentPlaygroundProps) {
  const reduce = useReducedMotion();
  const initial = SCENARIOS.find((s) => s.id === defaultScenarioId) ?? SCENARIOS[0];
  const [scenarioId, setScenarioId] = useState(initial.id);
  const [phase, setPhase] = useState<Phase>('idle');
  const [visible, setVisible] = useState(0);
  const [decision, setDecision] = useState<Decision | null>(null);
  const [speed, setSpeed] = useState<1 | 2>(1);
  const [tokens, setTokens] = useState(0);
  const [elapsedMs, setElapsedMs] = useState(0);
  const runId = useRef(0);

  const scenario = useMemo(
    () => SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0],
    [scenarioId],
  );
  const totalTokens = useMemo(
    () => scenario.steps.reduce((sum, step) => sum + step.tokens, 0),
    [scenario],
  );
  const outcome = decision === 'approve' ? scenario.approve : decision === 'reject' ? scenario.reject : null;

  const reset = () => {
    runId.current += 1;
    setPhase('idle');
    setVisible(0);
    setDecision(null);
    setTokens(0);
    setElapsedMs(0);
  };

  const selectScenario = (id: string) => {
    setScenarioId(id);
    runId.current += 1;
    setPhase('idle');
    setVisible(0);
    setDecision(null);
    setTokens(0);
    setElapsedMs(0);
  };

  const run = () => {
    runId.current += 1;
    setDecision(null);
    if (reduce) {
      setVisible(scenario.steps.length);
      setTokens(totalTokens);
      setElapsedMs(scenario.steps.reduce((sum, step) => sum + step.durationMs, 0));
      setPhase('awaiting');
      return;
    }
    setVisible(0);
    setTokens(0);
    setElapsedMs(0);
    setPhase('running');
  };

  /* Advance one step at a time. Changing speed reschedules the current
     step only, which keeps the state machine simple and leak free. */
  useEffect(() => {
    if (phase !== 'running') return;
    if (visible >= scenario.steps.length) {
      setPhase('awaiting');
      return;
    }
    const step = scenario.steps[visible];
    const cumulative = scenario.steps
      .slice(0, visible + 1)
      .reduce((sum, item) => sum + item.tokens, 0);
    const timer = window.setTimeout(() => {
      setVisible((v) => v + 1);
      setTokens(cumulative);
    }, step.durationMs / speed);
    return () => window.clearTimeout(timer);
  }, [phase, visible, scenario, speed, totalTokens]);

  /* Sample counters tick while the agent is working. */
  useEffect(() => {
    if (phase !== 'running' || reduce) return;
    /* Tokens tick up toward the current step total, never past it. */
    const cap = scenario.steps
      .slice(0, Math.min(visible + 1, scenario.steps.length))
      .reduce((sum, item) => sum + item.tokens, 0);
    const interval = window.setInterval(() => {
      setElapsedMs((ms) => ms + 100 * speed);
      setTokens((t) => Math.min(cap, t + 11 * speed));
    }, 100);
    return () => window.clearInterval(interval);
  }, [phase, speed, scenario, visible, reduce]);

  const decide = (choice: Decision) => {
    setDecision(choice);
    setPhase('done');
    setTokens(totalTokens);
  };

  const statusText =
    phase === 'idle'
      ? 'Ready. Press Run agent to start the sample run.'
      : phase === 'running'
        ? `Agent working, step ${Math.min(visible + 1, scenario.steps.length)} of ${scenario.steps.length}.`
        : phase === 'awaiting'
          ? 'Agent paused at the approval checkpoint.'
          : decision === 'approve'
            ? 'Approved. Sample outcome shown.'
            : 'Rejected. Sample outcome shown.';

  return (
    <section
      className={`w-full max-w-full overflow-hidden border border-ink bg-paper text-ink ${className}`}
      aria-label="Live agent playground, sample simulation"
    >
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/15 px-5 py-5 md:px-8 md:py-6">
        <div className="min-w-0">
          <p className="font-kicker text-[11px] uppercase tracking-[0.18em] text-signal">
            Live agent playground
          </p>
          <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight md:text-3xl">
            Watch an agent work,{' '}
            <span className="font-serif font-normal italic tracking-normal">then you decide.</span>
          </h3>
        </div>
        <span className="border border-signal px-2.5 py-1 font-kicker text-[10px] uppercase tracking-[0.16em] text-signal">
          Sample simulation
        </span>
      </div>

      {/* Scenario tabs */}
      <div className="grid grid-cols-2 border-b border-ink/15 lg:grid-cols-4" role="tablist" aria-label="Scenarios">
        {SCENARIOS.map((item) => {
          const Icon = item.icon;
          const active = item.id === scenarioId;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => selectScenario(item.id)}
              className={`flex min-w-0 items-center gap-2 border-ink/15 px-4 py-3.5 text-left font-kicker text-[11px] uppercase tracking-[0.12em] transition-colors odd:border-r lg:border-r lg:last:border-r-0 ${
                active ? 'bg-ink text-paper' : 'bg-paper text-ink/70 hover:bg-ink/5 hover:text-ink'
              }`}
            >
              <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-signal' : ''}`} aria-hidden />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_320px]">
        {/* Timeline */}
        <div className="min-w-0 px-5 py-6 md:px-8">
          <p className="sr-only" aria-live="polite">
            {statusText}
          </p>

          {phase === 'idle' && (
            <div className="border border-dashed border-ink/30 px-5 py-8 text-center">
              <p className="font-display text-lg font-bold tracking-tight">{scenario.trigger}</p>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink/60">
                Goal: {scenario.goal} Press Run agent and the sample steps stream in here.
              </p>
              <button
                type="button"
                onClick={run}
                className="mt-5 inline-flex items-center gap-2 bg-signal px-6 py-3 font-kicker text-[12px] font-medium uppercase tracking-[0.12em] text-ink transition-opacity hover:opacity-90"
              >
                <Play className="h-4 w-4" aria-hidden /> Run agent
              </button>
            </div>
          )}

          {phase !== 'idle' && (
            <ol className="relative space-y-0">
              <span aria-hidden className="absolute bottom-3 left-[15px] top-3 w-px bg-ink/15" />
              <AnimatePresence initial={false}>
                {scenario.steps.slice(0, visible).map((step, index) => {
                  const Icon = STEP_ICON[step.kind];
                  const isLatest = index === visible - 1 && phase === 'running';
                  return (
                    <motion.li
                      key={`${scenario.id}-${index}`}
                      layout={!reduce}
                      initial={reduce ? false : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? undefined : { opacity: 0 }}
                      transition={{ duration: reduce ? 0 : 0.35, ease: 'easeOut' }}
                      className="relative flex gap-4 pb-5 last:pb-1"
                    >
                      <span
                        className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center border ${
                          step.kind === 'tool'
                            ? 'border-ink bg-ink text-paper'
                            : 'border-ink/25 bg-paper text-ink'
                        } ${isLatest ? 'outline outline-2 outline-offset-2 outline-signal' : ''}`}
                      >
                        <Icon className="h-4 w-4" aria-hidden />
                      </span>
                      <div className="min-w-0 flex-1 pt-0.5">
                        <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <span className="font-kicker text-[10px] uppercase tracking-[0.16em] text-signal">
                            {String(index + 1).padStart(2, '0')} · {STEP_LABEL[step.kind]}
                          </span>
                          <span className="font-display text-base font-bold tracking-tight">{step.title}</span>
                          <span className="font-kicker text-[10px] uppercase tracking-[0.12em] text-ink/45">
                            {step.tokens} sample tokens
                          </span>
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-ink/65">{step.detail}</p>
                        {step.payload && (
                          <pre className="mt-2.5 max-w-full overflow-x-auto whitespace-pre-wrap break-words bg-ink px-3.5 py-3 font-mono text-[11px] leading-relaxed text-paper">
                            {step.payload}
                          </pre>
                        )}
                      </div>
                    </motion.li>
                  );
                })}
              </AnimatePresence>

              {phase === 'running' && visible < scenario.steps.length && (
                <li className="relative flex items-center gap-4 pb-1" aria-hidden>
                  <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center border border-dashed border-ink/30 bg-paper">
                    <span className="h-2 w-2 animate-pulse bg-signal" />
                  </span>
                  <span className="font-kicker text-[11px] uppercase tracking-[0.14em] text-ink/50">
                    Working on the next step
                  </span>
                </li>
              )}
            </ol>
          )}

          {/* Approval checkpoint */}
          <AnimatePresence mode="wait">
            {phase === 'awaiting' && (
              <motion.div
                key="approval"
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: reduce ? 0 : 0.35, ease: 'easeOut' }}
                className="mt-6 border border-signal bg-paper px-5 py-5"
              >
                <p className="flex items-center gap-2 font-kicker text-[11px] uppercase tracking-[0.16em] text-signal">
                  <ShieldCheck className="h-4 w-4" aria-hidden /> {scenario.approval.title}
                </p>
                <p className="mt-2 font-display text-lg font-bold tracking-tight">{scenario.approval.prompt}</p>
                <p className="mt-1 text-sm text-ink/60">
                  The agent stops here. In a real deployment, nothing leaves the building without this click.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => decide('approve')}
                    className="inline-flex items-center gap-2 bg-signal px-5 py-3 font-kicker text-[12px] font-medium uppercase tracking-[0.12em] text-ink transition-opacity hover:opacity-90"
                  >
                    <Check className="h-4 w-4" aria-hidden /> {scenario.approval.approveLabel}
                  </button>
                  <button
                    type="button"
                    onClick={() => decide('reject')}
                    className="inline-flex items-center gap-2 border border-ink px-5 py-3 font-kicker text-[12px] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:bg-ink hover:text-paper"
                  >
                    <X className="h-4 w-4" aria-hidden /> {scenario.approval.rejectLabel}
                  </button>
                </div>
              </motion.div>
            )}

            {phase === 'done' && outcome && (
              <motion.div
                key={`outcome-${decision}`}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={{ duration: reduce ? 0 : 0.35, ease: 'easeOut' }}
                className={`mt-6 px-5 py-5 ${
                  decision === 'approve' ? 'grain grain-dark relative bg-ink text-paper' : 'border border-ink/30 bg-paper'
                }`}
              >
                <div className="relative z-10">
                  <p
                    className={`flex items-center gap-2 font-kicker text-[11px] uppercase tracking-[0.16em] ${
                      decision === 'approve' ? 'text-signal' : 'text-ink/55'
                    }`}
                  >
                    {decision === 'approve' ? (
                      <Check className="h-4 w-4" aria-hidden />
                    ) : (
                      <ShieldCheck className="h-4 w-4" aria-hidden />
                    )}
                    {decision === 'approve' ? 'Approved outcome' : 'Rejected outcome'} · Sample
                  </p>
                  <p className="mt-2 font-display text-xl font-extrabold tracking-tight">{outcome.title}</p>
                  <p className={`mt-1.5 text-sm leading-relaxed ${decision === 'approve' ? 'text-paper/70' : 'text-ink/65'}`}>
                    {outcome.detail}
                  </p>
                  <dl
                    className={`mt-5 grid grid-cols-1 gap-4 border-t pt-4 sm:grid-cols-3 ${
                      decision === 'approve' ? 'border-paper/15' : 'border-ink/15'
                    }`}
                  >
                    {outcome.metrics.map(([label, value]) => (
                      <div key={label} className="min-w-0">
                        <dt
                          className={`font-kicker text-[10px] uppercase tracking-[0.14em] ${
                            decision === 'approve' ? 'text-paper/50' : 'text-ink/50'
                          }`}
                        >
                          {label}
                        </dt>
                        <dd className="mt-1 font-display text-base font-bold tracking-tight">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Control rail */}
        <aside className="grain grain-dark relative border-t border-ink/15 bg-ink px-5 py-6 text-paper lg:border-l lg:border-t-0 md:px-6">
          <div className="relative z-10">
            <p className="font-kicker text-[10px] uppercase tracking-[0.16em] text-paper/50">Trigger</p>
            <p className="mt-1.5 text-sm leading-relaxed text-paper/85">{scenario.trigger}</p>
            <p className="mt-4 font-kicker text-[10px] uppercase tracking-[0.16em] text-paper/50">Goal</p>
            <p className="mt-1.5 text-sm leading-relaxed text-paper/85">{scenario.goal}</p>

            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-paper/15 pt-5">
              <div>
                <p className="flex items-center gap-1.5 font-kicker text-[10px] uppercase tracking-[0.14em] text-paper/50">
                  <Gauge className="h-3.5 w-3.5" aria-hidden /> Sample tokens
                </p>
                <p className="mt-1 font-display text-2xl font-extrabold tabular-nums tracking-tight">
                  {tokens.toLocaleString('en-US')}
                </p>
              </div>
              <div>
                <p className="flex items-center gap-1.5 font-kicker text-[10px] uppercase tracking-[0.14em] text-paper/50">
                  <Timer className="h-3.5 w-3.5" aria-hidden /> Sample time
                </p>
                <p className="mt-1 font-display text-2xl font-extrabold tabular-nums tracking-tight">
                  {(elapsedMs / 1000).toFixed(1)}s
                </p>
              </div>
            </div>

            <div className="mt-5" aria-hidden>
              <div className="h-1 w-full bg-paper/15">
                <div
                  className="h-full bg-signal transition-[width] duration-300"
                  style={{ width: `${(visible / scenario.steps.length) * 100}%` }}
                />
              </div>
              <p className="mt-2 font-kicker text-[10px] uppercase tracking-[0.14em] text-paper/50">
                Step {visible} of {scenario.steps.length} · {statusText.split('.')[0]}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={run}
                className="inline-flex items-center gap-2 bg-signal px-5 py-3 font-kicker text-[12px] font-medium uppercase tracking-[0.12em] text-ink transition-opacity hover:opacity-90"
              >
                {phase === 'idle' ? (
                  <>
                    <Play className="h-4 w-4" aria-hidden /> Run agent
                  </>
                ) : (
                  <>
                    <RotateCcw className="h-4 w-4" aria-hidden /> Replay
                  </>
                )}
              </button>
              <div className="flex border border-paper/30" role="group" aria-label="Playback speed">
                {([1, 2] as const).map((value) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={speed === value}
                    onClick={() => setSpeed(value)}
                    className={`px-3.5 py-3 font-kicker text-[12px] uppercase tracking-[0.1em] transition-colors ${
                      speed === value ? 'bg-paper text-ink' : 'text-paper/70 hover:text-paper'
                    }`}
                  >
                    {value}x
                  </button>
                ))}
              </div>
              {phase !== 'idle' && (
                <button
                  type="button"
                  onClick={reset}
                  className="font-kicker text-[11px] uppercase tracking-[0.12em] text-paper/60 underline-offset-4 hover:text-paper hover:underline"
                >
                  Reset
                </button>
              )}
            </div>

            <p className="mt-6 border-t border-paper/15 pt-4 text-xs leading-relaxed text-paper/50">
              Sample simulation with invented data. Counters are illustrative, and no real tools, inboxes, or
              records are touched.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}

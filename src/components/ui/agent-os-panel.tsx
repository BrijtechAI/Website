import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Activity, Bell, Check, Clock, Layers } from 'lucide-react';

/*
 * AgentOsPanel
 * A sample operations strip for an agentic OS: agent status cards,
 * a queue, approvals waiting on a human, a small chart and a live
 * looking activity feed. All figures and events are sample data.
 * The feed pauses off screen and under reduced motion.
 */

type AgentStatus = 'Running' | 'Waiting approval' | 'Idle';

type AgentCard = {
  id: string;
  name: string;
  task: string;
  status: AgentStatus;
  progress: number | null;
};

const AGENT_CARDS: AgentCard[] = [
  {
    id: 'leads',
    name: 'Lead follow up',
    task: 'Replying to new enquiries',
    status: 'Running',
    progress: 68,
  },
  {
    id: 'support',
    name: 'Support copilot',
    task: 'Draft ready for a refund reply',
    status: 'Waiting approval',
    progress: null,
  },
  {
    id: 'docs',
    name: 'Document ops',
    task: 'Reading invoices into billing',
    status: 'Running',
    progress: 34,
  },
  {
    id: 'reports',
    name: 'Weekly reports',
    task: 'Next run on Monday morning',
    status: 'Idle',
    progress: null,
  },
];

const QUEUE = [
  { id: 'q1', label: 'Qualify 3 new enquiries', priority: 'High' },
  { id: 'q2', label: 'Draft replies to open tickets', priority: 'Normal' },
  { id: 'q3', label: 'File signed agreement', priority: 'Normal' },
  { id: 'q4', label: 'Update CRM from call notes', priority: 'Low' },
] as const;

/** Sample tasks completed per hour, for the chart only. */
const HOURLY = [4, 7, 6, 11, 9, 14, 12, 16, 13, 18, 15, 12];

type FeedEvent = { id: number; time: string; text: string; kind: 'done' | 'approval' | 'note' };

const INITIAL_FEED: FeedEvent[] = [
  { id: 4, time: '10:42', text: 'Support copilot drafted a reply and asked for approval', kind: 'approval' },
  { id: 3, time: '10:38', text: 'Lead follow up booked a sample discovery call', kind: 'done' },
  { id: 2, time: '10:31', text: 'Document ops filed 5 sample invoices', kind: 'done' },
  { id: 1, time: '10:24', text: 'Planner split a new goal into 6 steps', kind: 'note' },
];

const FEED_POOL: Array<Omit<FeedEvent, 'id'>> = [
  { time: '10:47', text: 'Researcher attached sources to a sample brief', kind: 'note' },
  { time: '10:52', text: 'Lead follow up sent a sample reminder', kind: 'done' },
  { time: '10:58', text: 'Reviewer flagged a claim for a human check', kind: 'approval' },
  { time: '11:03', text: 'Document ops matched a sample payment', kind: 'done' },
  { time: '11:09', text: 'Support copilot resolved a sample ticket', kind: 'done' },
  { time: '11:15', text: 'Planner queued the weekly report run', kind: 'note' },
];

function StatusDot({ status, reduce }: { status: AgentStatus; reduce: boolean }) {
  const colour =
    status === 'Running' ? 'bg-signal' : status === 'Waiting approval' ? 'bg-ink' : 'bg-ink/30';
  return (
    <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden>
      {status === 'Running' && !reduce && (
        <span className="absolute inline-flex h-full w-full animate-ping bg-signal opacity-60" />
      )}
      <span className={`relative inline-flex h-2.5 w-2.5 ${colour}`} />
    </span>
  );
}

export default function AgentOsPanel({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();
  const [feed, setFeed] = useState<FeedEvent[]>(INITIAL_FEED);
  const [approvals, setApprovals] = useState(3);
  const [visible, setVisible] = useState(true);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const nextIdRef = useRef(100);
  const poolIndexRef = useRef(0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      (entries) => setVisible(entries[0]?.isIntersecting ?? true),
      { threshold: 0.05 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  // Tick a new sample event into the feed every few seconds.
  useEffect(() => {
    if (reduce || !visible) return;
    const timer = window.setInterval(() => {
      const next = FEED_POOL[poolIndexRef.current % FEED_POOL.length];
      poolIndexRef.current += 1;
      nextIdRef.current += 1;
      const event: FeedEvent = { ...next, id: nextIdRef.current };
      setFeed((current) => [event, ...current].slice(0, 6));
    }, 3600);
    return () => window.clearInterval(timer);
  }, [reduce, visible]);

  const approveOne = () => {
    if (approvals === 0) return;
    setApprovals((count) => Math.max(count - 1, 0));
    nextIdRef.current += 1;
    setFeed((current) =>
      [
        {
          id: nextIdRef.current,
          time: 'Now',
          text: 'You approved a sample item, the agent carried on',
          kind: 'done' as const,
        },
        ...current,
      ].slice(0, 6),
    );
  };

  const maxHourly = Math.max(...HOURLY);
  const chartWidth = 320;
  const chartHeight = 120;
  const barGap = 6;
  const barWidth = (chartWidth - barGap * (HOURLY.length - 1)) / HOURLY.length;
  const linePoints = HOURLY.map((value, i) => {
    const x = i * (barWidth + barGap) + barWidth / 2;
    const y = chartHeight - (value / maxHourly) * (chartHeight - 14) - 4;
    return `${x},${y}`;
  }).join(' ');

  return (
    <div ref={rootRef} className={`min-w-0 border border-ink bg-paper text-ink ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-3 bg-ink px-5 py-3.5 text-paper md:px-7">
        <p className="flex items-center gap-2.5 font-kicker text-[11px] uppercase tracking-[0.18em]">
          <Activity className="h-4 w-4 text-signal" aria-hidden />
          Agentic OS
          <span className="text-paper/40">/</span>
          <span className="text-paper/70">Operations</span>
        </p>
        <p className="border border-signal px-2.5 py-1 font-kicker text-[10px] uppercase tracking-[0.16em] text-signal">
          Sample operations data
        </p>
      </div>

      {/* Agent status cards */}
      <div className="grid gap-px border-b border-ink bg-ink sm:grid-cols-2 xl:grid-cols-4">
        {AGENT_CARDS.map((agent) => (
          <article key={agent.id} className="min-w-0 bg-paper px-5 py-4">
            <div className="flex items-center justify-between gap-3">
              <h4 className="truncate font-display text-base font-bold tracking-tight">
                {agent.name}
              </h4>
              <StatusDot status={agent.status} reduce={Boolean(reduce)} />
            </div>
            <p className="mt-1 min-h-[36px] text-[13px] leading-snug text-ink/60">{agent.task}</p>
            <p
              className={`mt-2 font-kicker text-[10px] uppercase tracking-[0.16em] ${
                agent.status === 'Running'
                  ? 'text-signal'
                  : agent.status === 'Waiting approval'
                    ? 'text-ink'
                    : 'text-ink/45'
              }`}
            >
              {agent.status}
            </p>
            {agent.progress !== null ? (
              <div
                className="mt-2 h-[5px] w-full border border-ink/25"
                role="progressbar"
                aria-valuenow={agent.progress}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${agent.name} sample progress`}
              >
                <motion.div
                  initial={reduce ? false : { width: 0 }}
                  whileInView={{ width: `${agent.progress}%` }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.9, ease: 'easeOut' }}
                  className="h-full bg-signal"
                  style={reduce ? { width: `${agent.progress}%` } : undefined}
                />
              </div>
            ) : (
              <div className="mt-2 h-[5px] w-full border border-dashed border-ink/20" aria-hidden />
            )}
          </article>
        ))}
      </div>

      <div className="grid min-w-0 lg:grid-cols-12">
        {/* Chart */}
        <section className="min-w-0 px-5 py-5 md:px-7 lg:col-span-5" aria-label="Sample activity chart">
          <div className="flex items-baseline justify-between gap-4">
            <h4 className="font-kicker text-[11px] uppercase tracking-[0.18em] text-ink/60">
              <span className="text-signal">01</span>&nbsp;&nbsp;Tasks per hour
            </h4>
            <span className="font-kicker text-[10px] uppercase tracking-[0.14em] text-ink/40">
              Sample day
            </span>
          </div>
          <svg
            viewBox={`0 0 ${chartWidth} ${chartHeight + 18}`}
            className="mt-4 block h-auto w-full"
            role="img"
            aria-label="Sample bar and line chart of tasks completed per hour"
          >
            {HOURLY.map((value, i) => {
              const height = (value / maxHourly) * (chartHeight - 14);
              const x = i * (barWidth + barGap);
              const y = chartHeight - height;
              return (
                <motion.rect
                  key={i}
                  x={x}
                  width={barWidth}
                  initial={reduce ? false : { height: 0, y: chartHeight }}
                  whileInView={{ height, y }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.55, delay: reduce ? 0 : i * 0.045 }}
                  fill={i === HOURLY.length - 2 ? '#ff6a13' : 'rgba(17,17,17,0.82)'}
                  {...(reduce ? { height, y } : {})}
                />
              );
            })}
            <motion.polyline
              points={linePoints}
              fill="none"
              stroke="#ff6a13"
              strokeWidth={2}
              initial={reduce ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.1, ease: 'easeOut' }}
            />
            <line
              x1={0}
              y1={chartHeight}
              x2={chartWidth}
              y2={chartHeight}
              stroke="rgba(17,17,17,0.35)"
              strokeWidth={1}
            />
            <text x={0} y={chartHeight + 14} fontSize="9" fill="rgba(17,17,17,0.5)" fontFamily="'IBM Plex Mono', monospace">
              08:00
            </text>
            <text
              x={chartWidth}
              y={chartHeight + 14}
              textAnchor="end"
              fontSize="9"
              fill="rgba(17,17,17,0.5)"
              fontFamily="'IBM Plex Mono', monospace"
            >
              19:00
            </text>
          </svg>
          <p className="mt-2 text-[12px] leading-relaxed text-ink/55">
            One place to see what every agent did, what is queued and what needs you. Figures here
            are sample only.
          </p>
        </section>

        {/* Queue and approvals */}
        <section
          className="min-w-0 border-t border-ink/15 px-5 py-5 md:px-7 lg:col-span-3 lg:border-l lg:border-t-0"
          aria-label="Sample queue and approvals"
        >
          <h4 className="flex items-center gap-2 font-kicker text-[11px] uppercase tracking-[0.18em] text-ink/60">
            <Layers className="h-3.5 w-3.5 text-signal" aria-hidden />
            Queue
          </h4>
          <ul className="mt-3 divide-y divide-ink/10">
            {QUEUE.map((item) => (
              <li key={item.id} className="flex items-baseline justify-between gap-3 py-2.5">
                <span className="min-w-0 text-[13px] leading-snug text-ink/80">{item.label}</span>
                <span
                  className={`shrink-0 font-kicker text-[9px] uppercase tracking-[0.14em] ${
                    item.priority === 'High' ? 'text-signal' : 'text-ink/45'
                  }`}
                >
                  {item.priority}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-4 border border-ink px-4 py-4">
            <p className="flex items-center gap-2 font-kicker text-[10px] uppercase tracking-[0.16em] text-ink/55">
              <Bell className="h-3.5 w-3.5 text-signal" aria-hidden />
              Waiting on you
            </p>
            <p className="mt-1.5 font-display text-3xl font-bold leading-none tracking-tight">
              {approvals}
              <span className="ml-2 align-middle font-kicker text-[10px] font-normal uppercase tracking-[0.14em] text-ink/45">
                sample approvals
              </span>
            </p>
            <button
              type="button"
              onClick={approveOne}
              disabled={approvals === 0}
              className="mt-3 inline-flex items-center gap-2 border border-signal bg-signal px-4 py-2.5 font-kicker text-[11px] font-medium uppercase tracking-[0.12em] text-ink transition-opacity disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Check className="h-4 w-4" aria-hidden />
              {approvals === 0 ? 'All clear (sample)' : 'Approve next'}
            </button>
          </div>
        </section>

        {/* Activity feed */}
        <section
          className="min-w-0 border-t border-ink/15 px-5 py-5 md:px-7 lg:col-span-4 lg:border-l lg:border-t-0"
          aria-label="Sample activity feed"
        >
          <div className="flex items-baseline justify-between gap-4">
            <h4 className="flex items-center gap-2 font-kicker text-[11px] uppercase tracking-[0.18em] text-ink/60">
              <Clock className="h-3.5 w-3.5 text-signal" aria-hidden />
              Activity
            </h4>
            <span className="font-kicker text-[10px] uppercase tracking-[0.14em] text-ink/40">
              Sample feed
            </span>
          </div>
          <ul className="mt-3" aria-live="polite">
            <AnimatePresence initial={false}>
              {feed.map((event) => (
                <motion.li
                  key={event.id}
                  layout={!reduce}
                  initial={reduce ? false : { opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex gap-3 border-b border-ink/10 py-2.5 last:border-b-0"
                >
                  <span
                    className={`mt-1.5 h-2 w-2 shrink-0 ${
                      event.kind === 'approval'
                        ? 'bg-ink'
                        : event.kind === 'done'
                          ? 'bg-signal'
                          : 'border border-ink/50'
                    }`}
                    aria-hidden
                  />
                  <span className="min-w-0">
                    <span className="block text-[13px] leading-snug text-ink/80">{event.text}</span>
                    <span className="mt-0.5 block font-mono text-[10px] text-ink/45">
                      {event.time} sample
                    </span>
                  </span>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          <p className="mt-3 font-serif text-[15px] italic leading-snug text-ink/60">
            Humans approve the moments that matter. Agents handle the rest, in the open.
          </p>
        </section>
      </div>
    </div>
  );
}

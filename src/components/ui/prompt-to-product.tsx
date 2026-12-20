import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, Hammer, RotateCcw, Sparkles } from 'lucide-react';

/*
 * PromptToProduct
 * Pick a sample prompt, watch it type out, press Build and a small
 * product UI assembles block by block while sample code streams in
 * beside it. Everything on screen is sample demo content.
 */

type Sample = {
  id: string;
  label: string;
  prompt: string;
  product: string;
  nav: string[];
  stats: Array<{ label: string; value: string }>;
  chartLabel: string;
  bars: number[];
  columns: [string, string, string];
  rows: Array<[string, string, string]>;
  primaryAction: string;
  code: string[];
};

const SAMPLES: Sample[] = [
  {
    id: 'clinic',
    label: 'Clinic bookings',
    prompt:
      'Build a booking dashboard for my clinic with today\u2019s appointments, doctor availability and a waitlist I can approve from my phone.',
    product: 'Clinic desk',
    nav: ['Today', 'Doctors', 'Waitlist', 'Billing'],
    stats: [
      { label: 'Appointments today', value: '24' },
      { label: 'On waitlist', value: '6' },
      { label: 'Rooms free', value: '3' },
    ],
    chartLabel: 'Bookings by hour (sample)',
    bars: [35, 55, 80, 65, 90, 70, 45, 60],
    columns: ['Patient', 'Doctor', 'Status'],
    rows: [
      ['Sample patient A', 'Dr. Rao', 'Confirmed'],
      ['Sample patient B', 'Dr. Lee', 'Waiting'],
      ['Sample patient C', 'Dr. Rao', 'Checked in'],
    ],
    primaryAction: 'Approve waitlist',
    code: [
      '// sample code, generated for this demo',
      "import { useState } from 'react';",
      '',
      'export function ClinicDesk() {',
      '  const [waitlist, setWaitlist] = useState([]);',
      '  return (',
      '    <Shell nav={["Today", "Doctors"]}>',
      '      <Header title="Clinic desk" />',
      '      <StatRow stats={todayStats} />',
      '      <BookingsChart byHour={bookings} />',
      '      <AppointmentTable rows={rows} />',
      '      <Button onClick={approveWaitlist}>',
      '        Approve waitlist',
      '      </Button>',
      '    </Shell>',
      '  );',
      '}',
    ],
  },
  {
    id: 'sales',
    label: 'Sales pipeline',
    prompt:
      'Make me a simple sales pipeline board that shows new leads, follow ups due today and which deals need my attention first.',
    product: 'Pipeline board',
    nav: ['Leads', 'Follow ups', 'Deals', 'Reports'],
    stats: [
      { label: 'New leads', value: '18' },
      { label: 'Due today', value: '7' },
      { label: 'Needs attention', value: '4' },
    ],
    chartLabel: 'Leads this week (sample)',
    bars: [45, 60, 40, 75, 85, 55, 70, 95],
    columns: ['Lead', 'Owner', 'Stage'],
    rows: [
      ['Sample company A', 'Priya', 'Qualified'],
      ['Sample company B', 'Sam', 'Proposal'],
      ['Sample company C', 'Priya', 'Follow up'],
    ],
    primaryAction: 'Send follow ups',
    code: [
      '// sample code, generated for this demo',
      "import { useMemo } from 'react';",
      '',
      'export function PipelineBoard() {',
      '  const due = useMemo(() => dueToday(leads), []);',
      '  return (',
      '    <Shell nav={["Leads", "Deals"]}>',
      '      <Header title="Pipeline board" />',
      '      <StatRow stats={pipelineStats} />',
      '      <LeadsChart byDay={weeklyLeads} />',
      '      <LeadTable rows={priorityLeads} />',
      '      <Button onClick={sendFollowUps}>',
      '        Send follow ups',
      '      </Button>',
      '    </Shell>',
      '  );',
      '}',
    ],
  },
  {
    id: 'inventory',
    label: 'Stock tracker',
    prompt:
      'Create a stock tracker for my store that flags low items, shows what sold this week and drafts a reorder list for me.',
    product: 'Stock tracker',
    nav: ['Stock', 'Low items', 'Sales', 'Reorder'],
    stats: [
      { label: 'Items tracked', value: '312' },
      { label: 'Low stock', value: '9' },
      { label: 'Sold this week', value: '148' },
    ],
    chartLabel: 'Sales by day (sample)',
    bars: [60, 45, 70, 50, 85, 100, 75, 65],
    columns: ['Item', 'In stock', 'Action'],
    rows: [
      ['Sample item A', '4 left', 'Reorder'],
      ['Sample item B', '12 left', 'Watch'],
      ['Sample item C', '2 left', 'Reorder'],
    ],
    primaryAction: 'Draft reorder list',
    code: [
      '// sample code, generated for this demo',
      "import { useState } from 'react';",
      '',
      'export function StockTracker() {',
      '  const [draft, setDraft] = useState(null);',
      '  return (',
      '    <Shell nav={["Stock", "Reorder"]}>',
      '      <Header title="Stock tracker" />',
      '      <StatRow stats={stockStats} />',
      '      <SalesChart byDay={weeklySales} />',
      '      <StockTable rows={lowItems} />',
      '      <Button onClick={draftReorder}>',
      '        Draft reorder list',
      '      </Button>',
      '    </Shell>',
      '  );',
      '}',
    ],
  },
];

/** Build stages, in the order the blocks appear. Threshold is progress %. */
const STAGES = [
  { id: 'sidebar', label: 'Laying out navigation', at: 4 },
  { id: 'header', label: 'Adding the header', at: 18 },
  { id: 'stats', label: 'Placing stat cards', at: 34 },
  { id: 'chart', label: 'Drawing the chart', at: 52 },
  { id: 'table', label: 'Filling the table', at: 70 },
  { id: 'actions', label: 'Wiring up actions', at: 88 },
] as const;

type Phase = 'typing' | 'ready' | 'building' | 'done';

export default function PromptToProduct({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();
  const [sampleId, setSampleId] = useState<string>(SAMPLES[0].id);
  const [phase, setPhase] = useState<Phase>('typing');
  const [typed, setTyped] = useState(0);
  const [progress, setProgress] = useState(0);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const visibleRef = useRef(true);

  const sample = SAMPLES.find((s) => s.id === sampleId) ?? SAMPLES[0];
  const stageIndex = STAGES.reduce(
    (acc, stage, i) => (progress >= stage.at ? i : acc),
    -1,
  );
  const linesShown =
    phase === 'done'
      ? sample.code.length
      : Math.floor((progress / 100) * sample.code.length);

  // Pause timers while the panel is off screen.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      (entries) => {
        visibleRef.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  // Typewriter for the chosen prompt.
  useEffect(() => {
    if (phase !== 'typing') return;
    if (reduce) {
      setTyped(sample.prompt.length);
      setPhase('ready');
      return;
    }
    const timer = window.setInterval(() => {
      if (!visibleRef.current) return;
      setTyped((current) => {
        const next = Math.min(current + 2, sample.prompt.length);
        if (next >= sample.prompt.length) {
          window.clearInterval(timer);
          setPhase('ready');
        }
        return next;
      });
    }, 24);
    return () => window.clearInterval(timer);
  }, [phase, sample, reduce]);

  // Build progress ticker.
  useEffect(() => {
    if (phase !== 'building') return;
    if (reduce) {
      setProgress(100);
      setPhase('done');
      return;
    }
    const timer = window.setInterval(() => {
      if (!visibleRef.current) return;
      setProgress((current) => {
        const next = Math.min(current + 2, 100);
        if (next >= 100) {
          window.clearInterval(timer);
          setPhase('done');
        }
        return next;
      });
    }, 70);
    return () => window.clearInterval(timer);
  }, [phase, reduce]);

  const chooseSample = (id: string) => {
    setSampleId(id);
    setTyped(0);
    setProgress(0);
    setPhase('typing');
  };

  const build = () => {
    setTyped(sample.prompt.length);
    setProgress(0);
    setPhase('building');
  };

  const replay = () => {
    setTyped(0);
    setProgress(0);
    setPhase('typing');
  };

  const statusText =
    phase === 'typing'
      ? 'Writing the prompt'
      : phase === 'ready'
        ? 'Ready when you are'
        : phase === 'building'
          ? (STAGES[Math.min(stageIndex + 1, STAGES.length - 1)]?.label ?? 'Building')
          : 'Sample build complete';

  const blockClass = (id: (typeof STAGES)[number]['id']) => {
    const stage = STAGES.find((s) => s.id === id);
    const shown = stage ? progress >= stage.at : false;
    return shown;
  };

  const fade = {
    initial: reduce ? false : { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.35 },
  } as const;

  return (
    <div ref={rootRef} className={`min-w-0 border border-ink bg-paper text-ink ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink px-5 py-3 md:px-7">
        <p className="font-kicker text-[11px] uppercase tracking-[0.18em] text-ink/60">
          <span className="text-signal">Sample demo</span>
          <span className="mx-2 text-ink/30">/</span>
          Prompt to product
        </p>
        <p className="font-kicker text-[11px] uppercase tracking-[0.14em] text-ink/45">
          All data shown is sample data
        </p>
      </div>

      <div className="grid min-w-0 lg:grid-cols-12">
        <div className="min-w-0 px-5 py-6 md:px-7 md:py-7 lg:col-span-5 lg:border-r lg:border-ink/15">
          <h3 className="font-display text-2xl font-bold leading-tight tracking-tight md:text-3xl">
            Describe it. Watch a first version{' '}
            <span className="font-serif font-normal italic text-signal">take shape.</span>
          </h3>

          <p className="mt-6 font-kicker text-[11px] uppercase tracking-[0.18em] text-ink/55">
            <span className="text-signal">01</span>&nbsp;&nbsp;Pick a sample prompt
          </p>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Sample prompts">
            {SAMPLES.map((s) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={sampleId === s.id}
                onClick={() => chooseSample(s.id)}
                className={`border px-3.5 py-2 font-kicker text-[12px] uppercase tracking-[0.1em] transition-colors ${
                  sampleId === s.id
                    ? 'border-ink bg-ink text-paper'
                    : 'border-ink/30 text-ink/70 hover:border-signal hover:text-signal'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          <div className="mt-5 border border-ink/25 bg-ink/[0.03] px-4 py-4">
            <p className="flex items-center gap-2 font-kicker text-[10px] uppercase tracking-[0.18em] text-ink/50">
              <Sparkles className="h-3.5 w-3.5 text-signal" aria-hidden />
              Your prompt
            </p>
            <p className="mt-2 min-h-[72px] font-serif text-lg italic leading-snug text-ink/90">
              {sample.prompt.slice(0, typed)}
              {phase === 'typing' && !reduce && (
                <span className="ml-0.5 inline-block h-4 w-[7px] animate-pulse bg-signal align-[-2px]" aria-hidden />
              )}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={build}
              disabled={phase === 'building'}
              className="inline-flex items-center gap-2 border border-signal bg-signal px-5 py-3 font-kicker text-[12px] font-medium uppercase tracking-[0.12em] text-ink transition-opacity disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Hammer className="h-4 w-4" aria-hidden />
              {phase === 'building' ? 'Building' : 'Build it'}
            </button>
            <button
              type="button"
              onClick={replay}
              className="inline-flex items-center gap-2 border border-ink/30 px-4 py-3 font-kicker text-[12px] uppercase tracking-[0.12em] text-ink/75 transition-colors hover:border-signal hover:text-signal"
            >
              <RotateCcw className="h-4 w-4" aria-hidden />
              Replay
            </button>
          </div>

          <div className="mt-6" aria-live="polite">
            <div className="flex items-baseline justify-between gap-4">
              <p className="font-kicker text-[11px] uppercase tracking-[0.16em] text-ink/60">
                {statusText}
              </p>
              <p className="font-kicker text-[11px] uppercase tracking-[0.16em] text-ink/45">
                {progress}%
              </p>
            </div>
            <div
              className="mt-2 h-[5px] w-full border border-ink/25"
              role="progressbar"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Sample build progress"
            >
              <div
                className="h-full bg-signal transition-[width] duration-100 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>
            <ol className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1.5">
              {STAGES.map((stage, i) => (
                <li
                  key={stage.id}
                  className={`flex items-center gap-2 text-[12px] ${
                    i <= stageIndex ? 'text-ink' : 'text-ink/40'
                  }`}
                >
                  {i <= stageIndex ? (
                    <Check className="h-3.5 w-3.5 shrink-0 text-signal" aria-hidden />
                  ) : (
                    <span className="h-3.5 w-3.5 shrink-0 border border-ink/25" aria-hidden />
                  )}
                  {stage.label}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="grid min-w-0 border-t border-ink/15 lg:col-span-7 lg:border-t-0 xl:grid-cols-2">
          {/* Product preview */}
          <div className="min-w-0 px-5 py-6 md:px-6">
            <p className="font-kicker text-[11px] uppercase tracking-[0.18em] text-ink/55">
              <span className="text-signal">02</span>&nbsp;&nbsp;Sample preview
            </p>
            <div className="mt-3 border border-ink">
              <div className="flex items-center gap-2 border-b border-ink/20 px-3 py-2">
                <span className="h-2 w-2 border border-ink/50" aria-hidden />
                <span className="h-2 w-2 border border-ink/50" aria-hidden />
                <span className="h-2 w-2 bg-signal" aria-hidden />
                <span className="ml-2 truncate font-kicker text-[10px] uppercase tracking-[0.14em] text-ink/50">
                  {sample.product} / sample
                </span>
              </div>
              <div className="flex min-h-[330px]">
                <div className="w-14 shrink-0 border-r border-ink/15 px-2 py-3 sm:w-24 sm:px-3">
                  {blockClass('sidebar') ? (
                    <motion.ul {...fade} className="space-y-1">
                      {sample.nav.map((item, i) => (
                        <li
                          key={item}
                          className={`truncate px-1.5 py-1.5 text-[11px] sm:text-[12px] ${
                            i === 0 ? 'bg-ink font-medium text-paper' : 'text-ink/60'
                          }`}
                        >
                          {item}
                        </li>
                      ))}
                    </motion.ul>
                  ) : (
                    <div className="space-y-2" aria-hidden>
                      {sample.nav.map((item) => (
                        <div key={item} className="h-6 border border-dashed border-ink/20" />
                      ))}
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1 px-3 py-3 sm:px-4">
                  <div className="flex min-h-[34px] items-center justify-between gap-2">
                    {blockClass('header') ? (
                      <motion.div {...fade} className="flex w-full items-center justify-between gap-2">
                        <span className="truncate font-display text-base font-bold tracking-tight sm:text-lg">
                          {sample.product}
                        </span>
                        <span className="shrink-0 border border-ink/30 px-2 py-1 font-kicker text-[9px] uppercase tracking-[0.12em] text-ink/60">
                          Sample data
                        </span>
                      </motion.div>
                    ) : (
                      <div className="h-6 w-2/3 border border-dashed border-ink/20" aria-hidden />
                    )}
                  </div>

                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {sample.stats.map((stat) =>
                      blockClass('stats') ? (
                        <motion.div key={stat.label} {...fade} className="min-w-0 border border-ink/20 px-2 py-2 sm:px-3">
                          <p className="truncate font-display text-lg font-bold leading-none tracking-tight sm:text-xl">
                            {stat.value}
                          </p>
                          <p className="mt-1 text-[10px] leading-tight text-ink/55">{stat.label}</p>
                        </motion.div>
                      ) : (
                        <div key={stat.label} className="h-[58px] border border-dashed border-ink/20" aria-hidden />
                      ),
                    )}
                  </div>

                  <div className="mt-3 border border-ink/20 px-3 py-2.5">
                    {blockClass('chart') ? (
                      <motion.div {...fade}>
                        <p className="truncate font-kicker text-[9px] uppercase tracking-[0.14em] text-ink/50">
                          {sample.chartLabel}
                        </p>
                        <div className="mt-2 flex h-16 items-end gap-1.5" aria-hidden>
                          {sample.bars.map((bar, i) => (
                            <motion.div
                              key={i}
                              initial={reduce ? false : { height: '6%' }}
                              animate={{ height: `${bar}%` }}
                              transition={{ duration: 0.5, delay: reduce ? 0 : i * 0.06 }}
                              className={`flex-1 ${i === sample.bars.length - 1 ? 'bg-signal' : 'bg-ink/80'}`}
                            />
                          ))}
                        </div>
                      </motion.div>
                    ) : (
                      <div className="flex h-[92px] items-center justify-center border border-dashed border-ink/20" aria-hidden>
                        <span className="font-kicker text-[9px] uppercase tracking-[0.14em] text-ink/35">
                          Chart
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="mt-3">
                    {blockClass('table') ? (
                      <motion.table {...fade} className="w-full border-collapse text-left text-[11px] sm:text-[12px]">
                        <thead>
                          <tr className="border-b border-ink/25">
                            {sample.columns.map((col) => (
                              <th key={col} className="py-1.5 pr-2 font-kicker text-[9px] font-medium uppercase tracking-[0.12em] text-ink/50">
                                {col}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {sample.rows.map((row) => (
                            <tr key={row[0]} className="border-b border-ink/10">
                              {row.map((cell, i) => (
                                <td key={i} className={`py-1.5 pr-2 ${i === 2 ? 'font-medium text-signal' : 'text-ink/75'}`}>
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </motion.table>
                    ) : (
                      <div className="space-y-2" aria-hidden>
                        {[0, 1, 2].map((i) => (
                          <div key={i} className="h-6 border border-dashed border-ink/20" />
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-3 flex min-h-[36px] flex-wrap gap-2">
                    {blockClass('actions') ? (
                      <motion.div {...fade} className="flex flex-wrap gap-2">
                        <span className="inline-flex items-center gap-1.5 bg-signal px-3 py-2 font-kicker text-[10px] font-medium uppercase tracking-[0.12em] text-ink">
                          <Check className="h-3.5 w-3.5" aria-hidden />
                          {sample.primaryAction}
                        </span>
                        <span className="inline-flex items-center border border-ink/30 px-3 py-2 font-kicker text-[10px] uppercase tracking-[0.12em] text-ink/65">
                          Export
                        </span>
                      </motion.div>
                    ) : (
                      <div className="h-9 w-36 border border-dashed border-ink/20" aria-hidden />
                    )}
                  </div>
                </div>
              </div>
            </div>
            <p className="mt-3 text-[12px] leading-relaxed text-ink/55">
              A first version like this is the starting point. Real builds connect your data,
              logins and approvals before anyone relies on them.
            </p>
          </div>

          {/* Streaming sample code */}
          <div className="min-w-0 border-t border-ink/15 px-5 py-6 md:px-6 xl:border-l xl:border-t-0">
            <p className="font-kicker text-[11px] uppercase tracking-[0.18em] text-ink/55">
              <span className="text-signal">03</span>&nbsp;&nbsp;Code taking shape
            </p>
            <div className="mt-3 flex min-h-[330px] flex-col bg-ink text-paper">
              <div className="flex items-center justify-between border-b border-paper/15 px-4 py-2.5">
                <span className="font-mono text-[11px] text-paper/60">
                  {sample.id}-app.tsx
                </span>
                <span className="font-kicker text-[9px] uppercase tracking-[0.14em] text-signal">
                  Sample code
                </span>
              </div>
              <div className="min-w-0 flex-1 overflow-x-auto px-4 py-3">
                {linesShown === 0 ? (
                  <p className="font-mono text-[12px] leading-relaxed text-paper/45">
                    {'// press Build it and watch this fill in'}
                  </p>
                ) : (
                  <pre className="font-mono text-[11.5px] leading-[1.75]" aria-label="Sample generated code">
                    {sample.code.slice(0, linesShown).map((line, i) => (
                      <div key={i} className="flex gap-3 whitespace-pre">
                        <span className="w-5 shrink-0 select-none text-right text-paper/30">
                          {i + 1}
                        </span>
                        <code
                          className={
                            line.startsWith('//')
                              ? 'text-paper/40'
                              : line.includes('export') || line.includes('import')
                                ? 'text-signal'
                                : 'text-paper/85'
                          }
                        >
                          {line || ' '}
                        </code>
                      </div>
                    ))}
                  </pre>
                )}
              </div>
              <AnimatePresence>
                {phase === 'done' && (
                  <motion.p
                    initial={reduce ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="border-t border-paper/15 px-4 py-2.5 font-mono text-[11px] text-signal"
                  >
                    Sample build ready for your review.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Check,
  Database,
  Globe,
  Lock,
  MousePointer2,
  Pause,
  Play,
  RotateCcw,
  Search,
} from 'lucide-react';

/**
 * Computer use demo: a mock browser window where a sample agent cursor
 * clicks, types, searches, and copies rows into a CRM panel.
 * The cursor lives inside the mock only. All data is invented and the
 * whole sequence is labelled as a sample simulation.
 */

interface DemoStep {
  caption: string;
  detail: string;
  cursor: { x: number; y: number };
  click?: boolean;
  durationMs: number;
}

interface SampleRow {
  id: string;
  account: string;
  status: string;
  amount: string;
}

const QUERY = 'overdue invoices';

const ROWS: SampleRow[] = [
  { id: 'INV-1042', account: 'Sample Co', status: '9 days overdue', amount: '$4,200' },
  { id: 'INV-1057', account: 'Example Logistics', status: '14 days overdue', amount: '$11,850' },
  { id: 'INV-1061', account: 'Demo Retail Group', status: '6 days overdue', amount: '$2,340' },
];

const STEPS: DemoStep[] = [
  {
    caption: 'Open the sample portal',
    detail: 'The agent opens the billing portal in its own browser session.',
    cursor: { x: 30, y: 14 },
    durationMs: 1500,
  },
  {
    caption: 'Click the search field',
    detail: 'It targets the account search box, the same way a person would.',
    cursor: { x: 42, y: 31 },
    click: true,
    durationMs: 1400,
  },
  {
    caption: 'Type the query',
    detail: 'Keystrokes go into the real field, so filters and validation still apply.',
    cursor: { x: 58, y: 31 },
    durationMs: 2100,
  },
  {
    caption: 'Run the search',
    detail: 'One click on Search, then it waits for the results table to load.',
    cursor: { x: 82, y: 31 },
    click: true,
    durationMs: 1700,
  },
  {
    caption: 'Read the results table',
    detail: 'Three sample overdue invoices come back. The agent reads each row.',
    cursor: { x: 38, y: 58 },
    durationMs: 1800,
  },
  {
    caption: 'Copy the first row to the CRM',
    detail: 'Account, status, and amount land in the CRM panel on the right.',
    cursor: { x: 62, y: 58 },
    click: true,
    durationMs: 1800,
  },
  {
    caption: 'Copy the remaining rows',
    detail: 'The same extraction repeats for the other two sample invoices.',
    cursor: { x: 62, y: 78 },
    click: true,
    durationMs: 2000,
  },
  {
    caption: 'Done, ready for review',
    detail: 'All three sample rows are in the CRM. A person reviews before any chase is sent.',
    cursor: { x: 50, y: 44 },
    durationMs: 1600,
  },
];

const LAST_STEP = STEPS.length - 1;

/** How many CRM rows have landed by a given step. */
function crmCountForStep(step: number): number {
  if (step >= 7) return 3;
  if (step >= 6) return 3;
  if (step >= 5) return 1;
  return 0;
}

export interface ComputerUseDemoProps {
  className?: string;
  /** Start automatically the first time the demo scrolls into view. */
  autoplay?: boolean;
}

export default function ComputerUseDemo({ className = '', autoplay = true }: ComputerUseDemoProps) {
  const reduce = useReducedMotion();
  const rootRef = useRef<HTMLElement | null>(null);
  const [step, setStep] = useState(reduce ? LAST_STEP : 0);
  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(false);
  const [typed, setTyped] = useState(reduce ? QUERY.length : 0);
  const startedRef = useRef(false);

  const finished = step >= LAST_STEP && !playing;
  const crmCount = crmCountForStep(step);
  const current = STEPS[step];

  /* Reduced motion: show the final static state, no autoplay. */
  useEffect(() => {
    if (reduce) {
      setStep(LAST_STEP);
      setTyped(QUERY.length);
      setPlaying(false);
    }
  }, [reduce]);

  /* Autoplay once when the demo first scrolls into view. */
  useEffect(() => {
    const node = rootRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setInView(entry.isIntersecting);
        if (entry.isIntersecting && autoplay && !reduce && !startedRef.current) {
          startedRef.current = true;
          setPlaying(true);
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [autoplay, reduce]);

  /* Advance the sequence. Pauses on hover and while off screen. */
  useEffect(() => {
    if (!playing || hovered || !inView || reduce) return;
    if (step >= LAST_STEP) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => setStep((s) => Math.min(LAST_STEP, s + 1)), STEPS[step].durationMs);
    return () => window.clearTimeout(timer);
  }, [playing, hovered, inView, step, reduce]);

  /* Typewriter for the search field during the typing step. */
  useEffect(() => {
    if (reduce) {
      setTyped(QUERY.length);
      return;
    }
    if (step < 2) {
      setTyped(0);
      return;
    }
    if (step > 2) {
      setTyped(QUERY.length);
      return;
    }
    if (hovered) return;
    if (!playing) {
      setTyped(QUERY.length);
      return;
    }
    const interval = window.setInterval(() => {
      setTyped((count) => {
        if (count >= QUERY.length) {
          window.clearInterval(interval);
          return count;
        }
        return count + 1;
      });
    }, 95);
    return () => window.clearInterval(interval);
  }, [step, hovered, playing, reduce]);

  const replay = () => {
    startedRef.current = true;
    if (reduce) {
      setStep(LAST_STEP);
      setTyped(QUERY.length);
      setPlaying(false);
      return;
    }
    setStep(0);
    setTyped(0);
    setPlaying(true);
  };

  const jumpTo = (index: number) => {
    startedRef.current = true;
    setStep(index);
    setPlaying(false);
  };

  const togglePlay = () => {
    if (finished) {
      replay();
      return;
    }
    startedRef.current = true;
    setPlaying((value) => !value);
  };

  return (
    <section
      ref={rootRef}
      className={`w-full max-w-full overflow-hidden border border-ink bg-paper text-ink ${className}`}
      aria-label="Computer use demo, sample simulation"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/15 px-5 py-5 md:px-8 md:py-6">
        <div className="min-w-0">
          <p className="font-kicker text-[11px] uppercase tracking-[0.18em] text-signal">Computer use</p>
          <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight md:text-3xl">
            No API? The agent uses the screen,{' '}
            <span className="font-serif font-normal italic tracking-normal">like a person.</span>
          </h3>
        </div>
        <div className="flex items-center gap-3">
          <span className="border border-signal px-2.5 py-1 font-kicker text-[10px] uppercase tracking-[0.16em] text-signal">
            Sample simulation
          </span>
          <button
            type="button"
            onClick={replay}
            className="inline-flex items-center gap-2 border border-ink px-3.5 py-2 font-kicker text-[11px] uppercase tracking-[0.12em] transition-colors hover:bg-ink hover:text-paper"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Replay
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
        {/* Mock browser */}
        <div className="min-w-0 px-5 py-6 md:px-8">
          <div className="relative overflow-hidden border border-ink/25 bg-paper">
            {/* Browser chrome */}
            <div className="flex items-center gap-3 border-b border-ink/15 bg-ink/[0.04] px-4 py-3">
              <span className="flex shrink-0 gap-1.5" aria-hidden>
                <span className="h-2.5 w-2.5 rounded-full bg-ink/25" />
                <span className="h-2.5 w-2.5 rounded-full bg-ink/25" />
                <span className="h-2.5 w-2.5 rounded-full bg-signal" />
              </span>
              <span className="flex min-w-0 flex-1 items-center gap-2 border border-ink/15 bg-paper px-3 py-1.5 font-mono text-[11px] text-ink/65">
                <Lock className="h-3 w-3 shrink-0 text-ink/45" aria-hidden />
                <span className="truncate">sample.portal.example/invoices</span>
              </span>
              <Globe className="hidden h-4 w-4 shrink-0 text-ink/40 sm:block" aria-hidden />
            </div>

            {/* Page body, the cursor is confined to this box */}
            <div className="relative px-4 py-5 sm:px-6">
              <p className="font-kicker text-[10px] uppercase tracking-[0.16em] text-ink/50">
                Sample billing portal
              </p>
              <p className="mt-1 font-display text-lg font-extrabold tracking-tight">Invoices</p>

              {/* Search row */}
              <div className="mt-4 flex items-stretch gap-2">
                <div
                  className={`flex min-w-0 flex-1 items-center gap-2 border px-3 py-2.5 font-mono text-[12px] ${
                    step === 1 || step === 2 ? 'border-signal' : 'border-ink/25'
                  }`}
                  aria-label={`Search field, sample query: ${QUERY.slice(0, typed)}`}
                >
                  <Search className="h-3.5 w-3.5 shrink-0 text-ink/45" aria-hidden />
                  <span className="truncate">
                    {typed > 0 ? QUERY.slice(0, typed) : <span className="text-ink/35">Search accounts</span>}
                    {step === 2 && !reduce && <span className="ml-0.5 inline-block h-3.5 w-[2px] animate-pulse bg-signal align-middle" aria-hidden />}
                  </span>
                </div>
                <div
                  className={`flex shrink-0 items-center px-4 font-kicker text-[11px] uppercase tracking-[0.12em] ${
                    step >= 3 ? 'bg-ink text-paper' : 'border border-ink/25 text-ink/60'
                  } ${step === 3 ? 'outline outline-2 outline-offset-2 outline-signal' : ''}`}
                  aria-hidden
                >
                  Search
                </div>
              </div>

              {/* Results table */}
              <div className="mt-5 border border-ink/15">
                <div className="grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_auto] gap-3 border-b border-ink/15 bg-ink/[0.04] px-3.5 py-2.5 font-kicker text-[10px] uppercase tracking-[0.14em] text-ink/55">
                  <span className="truncate">Account</span>
                  <span className="truncate">Status</span>
                  <span>Amount</span>
                </div>
                {step < 4 ? (
                  <p className="px-3.5 py-6 text-center font-kicker text-[11px] uppercase tracking-[0.14em] text-ink/40">
                    {step === 3 ? 'Searching sample records' : 'Results will appear here'}
                  </p>
                ) : (
                  ROWS.map((row, index) => {
                    const extracted = index < crmCount;
                    const scanning = (step === 4 && index === 0) || (step === 5 && index === 0) || (step === 6 && index > 0);
                    return (
                      <motion.div
                        key={row.id}
                        initial={reduce ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: reduce ? 0 : 0.3, delay: reduce ? 0 : index * 0.12 }}
                        className={`grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_auto] items-center gap-3 border-b border-ink/10 px-3.5 py-3 text-[13px] last:border-b-0 ${
                          scanning ? 'bg-signal/10' : ''
                        } ${extracted ? 'text-ink/45' : ''}`}
                      >
                        <span className="min-w-0">
                          <span className="block truncate font-display font-bold tracking-tight">{row.account}</span>
                          <span className="block font-mono text-[10px] text-ink/45">{row.id} · sample</span>
                        </span>
                        <span className="truncate text-ink/65">{row.status}</span>
                        <span className="flex items-center gap-1.5 font-display font-bold tabular-nums">
                          {row.amount}
                          {extracted && <Check className="h-3.5 w-3.5 text-signal" aria-label="Copied to CRM" />}
                        </span>
                      </motion.div>
                    );
                  })
                )}
              </div>

              {/* Agent cursor, inside the mock only */}
              <motion.div
                aria-hidden
                className="pointer-events-none absolute z-20"
                initial={false}
                animate={{ left: `${current.cursor.x}%`, top: `${current.cursor.y}%` }}
                transition={reduce ? { duration: 0 } : { duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                style={{ translateX: '-2px', translateY: '-2px' }}
              >
                <span className="relative block">
                  {current.click && !reduce && playing && (
                    <motion.span
                      key={`ripple-${step}`}
                      className="absolute left-0 top-0 h-9 w-9 -translate-x-1/3 -translate-y-1/3 rounded-full border-2 border-signal"
                      initial={{ scale: 0.25, opacity: 0.9 }}
                      animate={{ scale: 1.15, opacity: 0 }}
                      transition={{ duration: 0.7, ease: 'easeOut', delay: 0.55 }}
                    />
                  )}
                  <MousePointer2 className="h-5 w-5 fill-signal text-ink drop-shadow-[0_1px_0_rgba(17,17,17,0.35)]" />
                  <span className="absolute left-4 top-4 whitespace-nowrap bg-signal px-1.5 py-0.5 font-kicker text-[9px] font-medium uppercase tracking-[0.12em] text-ink">
                    Agent
                  </span>
                </span>
              </motion.div>
            </div>
          </div>

          {/* Caption and progress */}
          <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 max-w-md" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: reduce ? 0 : 0.25 }}
                >
                  <p className="font-kicker text-[10px] uppercase tracking-[0.16em] text-signal">
                    Step {step + 1} of {STEPS.length}
                    {hovered && playing ? ' · Paused on hover' : ''}
                  </p>
                  <p className="mt-1 font-display text-base font-bold tracking-tight">{current.caption}</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-ink/60">{current.detail}</p>
                </motion.div>
              </AnimatePresence>
            </div>
            <button
              type="button"
              onClick={togglePlay}
              className="inline-flex shrink-0 items-center gap-2 bg-ink px-4 py-2.5 font-kicker text-[11px] uppercase tracking-[0.12em] text-paper transition-opacity hover:opacity-85"
            >
              {playing ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden /> Pause
                </>
              ) : finished ? (
                <>
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Replay
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden /> Play
                </>
              )}
            </button>
          </div>

          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Demo steps">
            {STEPS.map((item, index) => (
              <button
                key={item.caption}
                type="button"
                onClick={() => jumpTo(index)}
                aria-label={`Go to step ${index + 1}: ${item.caption}`}
                aria-current={index === step ? 'step' : undefined}
                className={`h-2.5 transition-all ${
                  index === step ? 'w-8 bg-signal' : index < step ? 'w-2.5 bg-ink' : 'w-2.5 bg-ink/20 hover:bg-ink/40'
                }`}
              />
            ))}
          </div>
        </div>

        {/* CRM panel */}
        <aside className="grain grain-dark relative border-t border-ink/15 bg-ink px-5 py-6 text-paper lg:border-l lg:border-t-0 md:px-6">
          <div className="relative z-10">
            <p className="flex items-center gap-2 font-kicker text-[11px] uppercase tracking-[0.16em] text-paper/60">
              <Database className="h-4 w-4 text-signal" aria-hidden /> CRM · Sample records
            </p>
            <p className="mt-2 font-display text-xl font-extrabold tracking-tight">
              {crmCount === 0
                ? 'Waiting for rows'
                : crmCount < ROWS.length
                  ? 'Rows landing'
                  : 'All rows captured'}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-paper/60">
              Extracted sample invoices appear here as the agent copies them across.
            </p>

            <div className="mt-5 space-y-3">
              <AnimatePresence initial={false}>
                {ROWS.slice(0, crmCount).map((row) => (
                  <motion.div
                    key={row.id}
                    layout={!reduce}
                    initial={reduce ? false : { opacity: 0, x: -36 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={reduce ? undefined : { opacity: 0, x: 16 }}
                    transition={{ duration: reduce ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="border border-paper/20 bg-paper/[0.04] px-4 py-3.5"
                  >
                    <p className="flex items-baseline justify-between gap-3">
                      <span className="min-w-0 truncate font-display text-base font-bold tracking-tight">
                        {row.account}
                      </span>
                      <span className="shrink-0 font-display font-extrabold tabular-nums text-signal">
                        {row.amount}
                      </span>
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-paper/55">
                      {row.id} · {row.status} · sample
                    </p>
                    <p className="mt-2 inline-flex items-center gap-1.5 font-kicker text-[10px] uppercase tracking-[0.14em] text-paper/60">
                      <Check className="h-3.5 w-3.5 text-signal" aria-hidden /> Ready for review
                    </p>
                  </motion.div>
                ))}
              </AnimatePresence>

              {crmCount === 0 && (
                <div className="border border-dashed border-paper/25 px-4 py-8 text-center font-kicker text-[11px] uppercase tracking-[0.14em] text-paper/45">
                  No sample rows yet
                </div>
              )}
            </div>

            <div className="mt-6 border-t border-paper/15 pt-4">
              <div className="h-1 w-full bg-paper/15" aria-hidden>
                <div
                  className="h-full bg-signal transition-[width] duration-500"
                  style={{ width: `${(crmCount / ROWS.length) * 100}%` }}
                />
              </div>
              <p className="mt-2 font-kicker text-[10px] uppercase tracking-[0.14em] text-paper/50">
                {crmCount} of {ROWS.length} sample rows extracted
              </p>
              <p className="mt-4 text-xs leading-relaxed text-paper/50">
                Sample simulation with invented accounts and amounts. Hover to pause, use the dots to jump to a
                step, or replay the run.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

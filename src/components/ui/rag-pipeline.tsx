import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Database, FileText, Play, Quote, RotateCcw, ScanSearch, Search, Sparkles } from 'lucide-react';

/**
 * RAG pipeline demo: sample documents are chunked into an embeddings
 * grid, a chosen question is embedded into the same vector space, the
 * nearest chunks light up, and a cited answer streams in.
 * Everything here is a labelled sample simulation with invented docs.
 */

type Phase = 'idle' | 'indexing' | 'searching' | 'streaming' | 'done';

interface SampleDoc {
  id: string;
  title: string;
  meta: string;
  chunks: number;
}

interface ChunkPoint {
  id: string;
  docId: string;
  x: number;
  y: number;
}

interface RagQuery {
  id: string;
  question: string;
  answer: string;
  sources: string[];
  nearest: string[];
  queryPoint: { x: number; y: number };
}

const DOCS: SampleDoc[] = [
  { id: 'handbook', title: 'Sample employee handbook', meta: 'PDF · 48 pages', chunks: 6 },
  { id: 'pricing', title: 'Sample pricing guide', meta: 'Doc · 12 pages', chunks: 4 },
  { id: 'support', title: 'Sample support playbook', meta: 'Wiki · 30 pages', chunks: 5 },
  { id: 'policy', title: 'Sample refund policy', meta: 'PDF · 6 pages', chunks: 3 },
];

/* Fixed scatter positions in a 320 by 240 viewBox, grouped loosely by doc. */
const CHUNKS: ChunkPoint[] = [
  { id: 'H1', docId: 'handbook', x: 52, y: 52 },
  { id: 'H2', docId: 'handbook', x: 78, y: 38 },
  { id: 'H3', docId: 'handbook', x: 66, y: 78 },
  { id: 'H4', docId: 'handbook', x: 96, y: 62 },
  { id: 'H5', docId: 'handbook', x: 44, y: 96 },
  { id: 'H6', docId: 'handbook', x: 88, y: 92 },
  { id: 'P1', docId: 'pricing', x: 232, y: 46 },
  { id: 'P2', docId: 'pricing', x: 262, y: 66 },
  { id: 'P3', docId: 'pricing', x: 244, y: 88 },
  { id: 'P4', docId: 'pricing', x: 282, y: 42 },
  { id: 'S1', docId: 'support', x: 70, y: 168 },
  { id: 'S2', docId: 'support', x: 98, y: 188 },
  { id: 'S3', docId: 'support', x: 52, y: 198 },
  { id: 'S4', docId: 'support', x: 118, y: 164 },
  { id: 'S5', docId: 'support', x: 88, y: 216 },
  { id: 'R1', docId: 'policy', x: 246, y: 172 },
  { id: 'R2', docId: 'policy', x: 274, y: 194 },
  { id: 'R3', docId: 'policy', x: 228, y: 202 },
];

const QUERIES: RagQuery[] = [
  {
    id: 'refunds',
    question: 'How long do customers have to request a refund?',
    answer:
      'In this sample policy, customers can request a full refund within 30 days of purchase [1]. After 30 days, the sample playbook says to offer account credit instead [2], and to escalate anything over the sample threshold to a manager [2].',
    sources: ['policy', 'support'],
    nearest: ['R1', 'R2', 'S4'],
    queryPoint: { x: 214, y: 158 },
  },
  {
    id: 'leave',
    question: 'How many leave days do new joiners get?',
    answer:
      'The sample handbook gives new joiners 20 days of annual leave in their first year [1], rising to 25 days after two years of service [1]. Leave requests in the sample process need two weeks of notice [1].',
    sources: ['handbook'],
    nearest: ['H3', 'H6', 'H4'],
    queryPoint: { x: 104, y: 84 },
  },
  {
    id: 'discount',
    question: 'What discount applies to annual plans?',
    answer:
      'The sample pricing guide applies a 15 percent discount to annual plans paid upfront [1]. The sample support playbook adds that the discount cannot be combined with other offers [2].',
    sources: ['pricing', 'support'],
    nearest: ['P3', 'P2', 'S4'],
    queryPoint: { x: 226, y: 112 },
  },
];

const GRID_DOTS = 48;
const PHASE_LABEL: Record<Phase, string> = {
  idle: 'Pick a sample question and press Run',
  indexing: 'Chunking documents into embeddings',
  searching: 'Embedding the question and searching',
  streaming: 'Writing the answer from retrieved chunks',
  done: 'Answer complete, sources attached',
};

export interface RagPipelineProps {
  className?: string;
  defaultQueryId?: string;
}

export default function RagPipeline({ className = '', defaultQueryId }: RagPipelineProps) {
  const reduce = useReducedMotion();
  const initial = QUERIES.find((q) => q.id === defaultQueryId) ?? QUERIES[0];
  const [queryId, setQueryId] = useState(initial.id);
  const [phase, setPhase] = useState<Phase>('idle');
  const [typed, setTyped] = useState(0);
  const [wordsShown, setWordsShown] = useState(0);
  const [indexedDots, setIndexedDots] = useState(0);
  const timers = useRef<number[]>([]);

  const query = useMemo(() => QUERIES.find((q) => q.id === queryId) ?? QUERIES[0], [queryId]);
  const answerWords = useMemo(() => query.answer.split(' '), [query]);
  const showRetrieval = phase === 'searching' || phase === 'streaming' || phase === 'done';
  const nearestChunks = CHUNKS.filter((chunk) => query.nearest.includes(chunk.id));

  const clearTimers = () => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
  };

  useEffect(() => clearTimers, []);

  const finishInstantly = (target: RagQuery) => {
    clearTimers();
    setIndexedDots(GRID_DOTS);
    setTyped(target.question.length);
    setWordsShown(target.answer.split(' ').length);
    setPhase('done');
  };

  const runQuery = (target: RagQuery) => {
    setQueryId(target.id);
    clearTimers();
    if (reduce) {
      finishInstantly(target);
      return;
    }
    setTyped(0);
    setWordsShown(0);
    setIndexedDots(0);
    setPhase('indexing');

    /* Dots land in the embeddings grid while indexing. */
    for (let i = 1; i <= GRID_DOTS; i += 1) {
      timers.current.push(window.setTimeout(() => setIndexedDots(i), 24 * i));
    }
    timers.current.push(window.setTimeout(() => setPhase('searching'), 1250));
  };

  /* Type the question once the search phase starts. */
  useEffect(() => {
    if (phase !== 'searching' || reduce) return;
    setTyped(0);
    const interval = window.setInterval(() => {
      setTyped((count) => {
        if (count >= query.question.length) {
          window.clearInterval(interval);
          return count;
        }
        return count + 1;
      });
    }, 30);
    const advance = window.setTimeout(
      () => setPhase('streaming'),
      query.question.length * 30 + 650,
    );
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(advance);
    };
  }, [phase, query, reduce]);

  /* Stream the answer word by word. */
  useEffect(() => {
    if (phase !== 'streaming' || reduce) return;
    setWordsShown(0);
    const interval = window.setInterval(() => {
      setWordsShown((count) => {
        if (count >= answerWords.length) {
          window.clearInterval(interval);
          return count;
        }
        return count + 1;
      });
    }, 85);
    const advance = window.setTimeout(() => setPhase('done'), answerWords.length * 85 + 350);
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(advance);
    };
  }, [phase, answerWords, reduce]);

  const reset = () => {
    clearTimers();
    setPhase('idle');
    setTyped(0);
    setWordsShown(0);
    setIndexedDots(0);
  };

  const docTitle = (id: string) => DOCS.find((doc) => doc.id === id)?.title ?? id;
  const busy = phase === 'indexing' || phase === 'searching' || phase === 'streaming';

  return (
    <section
      className={`w-full max-w-full overflow-hidden border border-ink bg-paper text-ink ${className}`}
      aria-label="RAG pipeline demo, sample simulation"
    >
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/15 px-5 py-5 md:px-8 md:py-6">
        <div className="min-w-0">
          <p className="font-kicker text-[11px] uppercase tracking-[0.18em] text-signal">Retrieval, visualised</p>
          <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight md:text-3xl">
            Answers from your documents,{' '}
            <span className="font-serif font-normal italic tracking-normal">with receipts.</span>
          </h3>
        </div>
        <span className="border border-signal px-2.5 py-1 font-kicker text-[10px] uppercase tracking-[0.16em] text-signal">
          Sample simulation
        </span>
      </div>

      {/* Query choices, each with its own Run button */}
      <div className="grid border-b border-ink/15 md:grid-cols-3">
        {QUERIES.map((item) => {
          const active = item.id === queryId && phase !== 'idle';
          return (
            <div
              key={item.id}
              className={`flex min-w-0 flex-col gap-3 border-ink/15 px-5 py-4 md:border-r md:last:border-r-0 ${
                active ? 'bg-ink/[0.04]' : ''
              }`}
            >
              <p className="flex min-w-0 items-start gap-2 text-sm font-medium leading-snug">
                <Quote className={`mt-0.5 h-4 w-4 shrink-0 ${active ? 'text-signal' : 'text-ink/40'}`} aria-hidden />
                <span>{item.question}</span>
              </p>
              <button
                type="button"
                onClick={() => runQuery(item)}
                className={`mt-auto inline-flex w-fit items-center gap-2 px-4 py-2.5 font-kicker text-[11px] uppercase tracking-[0.12em] transition-opacity hover:opacity-90 ${
                  active ? 'bg-signal text-ink' : 'bg-ink text-paper'
                }`}
              >
                <Play className="h-3.5 w-3.5" aria-hidden /> Run this query
              </button>
            </div>
          );
        })}
      </div>

      {/* Status strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 px-5 py-3 md:px-8" aria-live="polite">
        <p className="flex items-center gap-2 font-kicker text-[11px] uppercase tracking-[0.14em] text-ink/60">
          <span className={`h-2 w-2 ${busy ? 'animate-pulse bg-signal' : 'bg-ink/30'}`} aria-hidden />
          {PHASE_LABEL[phase]}
        </p>
        <div className="flex items-center gap-4">
          <p className="hidden font-kicker text-[10px] uppercase tracking-[0.14em] text-ink/50 sm:block">
            4 sample docs · {CHUNKS.length} chunks · {showRetrieval ? query.nearest.length : 0} retrieved
          </p>
          {phase !== 'idle' && (
            <>
              <button
                type="button"
                onClick={() => runQuery(query)}
                className="inline-flex items-center gap-1.5 font-kicker text-[11px] uppercase tracking-[0.12em] text-ink underline-offset-4 hover:underline"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Replay
              </button>
              <button
                type="button"
                onClick={reset}
                className="font-kicker text-[11px] uppercase tracking-[0.12em] text-ink/55 underline-offset-4 hover:text-ink hover:underline"
              >
                Reset
              </button>
            </>
          )}
        </div>
      </div>

      <div className="grid lg:grid-cols-3">
        {/* Documents and embeddings */}
        <div className="min-w-0 border-b border-ink/15 px-5 py-6 lg:border-b-0 lg:border-r md:px-6">
          <p className="flex items-center gap-2 font-kicker text-[11px] uppercase tracking-[0.16em] text-ink/60">
            <FileText className="h-4 w-4 text-signal" aria-hidden /> 01 · Sample documents
          </p>
          <ul className="mt-4 space-y-2.5">
            {DOCS.map((doc, index) => {
              const isSource = showRetrieval && query.sources.includes(doc.id);
              return (
                <motion.li
                  key={doc.id}
                  layout={!reduce}
                  initial={false}
                  animate={
                    reduce
                      ? undefined
                      : phase === 'indexing'
                        ? { x: [0, 10, 0], borderColor: 'rgba(255,106,19,0.7)' }
                        : { x: 0, borderColor: isSource ? '#ff6a13' : 'rgba(17,17,17,0.15)' }
                  }
                  transition={{ duration: 0.55, delay: phase === 'indexing' ? index * 0.22 : 0 }}
                  className={`border px-3.5 py-3 ${isSource ? 'border-signal bg-signal/[0.06]' : 'border-ink/15'}`}
                >
                  <p className="flex items-baseline justify-between gap-3">
                    <span className="min-w-0 truncate font-display text-sm font-bold tracking-tight">{doc.title}</span>
                    <span className="shrink-0 font-kicker text-[10px] uppercase tracking-[0.12em] text-ink/50">
                      {doc.chunks} chunks
                    </span>
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-ink/50">{doc.meta} · sample</p>
                </motion.li>
              );
            })}
          </ul>

          <p className="mt-6 flex items-center gap-2 font-kicker text-[11px] uppercase tracking-[0.16em] text-ink/60">
            <Database className="h-4 w-4 text-signal" aria-hidden /> 02 · Embeddings grid
          </p>
          <div
            className="mt-3 grid grid-cols-12 gap-1.5 border border-ink/15 px-3.5 py-3.5"
            aria-label={`Embeddings grid, ${indexedDots} of ${GRID_DOTS} sample vectors indexed`}
          >
            {Array.from({ length: GRID_DOTS }, (_, index) => {
              const landed = index < indexedDots;
              return (
                <motion.span
                  key={index}
                  aria-hidden
                  initial={false}
                  animate={{
                    opacity: landed ? 1 : 0.18,
                    scale: landed ? 1 : 0.55,
                    backgroundColor: landed && index % 9 === 0 ? '#ff6a13' : '#111111',
                  }}
                  transition={{ duration: reduce ? 0 : 0.25 }}
                  className="aspect-square w-full"
                />
              );
            })}
          </div>
          <p className="mt-2 font-kicker text-[10px] uppercase tracking-[0.14em] text-ink/50">
            {indexedDots} of {GRID_DOTS} sample vectors indexed
          </p>
        </div>

        {/* Query box and vector space */}
        <div className="min-w-0 border-b border-ink/15 px-5 py-6 lg:border-b-0 lg:border-r md:px-6">
          <p className="flex items-center gap-2 font-kicker text-[11px] uppercase tracking-[0.16em] text-ink/60">
            <ScanSearch className="h-4 w-4 text-signal" aria-hidden /> 03 · Vector space
          </p>
          <div className="mt-4 flex items-center gap-2 border border-ink/25 px-3.5 py-3 font-mono text-[12px]">
            <Search className="h-3.5 w-3.5 shrink-0 text-ink/45" aria-hidden />
            <span className="min-w-0 break-words">
              {phase === 'idle' || phase === 'indexing' ? (
                <span className="text-ink/35">Your sample question lands here</span>
              ) : (
                <>
                  {query.question.slice(0, typed)}
                  {phase === 'searching' && !reduce && (
                    <span className="ml-0.5 inline-block h-3.5 w-[2px] animate-pulse bg-signal align-middle" aria-hidden />
                  )}
                </>
              )}
            </span>
          </div>

          <svg
            viewBox="0 0 320 240"
            className="mt-4 block h-auto w-full border border-ink/15 bg-paper"
            role="img"
            aria-label={
              showRetrieval
                ? `Vector space scatter. The sample question sits near chunks ${query.nearest.join(', ')}, which are highlighted.`
                : 'Vector space scatter of sample document chunks, grouped by document.'
            }
          >
            {/* Hairline grid */}
            {[40, 80, 120, 160, 200, 240, 280].map((x) => (
              <line key={`v-${x}`} x1={x} y1={0} x2={x} y2={240} stroke="rgba(17,17,17,0.07)" strokeWidth={1} />
            ))}
            {[40, 80, 120, 160, 200].map((y) => (
              <line key={`h-${y}`} x1={0} y1={y} x2={320} y2={y} stroke="rgba(17,17,17,0.07)" strokeWidth={1} />
            ))}

            {/* Connecting lines to nearest chunks */}
            <AnimatePresence>
              {showRetrieval &&
                nearestChunks.map((chunk) => (
                  <motion.line
                    key={`line-${query.id}-${chunk.id}`}
                    x1={query.queryPoint.x}
                    y1={query.queryPoint.y}
                    x2={chunk.x}
                    y2={chunk.y}
                    stroke="#ff6a13"
                    strokeWidth={1.4}
                    strokeDasharray="4 3"
                    initial={reduce ? false : { opacity: 0 }}
                    animate={{ opacity: 0.85 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: reduce ? 0 : 0.5, delay: reduce ? 0 : 0.35 }}
                  />
                ))}
            </AnimatePresence>

            {/* Chunk points */}
            {CHUNKS.map((chunk) => {
              const isNearest = showRetrieval && query.nearest.includes(chunk.id);
              return (
                <g key={chunk.id}>
                  <motion.circle
                    cx={chunk.x}
                    cy={chunk.y}
                    initial={false}
                    animate={{
                      r: isNearest ? 7 : 4,
                      fill: isNearest ? '#ff6a13' : 'rgba(17,17,17,0.55)',
                      opacity: showRetrieval && !isNearest ? 0.4 : 1,
                    }}
                    transition={{ duration: reduce ? 0 : 0.4 }}
                  />
                  {isNearest && (
                    <text
                      x={chunk.x + 10}
                      y={chunk.y + 3}
                      fontSize={9}
                      fontFamily="'IBM Plex Mono', monospace"
                      fill="#111111"
                    >
                      {chunk.id}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Query point */}
            <AnimatePresence>
              {showRetrieval && (
                <motion.g
                  key={`query-${query.id}`}
                  initial={reduce ? false : { opacity: 0, scale: 0.4 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.4 }}
                  style={{ originX: `${query.queryPoint.x}px`, originY: `${query.queryPoint.y}px` }}
                >
                  <rect
                    x={query.queryPoint.x - 6}
                    y={query.queryPoint.y - 6}
                    width={12}
                    height={12}
                    fill="#111111"
                    stroke="#ff6a13"
                    strokeWidth={2}
                    transform={`rotate(45 ${query.queryPoint.x} ${query.queryPoint.y})`}
                  />
                  <text
                    x={query.queryPoint.x + 12}
                    y={query.queryPoint.y - 8}
                    fontSize={9}
                    fontFamily="'IBM Plex Mono', monospace"
                    fill="#111111"
                  >
                    QUERY
                  </text>
                </motion.g>
              )}
            </AnimatePresence>
          </svg>
          <p className="mt-2 font-kicker text-[10px] uppercase leading-relaxed tracking-[0.14em] text-ink/50">
            Each dot is a sample chunk. Nearest chunks to the query light up in orange.
          </p>
        </div>

        {/* Answer */}
        <div className="grain grain-dark relative min-w-0 bg-ink px-5 py-6 text-paper md:px-6">
          <div className="relative z-10">
            <p className="flex items-center gap-2 font-kicker text-[11px] uppercase tracking-[0.16em] text-paper/60">
              <Sparkles className="h-4 w-4 text-signal" aria-hidden /> 04 · Cited answer
            </p>

            {phase === 'idle' || phase === 'indexing' || phase === 'searching' ? (
              <div className="mt-4 border border-dashed border-paper/25 px-4 py-8 text-center">
                <p className="font-kicker text-[11px] uppercase tracking-[0.14em] text-paper/50">
                  {phase === 'idle'
                    ? 'Run a sample query to see the answer'
                    : phase === 'indexing'
                      ? 'Indexing sample chunks'
                      : 'Retrieving nearest chunks'}
                </p>
              </div>
            ) : (
              <>
                <p className="mt-4 text-[15px] leading-relaxed text-paper/90" aria-live="polite">
                  {answerWords.slice(0, wordsShown).join(' ')}
                  {phase === 'streaming' && !reduce && (
                    <span className="ml-1 inline-block h-4 w-[2px] animate-pulse bg-signal align-middle" aria-hidden />
                  )}
                </p>

                <AnimatePresence>
                  {phase === 'done' && (
                    <motion.div
                      key="sources"
                      initial={reduce ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? undefined : { opacity: 0 }}
                      transition={{ duration: reduce ? 0 : 0.35 }}
                      className="mt-6 border-t border-paper/15 pt-4"
                    >
                      <p className="font-kicker text-[10px] uppercase tracking-[0.16em] text-paper/50">Sources</p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {query.sources.map((sourceId, index) => (
                          <li
                            key={sourceId}
                            className="inline-flex max-w-full items-center gap-1.5 border border-paper/30 px-2.5 py-1.5 font-mono text-[11px] text-paper/85"
                          >
                            <FileText className="h-3.5 w-3.5 shrink-0 text-signal" aria-hidden />
                            <span className="truncate">
                              [{index + 1}] {docTitle(sourceId)}
                            </span>
                          </li>
                        ))}
                        {query.nearest.map((chunkId) => (
                          <li
                            key={chunkId}
                            className="inline-flex items-center gap-1.5 border border-signal/60 px-2.5 py-1.5 font-mono text-[11px] text-signal"
                          >
                            chunk {chunkId}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            )}

            <p className="mt-6 border-t border-paper/15 pt-4 text-xs leading-relaxed text-paper/50">
              Sample simulation. The documents, chunks, and answers are invented to show the shape of a RAG
              pipeline, not results from a real knowledge base.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

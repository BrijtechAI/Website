import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Brain, Plus, RotateCcw } from 'lucide-react';

/*
 * MemoryGraph
 * A node graph of sample agent memories. Hover, tap or tab to a node
 * to read the memory card. "Add a memory" joins a new sample memory
 * to the graph so visitors can see how recall grows over time.
 * Every memory shown here is sample demo content.
 */

type MemoryType = 'Preference' | 'Past ticket' | 'Policy' | 'Product fact' | 'Person';

type MemoryNode = {
  id: string;
  label: string;
  type: MemoryType;
  detail: string;
  scope: string;
  x: number;
  y: number;
  /** Extra nodes this memory links to, besides the core. */
  links: string[];
};

const CORE = { x: 240, y: 210 };

const INITIAL_NODES: MemoryNode[] = [
  {
    id: 'pref-channel',
    label: 'Prefers WhatsApp',
    type: 'Preference',
    detail:
      'This sample customer replies fastest on WhatsApp and asked for updates there instead of email.',
    scope: 'One customer',
    x: 92,
    y: 78,
    links: ['person-owner'],
  },
  {
    id: 'ticket-refund',
    label: 'Refund last month',
    type: 'Past ticket',
    detail:
      'A sample support ticket about a late delivery that ended in a refund. The agent checks this before promising timelines again.',
    scope: 'One customer',
    x: 392,
    y: 66,
    links: ['policy-refunds'],
  },
  {
    id: 'policy-refunds',
    label: 'Refund policy',
    type: 'Policy',
    detail:
      'Sample rule: refunds under a set limit can be offered directly, anything above it needs a human approval first.',
    scope: 'Whole team',
    x: 428,
    y: 196,
    links: [],
  },
  {
    id: 'fact-plan',
    label: 'On growth plan',
    type: 'Product fact',
    detail:
      'Sample account fact: this customer is on the growth plan, so priority support and extra seats apply.',
    scope: 'One account',
    x: 356,
    y: 336,
    links: ['pref-channel'],
  },
  {
    id: 'person-owner',
    label: 'Ask for Meera',
    type: 'Person',
    detail:
      'Sample note: Meera handles billing questions for this account and prefers a short summary before any call.',
    scope: 'One account',
    x: 118,
    y: 330,
    links: ['fact-plan'],
  },
  {
    id: 'pref-tone',
    label: 'Short replies',
    type: 'Preference',
    detail:
      'Sample preference: keep replies short and direct, with the next step in the first line.',
    scope: 'One customer',
    x: 66,
    y: 208,
    links: ['pref-channel'],
  },
];

const EXTRA_MEMORIES: MemoryNode[] = [
  {
    id: 'ticket-onboarding',
    label: 'Onboarding done',
    type: 'Past ticket',
    detail:
      'Sample memory added just now: onboarding finished last week, so the agent can skip the setup questions.',
    scope: 'One account',
    x: 240,
    y: 52,
    links: ['fact-plan'],
  },
  {
    id: 'policy-hours',
    label: 'Support hours',
    type: 'Policy',
    detail:
      'Sample rule added just now: promise same day replies only inside support hours, and say so plainly outside them.',
    scope: 'Whole team',
    x: 448,
    y: 316,
    links: ['policy-refunds'],
  },
  {
    id: 'fact-renewal',
    label: 'Renews in June',
    type: 'Product fact',
    detail:
      'Sample fact added just now: the contract renews in June, so renewal questions route to the account owner.',
    scope: 'One account',
    x: 240,
    y: 378,
    links: ['person-owner'],
  },
  {
    id: 'pref-language',
    label: 'Replies in Hindi',
    type: 'Preference',
    detail:
      'Sample preference added just now: this customer writes in Hindi, so drafts start in Hindi unless they switch.',
    scope: 'One customer',
    x: 52,
    y: 120,
    links: ['pref-tone'],
  },
];

const TYPE_DOT: Record<MemoryType, string> = {
  Preference: '#ff6a13',
  'Past ticket': '#111111',
  Policy: '#111111',
  'Product fact': '#111111',
  Person: '#ff6a13',
};

export default function MemoryGraph({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();
  const [addedCount, setAddedCount] = useState(0);
  const [selectedId, setSelectedId] = useState<string>(INITIAL_NODES[0].id);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [time, setTime] = useState(0);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(true);

  const nodes = useMemo(
    () => [...INITIAL_NODES, ...EXTRA_MEMORIES.slice(0, addedCount)],
    [addedCount],
  );
  const activeId = hoveredId ?? selectedId;
  const active = nodes.find((n) => n.id === activeId) ?? nodes[0];
  const allAdded = addedCount >= EXTRA_MEMORIES.length;

  // Gentle drift, paused off screen and disabled for reduced motion.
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

  useEffect(() => {
    if (reduce || !visible) return;
    let raf = 0;
    const tick = (t: number) => {
      setTime(t / 1000);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduce, visible]);

  const position = (node: MemoryNode, index: number) => {
    if (reduce) return { x: node.x, y: node.y };
    return {
      x: node.x + Math.sin(time * 0.55 + index * 1.7) * 4,
      y: node.y + Math.cos(time * 0.45 + index * 2.3) * 4,
    };
  };

  const positions = new Map(nodes.map((node, i) => [node.id, position(node, i)]));

  const edges: Array<{ from: string; to: string; key: string }> = [];
  nodes.forEach((node) => {
    edges.push({ from: 'core', to: node.id, key: `core-${node.id}` });
    node.links.forEach((target) => {
      if (positions.has(target)) {
        edges.push({ from: node.id, to: target, key: `${node.id}-${target}` });
      }
    });
  });

  const pointFor = (id: string) =>
    id === 'core' ? CORE : (positions.get(id) ?? CORE);

  const addMemory = () => {
    if (allAdded) return;
    const next = EXTRA_MEMORIES[addedCount];
    setAddedCount((count) => count + 1);
    setSelectedId(next.id);
    setHoveredId(null);
  };

  const reset = () => {
    setAddedCount(0);
    setSelectedId(INITIAL_NODES[0].id);
    setHoveredId(null);
  };

  return (
    <div
      ref={rootRef}
      className={`grid min-w-0 border border-ink bg-paper text-ink lg:grid-cols-12 ${className}`}
    >
      <div className="min-w-0 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 px-5 py-3 md:px-7">
          <p className="font-kicker text-[11px] uppercase tracking-[0.18em] text-ink/60">
            <span className="text-signal">Sample demo</span>
            <span className="mx-2 text-ink/30">/</span>
            Agent memory
          </p>
          <p className="font-kicker text-[11px] uppercase tracking-[0.14em] text-ink/45">
            {nodes.length} sample memories
          </p>
        </div>

        <svg
          viewBox="0 0 480 420"
          className="block h-auto w-full"
          role="group"
          aria-label="Graph of sample agent memories connected to a central memory core"
        >
          {edges.map((edge) => {
            const a = pointFor(edge.from);
            const b = pointFor(edge.to);
            const highlighted = edge.from === activeId || edge.to === activeId;
            return (
              <line
                key={edge.key}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={highlighted ? '#ff6a13' : 'rgba(17,17,17,0.22)'}
                strokeWidth={highlighted ? 1.6 : 1}
              />
            );
          })}

          {/* Core */}
          <circle cx={CORE.x} cy={CORE.y} r={34} fill="#111111" />
          <circle
            cx={CORE.x}
            cy={CORE.y}
            r={44}
            fill="none"
            stroke="rgba(17,17,17,0.25)"
            strokeDasharray="3 4"
          />
          <text
            x={CORE.x}
            y={CORE.y - 2}
            textAnchor="middle"
            fill="#f7f7f5"
            fontSize="11"
            fontFamily="'IBM Plex Mono', monospace"
            letterSpacing="1"
          >
            AGENT
          </text>
          <text
            x={CORE.x}
            y={CORE.y + 13}
            textAnchor="middle"
            fill="#ff6a13"
            fontSize="11"
            fontFamily="'IBM Plex Mono', monospace"
            letterSpacing="1"
          >
            MEMORY
          </text>

          {nodes.map((node) => {
            const p = positions.get(node.id) ?? { x: node.x, y: node.y };
            const isActive = node.id === activeId;
            const isNew = EXTRA_MEMORIES.some((extra) => extra.id === node.id);
            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-label={`Sample memory: ${node.label}, ${node.type}`}
                aria-pressed={selectedId === node.id}
                className="cursor-pointer outline-none"
                onMouseEnter={() => setHoveredId(node.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => setSelectedId(node.id)}
                onFocus={() => setHoveredId(node.id)}
                onBlur={() => setHoveredId(null)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setSelectedId(node.id);
                  }
                }}
              >
                <motion.circle
                  cx={p.x}
                  cy={p.y}
                  initial={isNew && !reduce ? { r: 0, opacity: 0 } : false}
                  animate={{ r: isActive ? 17 : 13, opacity: 1 }}
                  transition={{ duration: reduce ? 0 : 0.45, type: 'spring', bounce: 0.35 }}
                  fill={isActive ? '#ff6a13' : '#f7f7f5'}
                  stroke="#111111"
                  strokeWidth={isActive ? 2 : 1.4}
                />
                <circle cx={p.x} cy={p.y} r={3.5} fill={isActive ? '#111111' : TYPE_DOT[node.type]} />
                <text
                  x={p.x}
                  y={p.y + 32}
                  textAnchor="middle"
                  fill={isActive ? '#111111' : 'rgba(17,17,17,0.68)'}
                  fontSize="11.5"
                  fontWeight={isActive ? 700 : 500}
                  fontFamily="Manrope, system-ui, sans-serif"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-ink/15 px-5 py-3 md:px-7">
          <span className="flex items-center gap-2 font-kicker text-[10px] uppercase tracking-[0.14em] text-ink/55">
            <span className="h-2 w-2 bg-signal" aria-hidden />
            Preference or person
          </span>
          <span className="flex items-center gap-2 font-kicker text-[10px] uppercase tracking-[0.14em] text-ink/55">
            <span className="h-2 w-2 bg-ink" aria-hidden />
            Ticket, policy or fact
          </span>
          <span className="font-kicker text-[10px] uppercase tracking-[0.14em] text-ink/40">
            Sample memories only
          </span>
        </div>
      </div>

      <div className="flex min-w-0 flex-col border-t border-ink/15 lg:col-span-5 lg:border-l lg:border-t-0">
        <div className="px-5 py-6 md:px-7 md:py-7">
          <h3 className="font-display text-2xl font-bold leading-tight tracking-tight md:text-3xl">
            Agents that remember,{' '}
            <span className="font-serif font-normal italic text-signal">on purpose.</span>
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-ink/65">
            Useful memory is not everything ever said. It is the few facts, preferences and rules
            that make the next reply better, each one visible and editable by your team.
          </p>
        </div>

        <div className="mx-5 border border-ink md:mx-7" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.id}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="px-5 py-5"
            >
              <p className="flex items-center gap-2 font-kicker text-[11px] uppercase tracking-[0.18em] text-signal">
                <Brain className="h-4 w-4" aria-hidden />
                {active.type} / sample
              </p>
              <p className="mt-2 font-display text-xl font-bold tracking-tight">{active.label}</p>
              <p className="mt-2 min-h-[66px] text-sm leading-relaxed text-ink/70">
                {active.detail}
              </p>
              <dl className="mt-4 grid grid-cols-2 gap-px border border-ink/15 bg-ink/15 text-left">
                <div className="bg-paper px-3 py-2.5">
                  <dt className="font-kicker text-[9px] uppercase tracking-[0.16em] text-ink/45">
                    Scope
                  </dt>
                  <dd className="mt-0.5 text-[13px] font-medium">{active.scope}</dd>
                </div>
                <div className="bg-paper px-3 py-2.5">
                  <dt className="font-kicker text-[9px] uppercase tracking-[0.16em] text-ink/45">
                    Linked to
                  </dt>
                  <dd className="mt-0.5 text-[13px] font-medium">
                    Core{active.links.length > 0 ? ` plus ${active.links.length} more` : ''}
                  </dd>
                </div>
              </dl>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex flex-wrap gap-2 px-5 pt-5 md:px-7" role="group" aria-label="All sample memories">
          {nodes.map((node) => (
            <button
              key={node.id}
              type="button"
              aria-pressed={selectedId === node.id}
              onClick={() => setSelectedId(node.id)}
              onMouseEnter={() => setHoveredId(node.id)}
              onMouseLeave={() => setHoveredId(null)}
              className={`border px-3 py-1.5 text-[12px] transition-colors ${
                node.id === activeId
                  ? 'border-ink bg-ink text-paper'
                  : 'border-ink/30 text-ink/70 hover:border-signal hover:text-signal'
              }`}
            >
              {node.label}
            </button>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-3 px-5 py-6 md:px-7">
          <button
            type="button"
            onClick={addMemory}
            disabled={allAdded}
            className="inline-flex items-center gap-2 border border-signal bg-signal px-5 py-3 font-kicker text-[12px] font-medium uppercase tracking-[0.12em] text-ink transition-opacity disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Plus className="h-4 w-4" aria-hidden />
            {allAdded ? 'All sample memories added' : 'Add a memory'}
          </button>
          {addedCount > 0 && (
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-2 border border-ink/30 px-4 py-3 font-kicker text-[12px] uppercase tracking-[0.12em] text-ink/75 transition-colors hover:border-signal hover:text-signal"
            >
              <RotateCcw className="h-4 w-4" aria-hidden />
              Reset
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

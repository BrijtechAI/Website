import React, { useRef } from 'react';
import { motion, useReducedMotion, useSpring } from 'framer-motion';

/** Bento grid of agent capabilities (21st.dev "bento" pattern):
 *  hairline cells, hover tilt + a restrained signal spotlight, mono log
 *  details instead of stock imagery. No invented metrics. */
function Cell({
  className = '', dark = false, children, delay = 0,
}: {
  className?: string; dark?: boolean; children: React.ReactNode; delay?: number;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const rx = useSpring(0, { stiffness: 160, damping: 18 });
  const ry = useSpring(0, { stiffness: 160, damping: 18 });

  const onMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ref.current.style.setProperty('--spot-x', `${px * 100}%`);
    ref.current.style.setProperty('--spot-y', `${py * 100}%`);
    if (!reduce) {
      ry.set((px - 0.5) * 5);
      rx.set(-(py - 0.5) * 5);
    }
  };
  const onLeave = () => { rx.set(0); ry.set(0); };

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      style={{ perspective: 1000 }}
    >
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
        className={`group relative h-full overflow-hidden border border-ink px-7 py-8 ${dark ? 'bg-ink text-paper' : 'bg-paper text-ink'}`}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(420px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(255,106,19,0.13), transparent 65%)',
          }}
        />
        <div className="relative z-10 flex h-full flex-col">{children}</div>
      </motion.div>
    </motion.div>
  );
}

function Tag({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`font-kicker text-[11px] uppercase tracking-[0.18em] ${dark ? 'text-paper/55' : 'text-ink/55'}`}>
      <span className="text-signal">●</span>&nbsp;&nbsp;{children}
    </p>
  );
}

export default function BentoFeatures() {
  return (
    <div className="grid gap-5 md:grid-cols-4">
      {/* Lead follow-up — wide, with live-feeling log */}
      <Cell className="md:col-span-2 md:row-span-2" dark>
        <Tag dark>Lead follow-up</Tag>
        <h3 className="mt-5 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-5xl">
          Answered in<br />
          <span className="font-serif font-normal normal-case italic tracking-normal text-signal">minutes,</span> not days.
        </h3>
        <p className="mt-4 max-w-md leading-relaxed text-paper/70">
          Every enquiry qualified, answered in your tone and booked into your calendar — while your team does the work only humans should.
        </p>
        <div className="mt-auto pt-10 font-kicker text-[12.5px] leading-loose text-paper/65">
          <p><span className="text-signal">09:02</span> lead.received → qualify(budget, timeline)</p>
          <p><span className="text-signal">09:03</span> crm.create + owner.assign</p>
          <p><span className="text-signal">09:04</span> reply.draft → approval.requested</p>
          <p><span className="text-signal">09:05</span> sent · booked · logged ✓</p>
        </div>
      </Cell>

      {/* Support copilot */}
      <Cell className="md:col-span-2" delay={0.06}>
        <Tag>Support copilot</Tag>
        <h3 className="mt-4 font-display text-3xl font-extrabold uppercase tracking-tight">
          Drafts first, <span className="font-serif font-normal normal-case italic tracking-normal text-signal">humans send.</span>
        </h3>
        <p className="mt-3 leading-relaxed text-ink/70">
          Grounded in your docs and past tickets. Anything uncertain is escalated, never guessed.
        </p>
        <div className="mt-6 flex flex-wrap gap-2 font-kicker text-[11px] uppercase tracking-[0.12em]">
          {['Your docs', 'Your tone', 'Escalation rules'].map((c) => (
            <span key={c} className="border border-ink/25 px-3 py-1.5">{c}</span>
          ))}
        </div>
      </Cell>

      {/* Document processing */}
      <Cell delay={0.1}>
        <Tag>Documents</Tag>
        <h3 className="mt-4 font-display text-2xl font-extrabold uppercase leading-tight tracking-tight">
          Invoices in,<br />
          <span className="font-serif font-normal normal-case italic tracking-normal text-signal">data out.</span>
        </h3>
        <div aria-hidden className="mt-6 space-y-2">
          {[92, 68, 80, 44].map((w, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className={`h-2 w-2 ${i === 3 ? 'bg-signal' : 'bg-ink'}`} />
              <span className="h-[3px] bg-ink/25" style={{ width: `${w}%` }} />
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm leading-relaxed text-ink/70">Extracted, checked against your rules, filed where it belongs.</p>
      </Cell>

      {/* WhatsApp + CRM */}
      <Cell delay={0.14}>
        <Tag>WhatsApp + CRM</Tag>
        <h3 className="mt-4 font-display text-2xl font-extrabold uppercase leading-tight tracking-tight">
          Chats become<br />
          <span className="font-serif font-normal normal-case italic tracking-normal text-signal">records.</span>
        </h3>
        <div aria-hidden className="mt-6 font-kicker text-[12px] leading-loose text-ink/65">
          <p>“Send me the quote”</p>
          <p className="text-signal">→ crm.note + quote.draft</p>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-ink/70">No copy-pasting between chat threads and spreadsheets.</p>
      </Cell>

      {/* Guardrails — wide */}
      <Cell className="md:col-span-2" delay={0.08}>
        <Tag>Guardrails</Tag>
        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          <div>
            <h3 className="font-display text-3xl font-extrabold uppercase tracking-tight">
              Approval <span className="font-serif font-normal normal-case italic tracking-normal text-signal">built in.</span>
            </h3>
            <p className="mt-3 leading-relaxed text-ink/70">
              Customer-facing actions wait for a human tap. Every run is logged and replayable.
            </p>
          </div>
          <ul className="space-y-2.5 font-kicker text-[12px] uppercase tracking-[0.1em] text-ink/75">
            {['Human approval', 'Audit log', 'Your data, your tools', 'Kill switch'].map((g) => (
              <li key={g} className="flex items-center justify-between border-b border-ink/12 pb-2.5">
                {g}<span className="text-signal">on</span>
              </li>
            ))}
          </ul>
        </div>
      </Cell>

      {/* Internal ops */}
      <Cell className="md:col-span-2" dark delay={0.12}>
        <Tag dark>Internal ops</Tag>
        <h3 className="mt-4 font-display text-3xl font-extrabold uppercase tracking-tight">
          Reports that <span className="font-serif font-normal normal-case italic tracking-normal text-signal">write themselves.</span>
        </h3>
        <p className="mt-3 max-w-lg leading-relaxed text-paper/70">
          Weekly numbers pulled from your systems, summarised in plain language, delivered where your team already looks.
        </p>
        <p className="mt-6 font-kicker text-[12px] text-paper/55">
          mon 08:00 · report.compile → <span className="text-signal">delivered ✓</span>
        </p>
      </Cell>
    </div>
  );
}

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight, CalendarDays, CreditCard, Database, FileText, Inbox,
  MessagesSquare, Plug, Sheet,
} from 'lucide-react';

/* "Pick a project" workbench: choose a build, the tools it needs lift off
   the bench into a kit dock. Original adaptation of a knolling-hero mechanic. */
const TOOLS = [
  { id: 'crm', label: 'CRM', icon: Database },
  { id: 'inbox', label: 'Inbox', icon: Inbox },
  { id: 'calendar', label: 'Calendar', icon: CalendarDays },
  { id: 'docs', label: 'Docs', icon: FileText },
  { id: 'billing', label: 'Billing', icon: CreditCard },
  { id: 'chat', label: 'Chat', icon: MessagesSquare },
  { id: 'sheets', label: 'Sheets', icon: Sheet },
  { id: 'api', label: 'Your API', icon: Plug },
];
const PROJECTS = [
  { id: 'leads', label: 'Lead engine', kit: ['crm', 'inbox', 'calendar', 'chat'], note: 'Qualify, reply and book in minutes — approval before anything sends.', price: 'Pilot from $8,000' },
  { id: 'support', label: 'Support copilot', kit: ['inbox', 'chat', 'docs', 'crm'], note: 'Grounded drafts from your help centre; your team approves and sends.', price: 'Pilot from $8,000' },
  { id: 'docops', label: 'Document ops', kit: ['docs', 'sheets', 'billing', 'api'], note: 'Extract, validate and file — invoices to IDs, straight into your systems.', price: 'Pilot from $8,000' },
  { id: 'product', label: 'Full product', kit: ['crm', 'inbox', 'calendar', 'docs', 'billing', 'chat', 'sheets', 'api'], note: 'Agent plus the software around it — design, build, cloud, launch.', price: 'Builds from $15,000' },
];

export default function ProjectWorkbench() {
  const reduce = useReducedMotion();
  const [project, setProject] = useState(PROJECTS[0]);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Pick a project type">
        {PROJECTS.map((p) => (
          <button key={p.id} type="button" role="tab" aria-selected={project.id === p.id} onClick={() => setProject(p)}
            className={`border px-5 py-3 font-kicker text-[12px] uppercase tracking-[0.12em] transition-colors ${project.id === p.id ? 'border-ink bg-ink text-paper' : 'border-ink/35 bg-paper text-ink hover:border-ink'}`}>
            {p.label}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label="Tool bench">
        {TOOLS.map((t) => {
          const inKit = project.kit.includes(t.id);
          const Icon = t.icon;
          return (
            <motion.div key={t.id}
              animate={reduce ? undefined : { y: inKit ? -14 : 0, rotate: inKit ? -1.5 : 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              className={`border px-5 py-7 text-center transition-colors duration-300 ${inKit ? 'border-ink bg-ink text-paper shadow-[8px_8px_0_#ff6a13]' : 'border-ink/20 bg-paper text-ink/45'}`}>
              <Icon className={`mx-auto h-8 w-8 ${inKit ? 'text-signal' : ''}`} />
              <p className="mt-3 font-kicker text-[12px] uppercase tracking-[0.14em]">{t.label}</p>
              <p className="mt-1 font-kicker text-[10px] uppercase tracking-[0.14em] text-signal">{inKit ? 'in the kit' : 'on the bench'}</p>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-5 border border-ink bg-paper px-6 py-5">
        <AnimatePresence mode="wait">
          <motion.div key={project.id} initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0 }} transition={{ duration: 0.25 }}>
            <p className="font-display text-2xl font-extrabold tracking-tight">{project.label} <span className="font-serif font-normal italic text-signal">kit</span>
              <span className="ml-3 align-middle font-kicker text-[11px] uppercase tracking-[0.14em] text-ink/55">{project.price}</span></p>
            <p className="mt-1 max-w-xl text-ink/70">{project.note}</p>
            <p className="mt-2 font-kicker text-[11px] uppercase tracking-[0.12em] text-ink/50">
              {project.kit.map((id) => TOOLS.find((t) => t.id === id)?.label).join(' · ')}
            </p>
          </motion.div>
        </AnimatePresence>
        <Link to="/contact" data-cursor="Start" className="group inline-flex items-center gap-2 bg-signal px-7 py-4 font-kicker text-[13px] font-medium uppercase tracking-[0.12em] text-ink">
          Build this kit <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </div>
  );
}

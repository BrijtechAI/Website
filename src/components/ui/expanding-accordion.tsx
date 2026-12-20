import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

/** Expanding panels (21st.dev interactive image accordion, typographic
 *  edition, no stock imagery): vertical console-style strips that expand
 *  on hover/click/tap. Mobile: tap to expand, one open at a time. */
const PANELS = [
  { n: '01', title: 'AI Agents', serif: 'that act', dark: true, body: 'Lead follow up, support copilots and ops agents with human approval and full audit logs.', log: '$ agent deploy --approval human', price: 'Quoted after free audit' },
  { n: '02', title: 'Automation', serif: 'end to end', dark: false, body: 'WhatsApp, CRM, billing and internal tools wired into workflows that run themselves.', log: '$ workflow map --pilot fixed scope', price: 'Quoted after free audit' },
  { n: '03', title: 'Custom Software', serif: 'built to last', dark: false, body: 'Platforms and portals in React, Node and Python, boring reliability, sharp UX.', log: '$ platform ship --ci green', price: 'Quoted after free audit' },
  { n: '04', title: 'Web & Mobile', serif: 'people keep', dark: true, body: 'Next.js web apps and React Native / Flutter apps, designed and shipped by one team.', log: '$ app publish --stores both', price: 'Quoted after free audit' },
  { n: '05', title: 'Cloud & Data', serif: 'without drama', dark: false, body: 'AWS/Azure/GCP, Kubernetes, CI/CD, plus dashboards that turn data into decisions.', log: '$ infra apply --cost readable', price: 'Quoted after free audit' },
] as const;

export default function ExpandingAccordion() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(0);

  return (
    <div className="flex flex-col gap-2 md:h-[540px] md:flex-row" role="list" aria-label="Services">
      {PANELS.map((p, i) => {
        const isOpen = open === i;
        return (
          <motion.article key={p.n} role="listitem"
            animate={{ flexGrow: isOpen ? 4.2 : 1 }}
            transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 210, damping: 30 }}
            onMouseEnter={() => setOpen(i)}
            className={`grain ${p.dark ? 'grain-dark bg-ink text-paper' : 'bg-paper text-ink'} relative min-w-0 flex-1 overflow-hidden border border-ink`}>
            <button type="button" onClick={() => setOpen(i)} aria-expanded={isOpen}
              aria-label={`${p.title}, ${isOpen ? 'expanded' : 'expand'}`}
              className="absolute inset-0 z-20 h-full w-full cursor-pointer text-left">
              <span className="sr-only">{p.title}</span>
            </button>
            <div className="relative z-10 flex h-full flex-col justify-between px-6 py-7 md:px-7">
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-kicker text-sm text-signal">/{p.n}</span>
                <span className={`text-right font-kicker text-[10px] uppercase leading-snug tracking-[0.1em] ${p.dark ? 'text-paper/55' : 'text-ink/55'} ${isOpen ? '' : 'hidden lg:block'}`}>{p.price}</span>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className={`font-display font-extrabold uppercase leading-[0.98] tracking-tight transition-all duration-300 ${isOpen ? 'text-4xl md:text-5xl' : 'text-[1.2rem] md:text-[clamp(1.05rem,1.55vw,1.4rem)]'}`}>
                  {p.title}
                  {isOpen && <> <span className="font-serif font-normal normal-case italic tracking-normal text-signal">{p.serif}</span></>}
                </h3>
                <motion.div
                  animate={{ opacity: isOpen ? 1 : 0, y: isOpen ? 0 : 14 }}
                  transition={{ duration: reduce ? 0 : 0.35, delay: isOpen && !reduce ? 0.12 : 0 }}
                  className={isOpen ? 'pointer-events-auto' : 'pointer-events-none h-0 overflow-hidden md:h-auto'}>
                  <p className={`mt-4 max-w-sm leading-relaxed ${p.dark ? 'text-paper/72' : 'text-ink/72'}`}>{p.body}</p>
                  <p className={`mt-5 border-t pt-4 font-kicker text-[12px] ${p.dark ? 'border-paper/15 text-paper/55' : 'border-ink/15 text-ink/55'}`}>
                    {p.log}<span className="ml-2 text-signal">▸ ok</span>
                  </p>
                  <Link to="/contact"
                    className="group relative z-30 mt-6 inline-flex items-center gap-2 font-kicker text-[12px] uppercase tracking-[0.14em] text-signal">
                    Start here <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </motion.div>
              </div>
              {!isOpen && (
                <span aria-hidden className={`hidden font-kicker text-[11px] uppercase tracking-[0.2em] md:block ${p.dark ? 'text-paper/45' : 'text-ink/45'}`}
                  style={{ writingMode: 'vertical-rl' }}>
                  Hover to expand
                </span>
              )}
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}

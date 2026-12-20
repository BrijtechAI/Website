import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Integrations wall: individually typeset tool names (not logos, not
 * partner claims) — tools we integrate with in client stacks.
 */
const TOOLS: { name: string; style: string }[] = [
  { name: 'WhatsApp', style: 'font-display font-extrabold' },
  { name: 'HubSpot', style: 'font-serif italic' },
  { name: 'Slack', style: 'font-display font-bold tracking-tight' },
  { name: 'Salesforce', style: 'font-kicker uppercase tracking-[0.14em] text-[0.72em]' },
  { name: 'Gmail', style: 'font-serif' },
  { name: 'Notion', style: 'font-display font-extrabold tracking-tight' },
  { name: 'Stripe', style: 'font-display font-bold italic' },
  { name: 'Sheets', style: 'font-kicker uppercase tracking-[0.14em] text-[0.72em]' },
  { name: 'Calendly', style: 'font-serif italic' },
  { name: 'Zapier', style: 'font-display font-extrabold' },
  { name: 'n8n', style: 'font-kicker font-bold' },
  { name: 'Airtable', style: 'font-display font-bold tracking-tight' },
  { name: 'Shopify', style: 'font-serif' },
  { name: 'Zendesk', style: 'font-display font-extrabold tracking-tight' },
  { name: 'AWS', style: 'font-kicker uppercase tracking-[0.2em] text-[0.72em]' },
  { name: 'OpenAI', style: 'font-display font-bold' },
];

export default function IntegrationsWall() {
  const reduce = useReducedMotion();
  return (
    <div>
      <div className="grid grid-cols-2 border border-ink sm:grid-cols-4">
        {TOOLS.map((t, i) => (
          <motion.div key={t.name}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45, delay: (i % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
            data-cursor="Integrate"
            className={`group flex h-24 items-center justify-center px-4 text-center text-2xl text-ink/45 transition-colors duration-300 hover:bg-ink hover:text-paper md:h-28 md:text-[1.7rem] ${
              i % 4 !== 3 ? 'sm:border-r sm:border-ink/15' : ''
            } ${i % 2 === 0 ? 'border-r border-ink/15 sm:border-r' : ''} ${i < 12 ? 'border-b border-ink/15' : ''}`}>
            <span className={`${t.style} transition-transform duration-300 group-hover:-translate-y-0.5`}>
              {t.name}<span className="text-signal opacity-0 transition-opacity group-hover:opacity-100">.</span>
            </span>
          </motion.div>
        ))}
      </div>
      <p className="mt-4 font-kicker text-[11px] uppercase tracking-[0.16em] text-ink/50">
        Works with your stack — integrations we build, not partnerships we claim. Don’t see your tool? If it has an API, it connects.
      </p>
    </div>
  );
}

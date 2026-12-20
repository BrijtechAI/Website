import { motion, useReducedMotion } from 'framer-motion';

/** Filter tabs with a sliding layoutId pill (21st.dev tabs pattern). */
export default function FilterTabs({
  tabs, value, onChange, idPrefix = 'filter', dark = false,
}: {
  tabs: string[]; value: string; onChange: (t: string) => void; idPrefix?: string; dark?: boolean;
}) {
  const reduce = useReducedMotion();
  return (
    <div role="tablist" aria-label="Filter" className="flex flex-wrap gap-2">
      {tabs.map((t) => {
        const active = t === value;
        return (
          <button key={t} role="tab" aria-selected={active} type="button" onClick={() => onChange(t)}
            className={`relative px-4 py-2.5 font-kicker text-[12px] uppercase tracking-[0.12em] transition-colors ${
              active ? 'text-paper' : dark ? 'text-paper/70 hover:text-signal' : 'text-ink/70 hover:text-signal'
            }`}>
            {active && (
              <motion.span layoutId={`${idPrefix}-pill`} aria-hidden
                transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 34 }}
                className="absolute inset-0 bg-ink" />
            )}
            <span className="relative z-10">{t}</span>
          </button>
        );
      })}
    </div>
  );
}

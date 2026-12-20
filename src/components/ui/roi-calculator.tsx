import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

/**
 * ROI calculator: hours/week × people × hourly cost → estimated annual
 * cost of the manual workflow and the share an agent could take on.
 * Clearly labelled an estimate — no promised savings.
 */
export default function RoiCalculator({ compact = false }: { compact?: boolean }) {
  const [hours, setHours] = useState(10);
  const [people, setPeople] = useState(3);
  const [rate, setRate] = useState(35);
  const [share, setShare] = useState(60);

  const { annual, automatable, pilotMonths } = useMemo(() => {
    const annualCost = hours * people * rate * 52;
    const auto = Math.round(annualCost * (share / 100));
    return {
      annual: annualCost,
      automatable: auto,
      pilotMonths: auto > 0 ? Math.max(1, Math.round((8000 / auto) * 12)) : 0,
    };
  }, [hours, people, rate, share]);

  const money = (v: number) => '$' + Math.round(v).toLocaleString('en-US');

  const Slider = ({
    label, value, set, min, max, step = 1, format,
  }: {
    label: string; value: number; set: (v: number) => void; min: number; max: number; step?: number;
    format: (v: number) => string;
  }) => (
    <label className="block">
      <span className="flex items-baseline justify-between gap-4">
        <span className="font-kicker text-[11px] uppercase tracking-[0.16em] text-ink/60">{label}</span>
        <span className="font-display text-2xl font-extrabold tracking-tight">{format(value)}</span>
      </span>
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={(e) => set(Number(e.target.value))}
        aria-label={label}
        className="mt-3 w-full accent-[#ff6a13]" />
    </label>
  );

  return (
    <div className="grid border border-ink lg:grid-cols-2">
      <div className="space-y-7 bg-paper px-6 py-8 md:px-10 md:py-10">
        <Slider label="Hours per person / week on this workflow" value={hours} set={setHours} min={1} max={40} format={(v) => `${v}h`} />
        <Slider label="People doing it" value={people} set={setPeople} min={1} max={50} format={(v) => `${v}`} />
        <Slider label="Loaded hourly cost" value={rate} set={setRate} min={10} max={200} step={5} format={(v) => `$${v}`} />
        <Slider label="Share an agent could take on" value={share} set={setShare} min={10} max={90} step={5} format={(v) => `${v}%`} />
        {!compact && (
          <p className="text-sm leading-relaxed text-ink/60">
            Drag the sliders to your real numbers. The estimate assumes 52 working weeks and
            that the automatable share is genuinely repetitive — we validate both on a call
            before quoting anything.
          </p>
        )}
      </div>
      <div className="grain grain-dark relative overflow-hidden bg-ink px-6 py-8 text-paper md:px-10 md:py-10">
        <div className="relative z-10">
          <p className="font-kicker text-[11px] uppercase tracking-[0.18em] text-paper/55">Estimated annual cost of doing it by hand</p>
          <p className="mt-2 font-display text-5xl font-extrabold tracking-tight md:text-6xl">{money(annual)}</p>
          <div className="mt-8 grid grid-cols-2 gap-6 border-t border-paper/15 pt-7">
            <div>
              <p className="font-kicker text-[11px] uppercase tracking-[0.16em] text-signal">Agent could take on</p>
              <p className="mt-1.5 font-display text-3xl font-extrabold tracking-tight">{money(automatable)}<span className="text-base font-bold text-paper/60">/yr</span></p>
            </div>
            <div>
              <p className="font-kicker text-[11px] uppercase tracking-[0.16em] text-signal">$8k pilot pays back in</p>
              <p className="mt-1.5 font-display text-3xl font-extrabold tracking-tight">~{pilotMonths} mo</p>
            </div>
          </div>
          <Link to={`/contact?message=${encodeURIComponent(`ROI estimate: ${hours}h/week × ${people} people at $${rate}/h — about ${money(automatable)}/yr automatable. We would like to scope a pilot.`)}`}
            data-cursor="Scope it"
            className="group mt-9 inline-flex items-center gap-2 bg-signal px-7 py-4 font-kicker text-[13px] font-medium uppercase tracking-[0.12em] text-ink">
            Scope my pilot <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <p className="mt-5 font-kicker text-[11px] uppercase tracking-[0.14em] text-paper/45">
            Estimate only — not a quote or a savings guarantee
          </p>
        </div>
      </div>
    </div>
  );
}

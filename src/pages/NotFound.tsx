import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Search } from 'lucide-react';
import { LogoMark } from '../components/Logo/Logo';
import { Kicker } from '../components/ui/page-hero';

const LINKS: [string, string][] = [
  ['Home', '/'], ['Services', '/services'], ['AI Agents', '/services/ai-agents'],
  ['Pricing', '/pricing'], ['Work', '/work'], ['Blog', '/blog'], ['Contact', '/contact'],
];

const NotFound: React.FC = () => {
  const reduce = useReducedMotion();
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const needle = q.trim().toLowerCase();
    const hit = LINKS.find(([label]) => label.toLowerCase().includes(needle));
    navigate(hit ? hit[1] : '/services');
  };
  return (
    <section className="grain grain-dark relative overflow-hidden bg-ink text-paper">
      <div className="relative z-10 mx-auto flex min-h-[78vh] max-w-[1440px] flex-col items-start justify-center px-5 py-20 md:px-10">
        <motion.div
          initial={reduce ? false : { rotate: -30, scale: 0.8, opacity: 0 }}
          animate={{ rotate: 0, scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 120, damping: 15 }}>
          <LogoMark variant="paper" size={96} animate="idle" title="BrijTech aperture mark" />
        </motion.div>
        <Kicker n="404" dark>Page not found</Kicker>
        <h1 className="mt-5 font-display text-[clamp(3rem,9vw,7.5rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.04em]">
          The aperture<br />
          <span className="font-serif font-normal normal-case italic tracking-normal text-signal">found nothing.</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/75">
          This page does not exist — or it moved while the agent was reorganising.
          Search for what you wanted, or take a known-good path below.
        </p>
        <form onSubmit={submit} className="mt-9 flex w-full max-w-xl border border-paper/30 focus-within:border-signal">
          <label className="sr-only" htmlFor="nf-search">Search the site</label>
          <input id="nf-search" value={q} onChange={(e) => setQ(e.target.value)}
            placeholder="Try “pricing”, “agents”, “blog”…"
            className="min-w-0 flex-1 bg-transparent px-5 py-4 text-paper placeholder:text-paper/40 focus:outline-none" />
          <button type="submit" className="inline-flex shrink-0 items-center gap-2 bg-signal px-6 py-4 font-kicker text-[12px] font-medium uppercase tracking-[0.12em] text-ink">
            <Search className="h-4 w-4" /> Search
          </button>
        </form>
        <nav aria-label="Popular pages" className="mt-12 w-full max-w-3xl border-t border-paper/20">
          {LINKS.map(([label, to], i) => (
            <Link key={to} to={to} data-cursor="Go"
              className="group flex items-baseline justify-between border-b border-paper/15 py-3.5 transition-colors hover:text-signal">
              <span className="font-display text-2xl font-bold tracking-tight">{label}</span>
              <span className="flex items-center gap-3 font-kicker text-xs text-signal">
                0{i + 1} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
};
export default NotFound;

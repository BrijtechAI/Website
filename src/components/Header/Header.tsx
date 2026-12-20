import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Logo } from '../Logo/Logo';

const LINKS = [
  ['Services', '/services'], ['Work', '/portfolio'], ['About', '/about'],
  ['Blog', '/blog'], ['Careers', '/careers'],
] as const;

const Header: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 });
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-colors ${scrolled || open ? 'border-ink/15 bg-paper/95 backdrop-blur' : 'border-transparent bg-paper/80 backdrop-blur-sm'}`}>
      {!reduce && (
        <motion.div style={{ scaleX: progress }} aria-hidden
          className="absolute inset-x-0 top-0 h-[3px] origin-left bg-signal" />
      )}
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:px-10">
        <Link to="/" className="flex items-center gap-3" aria-label="BrijTech home">
          <Logo size={30} animate="load" />
          <span className="hidden border-l border-ink/20 pl-3 font-kicker text-[10px] uppercase tracking-[0.18em] text-ink/60 xl:inline">Remote-first · Worldwide</span>
        </Link>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {LINKS.map(([label, to], i) => (
            <NavLink key={to} to={to} className={({ isActive }) => `group relative font-kicker text-[12px] uppercase tracking-[0.14em] ${isActive ? 'text-signal' : 'text-ink'}`}>
              <span className="mr-1 text-ink/40">0{i + 1}</span>{label}
              <span className="absolute -bottom-1.5 left-0 h-[2px] w-full origin-left scale-x-0 bg-signal transition-transform duration-300 group-hover:scale-x-100" />
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link to="/contact" className="group hidden items-center gap-1.5 bg-ink px-5 py-2.5 font-kicker text-[12px] uppercase tracking-[0.12em] text-paper transition-colors hover:bg-signal hover:text-ink sm:inline-flex">
            Book a call <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <button onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} className="p-2 lg:hidden">
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-ink/10 lg:hidden" aria-label="Mobile">
            <div className="px-5 py-4">
              {[...LINKS, ['Contact', '/contact'] as const].map(([label, to], i) => (
                <Link key={to} to={to} className="flex items-baseline justify-between border-b border-ink/10 py-3.5 font-display text-3xl font-bold tracking-tight last:border-0">
                  {label}<span className="font-kicker text-xs text-signal">0{i + 1}</span>
                </Link>
              ))}
              <p className="py-3 font-kicker text-[11px] uppercase tracking-[0.14em] text-ink/60">Remote-first · Clients across time zones</p>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
export default Header;

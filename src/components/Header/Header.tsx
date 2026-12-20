import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { Logo } from '../Logo/Logo';

const LINKS = [
  ['Showcase', '/showcase'], ['Work', '/work'], ['Pricing', '/pricing'], ['About', '/about'],
  ['Blog', '/blog'], ['Careers', '/careers'],
] as const;
const SERVICE_LINKS = [
  ['AI Agents', '/services/ai-agents'], ['Automation', '/services/automation'],
  ['Custom Software', '/services/custom-software'], ['Web & Mobile', '/services/web-mobile-apps'],
  ['Cloud & DevOps', '/services/cloud-devops'], ['UI/UX & Data', '/services/ui-ux-data'],
  ['All services', '/services'],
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
          <span className="hidden border-l border-ink/20 pl-3 font-kicker text-[10px] uppercase tracking-[0.18em] text-ink/60 xl:inline">Remote first · Worldwide</span>
        </Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          <div className="group relative">
            <NavLink to="/services" className={({ isActive }) => `flex items-center gap-1 font-kicker text-[12px] uppercase tracking-[0.14em] ${isActive || pathname.startsWith('/services/') ? 'text-signal' : 'text-ink'}`}>
              <span className="mr-1 text-ink/40">01</span>Services
              <ChevronDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-180" />
            </NavLink>
            <div className="invisible absolute left-0 top-full z-50 w-64 translate-y-2 border border-ink bg-paper opacity-0 shadow-[8px_8px_0_#ff6a13] transition-all duration-200 group-hover:visible group-hover:translate-y-3 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-3 group-focus-within:opacity-100">
              {SERVICE_LINKS.map(([label, to]) => (
                <Link key={to} to={to} className="flex items-center justify-between border-b border-ink/10 px-5 py-3 text-[15px] font-medium last:border-0 hover:bg-ink hover:text-paper">
                  {label}<ArrowUpRight className="h-3.5 w-3.5 text-signal" />
                </Link>
              ))}
            </div>
          </div>
          {LINKS.map(([label, to], i) => (
            <NavLink key={to} to={to} className={({ isActive }) => `group relative font-kicker text-[12px] uppercase tracking-[0.14em] ${isActive ? 'text-signal' : 'text-ink'}`}>
              <span className="mr-1 text-ink/40">0{i + 2}</span>{label}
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
              {[['Services', '/services'] as const, ...LINKS, ['Contact', '/contact'] as const].map(([label, to], i) => (
                <Link key={to} to={to} className="flex items-baseline justify-between border-b border-ink/10 py-3.5 font-display text-3xl font-bold tracking-tight last:border-0">
                  {label}<span className="font-kicker text-xs text-signal">0{i + 1}</span>
                </Link>
              ))}
              <p className="py-3 font-kicker text-[11px] uppercase tracking-[0.14em] text-ink/60">Remote first · Clients across time zones</p>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
export default Header;

import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, Briefcase, CalendarCheck, Home, Layers, Mail } from 'lucide-react';

const ITEMS = [
  { label: 'Home', to: '/', icon: Home },
  { label: 'Services', to: '/services', icon: Layers },
  { label: 'Work', to: '/portfolio', icon: Briefcase },
  { label: 'Book a call', to: '/contact', icon: CalendarCheck },
  { label: 'Email', href: 'mailto:support@brijtech.in', icon: Mail },
] as const;

/** Floating dock (21st.dev dock pattern): bottom-center quick nav with
 *  macOS-style magnification. Desktop only (chat widget owns bottom-right,
 *  dock is centered and clear of it); hidden on small screens. */
export default function DockNav() {
  const reduce = useReducedMotion();
  const { pathname } = useLocation();
  const [hover, setHover] = useState<number | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const on = () => {
      const footer = document.querySelector('footer');
      const nearFooter = footer ? footer.getBoundingClientRect().top < window.innerHeight * 0.55 : false;
      setVisible(window.scrollY > 650 && !nearFooter);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const ref = useRef<HTMLElement>(null);

  const scaleFor = (i: number) => {
    if (reduce || hover === null) return 1;
    const d = Math.abs(i - hover);
    return d === 0 ? 1.45 : d === 1 ? 1.2 : 1;
  };

  return (
    <motion.nav ref={ref} aria-label="Quick navigation"
      initial={false}
      animate={{ y: visible ? 0 : 90, opacity: visible ? 1 : 0 }}
      transition={{ duration: reduce ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
      style={{ pointerEvents: visible ? 'auto' : 'none' }}
      onMouseLeave={() => setHover(null)}
      className="fixed bottom-5 left-1/2 z-40 hidden -translate-x-1/2 items-end gap-1 border border-ink bg-paper/90 px-2.5 py-2 shadow-[6px_6px_0_#111] backdrop-blur md:flex">
      {ITEMS.map((item, i) => {
        const Icon = item.icon;
        const isActive = 'to' in item && pathname === item.to;
        const inner = (
          <motion.span animate={{ scale: scaleFor(i), y: hover === i && !reduce ? -8 : 0 }}
            transition={{ type: 'spring', stiffness: 380, damping: 20 }}
            className={`relative flex h-11 w-11 items-center justify-center ${isActive ? 'bg-ink text-paper' : 'text-ink hover:bg-ink/5'}`}>
            <Icon className="h-5 w-5" />
            {isActive && <span className="absolute -bottom-1 h-1 w-1 rounded-full bg-signal" />}
            <span className={`pointer-events-none absolute -top-9 whitespace-nowrap bg-ink px-2 py-1 font-kicker text-[10px] uppercase tracking-[0.12em] text-paper transition-opacity ${hover === i ? 'opacity-100' : 'opacity-0'}`}>
              {item.label}
            </span>
          </motion.span>
        );
        return 'href' in item ? (
          <a key={item.label} href={item.href} aria-label={item.label} onMouseEnter={() => setHover(i)}>{inner}</a>
        ) : (
          <Link key={item.label} to={item.to} aria-label={item.label} aria-current={isActive ? 'page' : undefined} onMouseEnter={() => setHover(i)}>{inner}</Link>
        );
      })}
      <span aria-hidden className="mx-1 h-8 w-px bg-ink/20" />
      <button type="button" aria-label="Back to top"
        onMouseEnter={() => setHover(ITEMS.length)}
        onClick={() => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })}>
        <motion.span animate={{ scale: scaleFor(ITEMS.length), y: hover === ITEMS.length && !reduce ? -8 : 0 }}
          transition={{ type: 'spring', stiffness: 380, damping: 20 }}
          className="relative flex h-11 w-11 items-center justify-center bg-signal text-ink">
          <ArrowUp className="h-5 w-5" />
          <span className={`pointer-events-none absolute -top-9 whitespace-nowrap bg-ink px-2 py-1 font-kicker text-[10px] uppercase tracking-[0.12em] text-paper transition-opacity ${hover === ITEMS.length ? 'opacity-100' : 'opacity-0'}`}>Top</span>
        </motion.span>
      </button>
    </motion.nav>
  );
}

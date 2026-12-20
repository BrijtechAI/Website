import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Logo, LogoMark } from '../Logo/Logo';

const COLS: [string, [string, string][]][] = [
  ['Studio', [['About', '/about'], ['Work', '/portfolio'], ['Blog', '/blog'], ['Careers', '/careers']]],
  ['Services', [['AI Agents & Automation', '/services'], ['Custom Software', '/services'], ['Web & Mobile', '/services'], ['Cloud & DevOps', '/services']]],
  ['Legal', [['Privacy', '/privacy'], ['Terms', '/terms'], ['Cookies', '/cookies'], ['Security', '/security']]],
];
const SOCIALS: [string, string][] = [
  ['LinkedIn', 'https://www.linkedin.com/in/brijtech/'], ['GitHub', 'https://github.com/BrijtechAI'],
  ['X', 'https://x.com/BrijtechAI'], ['Instagram', 'https://www.instagram.com/brij.tech/'],
];

const Footer: React.FC = () => (
  <footer className="grain grain-dark relative overflow-hidden bg-ink text-paper">
    <div className="relative z-10 mx-auto max-w-[1440px] px-5 pt-16 md:px-10 md:pt-24">
      <div className="grid gap-12 border-b border-paper/15 pb-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Logo variant="paper" size={38} />
          <p className="mt-6 font-kicker text-[11px] uppercase tracking-[0.2em] text-signal">AI-first development studio</p>
          <p className="mt-5 max-w-md font-display text-3xl font-bold leading-[1.05] tracking-tight">
            One team.<br /><span className="font-serif font-normal italic text-signal">Working worldwide.</span>
          </p>
          <div className="mt-8 space-y-1.5 font-kicker text-[13px] text-paper/70">
            <p>Remote-first · Working worldwide</p>
            <p><a className="underline decoration-signal underline-offset-4 hover:text-signal" href="mailto:support@brijtech.in">support@brijtech.in</a></p>
            <p><a className="hover:text-signal" href="tel:+919782174123">+91 9782174123</a> · Reply within 1 business day</p>
          </div>
        </div>
        {COLS.map(([title, links]) => (
          <nav key={title} className="lg:col-span-2" aria-label={title}>
            <p className="font-kicker text-[11px] uppercase tracking-[0.2em] text-paper/50">{title}</p>
            <ul className="mt-5 space-y-3">
              {links.map(([label, to]) => (
                <li key={label}><Link to={to} className="text-[15px] font-medium text-paper/85 transition-colors hover:text-signal">{label}</Link></li>
              ))}
            </ul>
          </nav>
        ))}
        <div className="lg:col-span-1">
          <p className="font-kicker text-[11px] uppercase tracking-[0.2em] text-paper/50">Elsewhere</p>
          <ul className="mt-5 space-y-3">
            {SOCIALS.map(([label, href]) => (
              <li key={label}><a href={href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1 text-[15px] font-medium text-paper/85 hover:text-signal">{label}<ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" /></a></li>
            ))}
          </ul>
        </div>
      </div>
      <div aria-hidden className="flex select-none items-center gap-[2.5vw] whitespace-nowrap py-6 font-display text-[clamp(2.6rem,10vw,10rem)] font-extrabold leading-[0.85] tracking-[-0.05em] text-paper">
        <LogoMark variant="paper" size="clamp(2.6rem,10vw,10rem)" className="shrink-0" />
        <span>BRIJTECH<span className="text-signal">.</span></span>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-paper/15 py-6 font-kicker text-[11px] uppercase tracking-[0.14em] text-paper/50">
        <span>© {new Date().getFullYear()} BrijTech · Working worldwide</span>
        <span>AI agents · Automation · Custom software</span>
        <Link to="/contact" className="text-signal hover:underline">Start a project →</Link>
      </div>
    </div>
  </footer>
);
export default Footer;

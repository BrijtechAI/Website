import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { Logo, LogoMark } from '../Logo/Logo';
import VelocityMarquee from '../ui/velocity-marquee';
import { COMPANY, LINKEDIN_URL, WHATSAPP_URL } from '../../data/company';

const COLS: [string, [string, string][]][] = [
  ['Studio', [['About', '/about'], ['Showcase', '/showcase'], ['Work', '/work'], ['Pricing', '/pricing'], ['Blog', '/blog'], ['Careers', '/careers']]],
  ['Services', [['AI Agents', '/services/ai-agents'], ['Automation', '/services/automation'], ['Custom Software', '/services/custom-software'], ['Web & Mobile', '/services/web-mobile-apps'], ['Cloud & DevOps', '/services/cloud-devops'], ['UI/UX & Data', '/services/ui-ux-data']]],
  ['Industries', [['SaaS', '/industries/saas'], ['Agencies', '/industries/agencies'], ['Real Estate', '/industries/real-estate'], ['Accounting', '/industries/accounting'], ['Ecommerce', '/industries/ecommerce'], ['Agent vs Chatbot', '/compare/ai-agent-vs-chatbot'], ['Agent vs Zapier', '/compare/custom-agent-vs-zapier']]],
  ['Legal', [['Privacy', '/privacy'], ['Terms', '/terms'], ['Cookies', '/cookies'], ['Security', '/security']]],
];
const SOCIALS: [string, string][] = [
  ['LinkedIn', LINKEDIN_URL],
  ['X', 'https://x.com/BrijtechAI'], ['Instagram', 'https://www.instagram.com/brij.tech/'],
  ['WhatsApp', WHATSAPP_URL], ['RSS', '/rss.xml'],
];

/** Footer with motion (21st.dev motion-footer pattern): velocity marquee
 *  CTA band, giant wordmark letters staggering up with scroll parallax,
 *  back-to-top. */
const Footer: React.FC = () => {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const wordY = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 70, 0]);
  const wordOpacity = useTransform(scrollYProgress, [0, 0.7], [reduce ? 1 : 0.25, 1]);

  return (
    <footer ref={ref} className="grain grain-dark relative overflow-hidden bg-ink text-paper">
      <Link to="/contact" aria-label="Start a project"
        className="relative z-10 block border-b border-paper/15 bg-signal py-3 text-ink transition-colors hover:bg-paper">
        <VelocityMarquee items={['Start a project', 'Book a free call', 'Automate the busywork', 'Fixed scope, quoted in writing']} />
      </Link>
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 pt-16 md:px-10 md:pt-24">
        <div className="grid gap-12 border-b border-paper/15 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Logo variant="paper" size={38} animate="hover" />
            <p className="mt-6 font-kicker text-[11px] uppercase tracking-[0.2em] text-signal">AI first development studio</p>
            <p className="mt-5 max-w-md font-display text-3xl font-bold leading-[1.05] tracking-tight">
              One team.<br /><span className="font-serif font-normal italic text-signal">Working worldwide.</span>
            </p>
            <div className="mt-8 space-y-1.5 font-kicker text-[13px] text-paper/70">
              <p>Remote first · Working worldwide</p>
              <p><a className="underline decoration-signal underline-offset-4 hover:text-signal" href="mailto:support@brijtech.in">support@brijtech.in</a></p>
              <p><a className="hover:text-signal" href="tel:+919782174123">+91 9782174123</a> · <a className="underline decoration-signal underline-offset-4 hover:text-signal" href={WHATSAPP_URL} target="_blank" rel="noreferrer">WhatsApp us</a></p>
              {COMPANY.legalEntityName && <p>{COMPANY.legalEntityName}{COMPANY.legalAddress ? `, ${COMPANY.legalAddress}` : ''}</p>}
            </div>
          </div>
          {COLS.map(([title, links]) => (
            <nav key={title} className="lg:col-span-2" aria-label={title}>
              <p className="font-kicker text-[11px] uppercase tracking-[0.2em] text-paper/65">{title}</p>
              <ul className="mt-5 space-y-3">
                {links.map(([label, to]) => (
                  <li key={label}>
                    <Link to={to} className="group relative text-[15px] font-medium text-paper/85 transition-colors hover:text-signal">
                      {label}
                      <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-signal transition-transform duration-300 group-hover:scale-x-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="lg:col-span-1">
            <p className="font-kicker text-[11px] uppercase tracking-[0.2em] text-paper/65">Elsewhere</p>
            <ul className="mt-5 space-y-3">
              {SOCIALS.map(([label, href]) => (
                <li key={label}><a href={href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1 text-[15px] font-medium text-paper/85 hover:text-signal">{label}<ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" /></a></li>
              ))}
            </ul>
          </div>
        </div>

        <motion.div aria-hidden style={{ y: wordY, opacity: wordOpacity }}
          className="flex select-none items-center gap-[2.5vw] whitespace-nowrap pb-4 pt-8 font-display text-[clamp(2.6rem,10vw,10rem)] font-extrabold leading-[1.05] tracking-[-0.05em] text-paper">
          <motion.span
            initial={reduce ? false : { rotate: -14, scale: 0.7, opacity: 0 }}
            whileInView={{ rotate: 0, scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ type: 'spring', stiffness: 160, damping: 16 }}
            className="shrink-0">
            <LogoMark variant="paper" size="clamp(2.6rem,10vw,10rem)" animate="idle" />
          </motion.span>
          <span className="-mb-[0.24em] flex overflow-hidden pb-[0.24em] pt-[0.06em]">
            {'brijtech'.split('').map((ch, i) => (
              <motion.span key={i} className={`inline-block ${ch === 'i' ? 'text-signal' : ''}`}
                initial={reduce ? false : { y: '70%', opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.7, delay: i * 0.055, ease: [0.22, 1, 0.36, 1] }}>
                {ch}
              </motion.span>
            ))}
            <motion.span className="inline-block text-signal"
              initial={reduce ? false : { y: '60%', scale: 0.4 }}
              whileInView={{ y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 14, delay: 0.5 }}>
              .
            </motion.span>
          </span>
        </motion.div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-paper/15 pb-28 pt-6 font-kicker text-[11px] uppercase tracking-[0.14em] text-paper/65 md:pb-24">
          <span>© {new Date().getFullYear()} {COMPANY.legalEntityName || 'BrijTech'} · Working worldwide</span>
          <span className="hidden md:inline">AI agents · Automation · Custom software</span>
          <span className="flex items-center gap-5">
            <button type="button" onClick={() => window.dispatchEvent(new Event('brijtech:open-cookie-settings'))} className="hover:text-signal">Cookie settings</button>
            <Link to="/contact" className="text-signal hover:underline">Start a project →</Link>
            <button type="button" aria-label="Back to top"
              onClick={() => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })}
              className="group inline-flex items-center gap-1.5 text-paper/70 hover:text-signal">
              Top <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
            </button>
          </span>
        </div>
      </div>
    </footer>
  );
};
export default Footer;

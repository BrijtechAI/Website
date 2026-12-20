import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { AlertCircle, ArrowUpRight, Calendar, CheckCircle, Clock, Globe, Mail, MessageCircle, Phone, Send } from 'lucide-react';
import { WHATSAPP_URL } from '../data/company';
import { trackEvent } from '../utils/analytics';
import CalendlyBooking from '../components/CalendlyBooking/CalendlyBooking';
import EmailService from '../services/emailService';
import PaperPlaneSuccess from '../components/ui/paper-plane-success';
import FaqAccordion from '../components/ui/faq-accordion';
import { Kicker, PageHero } from '../components/ui/page-hero';
import { LogoMark } from '../components/Logo/Logo';

const EASE = [0.22, 1, 0.36, 1] as const;
const inputCls = 'w-full border border-ink/30 bg-paper px-4 py-3.5 focus:border-signal disabled:opacity-60';
const labelCls = 'mb-2 block font-kicker text-[11px] uppercase tracking-[0.16em] text-ink/60';

const FAQS = [
  { q: 'How long does a typical project take?', a: 'Project timelines vary based on complexity and scope. Simple web applications typically take 4 to 8 weeks, while complex enterprise solutions may take 3 to 6 months. We provide detailed timelines during our initial consultation.' },
  { q: 'What is your development process?', a: 'We follow an agile methodology with regular client communication. Our process includes discovery, planning, design, development, testing, and deployment phases with continuous feedback loops.' },
  { q: 'Do you provide ongoing support and maintenance?', a: 'Yes, we offer comprehensive support and maintenance packages including bug fixes, security updates, performance optimization, and feature enhancements.' },
  { q: 'Can you work with our existing team?', a: 'Absolutely! We can integrate with your existing development team, provide consulting services, or work as an extended team to supplement your capabilities.' },
];

const Contact: React.FC = () => {
  const reduce = useReducedMotion();
  const [params] = useSearchParams();
  const [formData, setFormData] = useState({
    name: '', email: '', company: '', phone: '',
    message: params.get('message') ?? '',
    service: params.get('service') ?? 'ai-ml',
    budget: '8k-15k', timeline: '1-3-months',
  });
  const [showCalendly, setShowCalendly] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [planeActive, setPlaneActive] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({ type: null, message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [honeypot, setHoneypot] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return; // spam bot filled the hidden field
    const next: Record<string, string> = {};
    if (formData.name.trim().length < 2) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) next.email = 'Please enter a valid email address.';
    if (formData.message.trim().length < 20) next.message = 'Tell us a little more, at least 20 characters, so we can reply with something useful.';
    setErrors(next);
    if (Object.keys(next).length > 0) {
      document.getElementById('c-' + Object.keys(next)[0])?.focus();
      return;
    }
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: '' });
    try {
      const source = params.get('source') || params.get('utm_source') || '';
      const campaign = params.get('utm_campaign') || '';
      const leadNote = [source && `Source: ${source}`, campaign && `Campaign: ${campaign}`,
        document.referrer && `Referrer: ${document.referrer}`].filter(Boolean).join(' · ');
      const result = await EmailService.processProjectForm({
        ...formData,
        message: leadNote ? `${formData.message}\n\n[${leadNote}]` : formData.message,
      });
      setSubmitStatus({ type: result.success ? 'success' : 'error', message: result.message });
      if (result.success) {
        trackEvent('form_submit', { form: 'contact' });
        setPlaneActive(true);
        setFormData({ name: '', email: '', company: '', phone: '', message: '', service: 'ai-ml', budget: '8k-15k', timeline: '1-3-months' });
      }
    } catch {
      setSubmitStatus({ type: 'error', message: 'There was an error processing your request. Please try again or contact us directly at support@brijtech.in' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const contactInfo = [
    { icon: Mail, title: 'Email us', value: 'support@brijtech.in', description: 'Send us an email anytime', link: 'mailto:support@brijtech.in' },
    { icon: Phone, title: 'Call us', value: '+91 9782174123', description: 'We reply within 1 business day', link: 'tel:+919782174123' },
    { icon: MessageCircle, title: 'WhatsApp us', value: '+91 9782174123', description: 'Fastest for a quick question', link: WHATSAPP_URL },
    { icon: Globe, title: 'How we work', value: 'Remote first, worldwide', description: 'Daily overlap with your working day, wherever you are', link: '#book' },
    { icon: Clock, title: 'Response time', value: 'Within 1 business day', description: 'Usually faster, with honest next steps, not a pitch', link: '#book' },
  ];

  return (
    <>
      <PageHero
        kicker="Contact, reply within 1 business day"
        title="Tell us what"
        serif="to automate."
        body="Tell us about your project. BrijTech is a remote first studio working with clients across time zones worldwide, we reply within 1 business day, with honest next steps."
      />

      <section className="bg-paper px-5 py-14 md:px-10 md:py-20">
        <div className="mx-auto grid max-w-[1440px] items-start gap-12 lg:grid-cols-12">
          <motion.div className="lg:col-span-7"
            initial={reduce ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.65, ease: EASE }}>
            <div className="relative overflow-hidden border border-ink px-6 py-8 shadow-[12px_12px_0_#ff6a13] md:px-9 md:py-10">
              <PaperPlaneSuccess active={planeActive} message={submitStatus.message} onClose={() => setPlaneActive(false)} />
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-display text-3xl font-extrabold tracking-tight">Start your project</h2>
                <LogoMark size={40} animate="idle" />
              </div>
              <p className="mt-2 text-ink/65">Prefilled from the agent builder or ROI calculator? Edit freely before sending.</p>
              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
                <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                  <label htmlFor="c-website">Leave this field empty</label>
                  <input id="c-website" type="text" name="website" tabIndex={-1} autoComplete="off"
                    value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
                </div>
                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className={labelCls}>Full name *</label>
                    <input id="c-name" type="text" name="name" autoComplete="name" value={formData.name} onChange={handleChange} required className={inputCls} placeholder="Your name"aria-invalid={!!errors.name} aria-describedby={errors.name ? 'c-name-error' : undefined} />
                    {errors.name && <p id="c-name-error" role="alert" className="mt-2 text-sm font-medium text-[#b63e00]">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="c-email" className={labelCls}>Email address *</label>
                    <input id="c-email" type="email" name="email" autoComplete="email" value={formData.email} onChange={handleChange} required className={inputCls} placeholder="you@company.com"aria-invalid={!!errors.email} aria-describedby={errors.email ? 'c-email-error' : undefined} />
                    {errors.email && <p id="c-email-error" role="alert" className="mt-2 text-sm font-medium text-[#b63e00]">{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="c-company" className={labelCls}>Company</label>
                    <input id="c-company" type="text" name="company" autoComplete="organization" value={formData.company} onChange={handleChange} className={inputCls} placeholder="Your company" />
                  </div>
                  <div>
                    <label htmlFor="c-phone" className={labelCls}>Phone number</label>
                    <input id="c-phone" type="tel" name="phone" autoComplete="tel" value={formData.phone} onChange={handleChange} className={inputCls} placeholder="Optional" />
                  </div>
                </div>
                <div className="grid gap-6 md:grid-cols-3">
                  <div>
                    <label htmlFor="c-service" className={labelCls}>Service needed</label>
                    <select id="c-service" name="service" value={formData.service} onChange={handleChange} className={inputCls}>
                      <option value="ai-ml">AI Agents & Automation</option>
                      <option value="custom-development">Custom Software</option>
                      <option value="web-mobile">Web & Mobile Apps</option>
                      <option value="cloud-devops">Cloud & DevOps</option>
                      <option value="ui-ux">UI/UX & Data</option>
                      <option value="consulting">Technology Consulting</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="c-budget" className={labelCls}>Budget range</label>
                    <select id="c-budget" name="budget" value={formData.budget} onChange={handleChange} className={inputCls}>
                      <option value="8k-15k">$8k to $15k</option>
                      <option value="15k-25k">$15k to $25k</option>
                      <option value="25k-50k">$25k to $50k</option>
                      <option value="50k-100k">$50k to $100k</option>
                      <option value="100k+">$100k+</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="c-timeline" className={labelCls}>Timeline</label>
                    <select id="c-timeline" name="timeline" value={formData.timeline} onChange={handleChange} className={inputCls}>
                      <option value="asap">ASAP</option>
                      <option value="1-3-months">1 to 3 months</option>
                      <option value="3-6-months">3 to 6 months</option>
                      <option value="6-12-months">6 to 12 months</option>
                      <option value="flexible">Flexible</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="c-message" className={labelCls}>Project details *</label>
                  <textarea id="c-message" name="message" value={formData.message} onChange={handleChange} required rows={6}
                    className={`${inputCls} resize-none`}
                    placeholder="Tell us about your project, requirements, goals, and any specific challenges you're facing..." aria-invalid={!!errors.message} aria-describedby={errors.message ? 'c-message-error' : undefined} />
                  {errors.message && <p id="c-message-error" role="alert" className="mt-2 text-sm font-medium text-[#b63e00]">{errors.message}</p>}
                </div>
                {submitStatus.type && !planeActive && (
                  <div role="status" className={`flex items-start gap-3 border px-4 py-3.5 ${submitStatus.type === 'success' ? 'border-ink bg-ink text-paper' : 'border-signal bg-signal/10 text-ink'}`}>
                    {submitStatus.type === 'success'
                      ? <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-signal" />
                      : <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-signal" />}
                    <p className="text-sm">{submitStatus.message}</p>
                  </div>
                )}
                <button type="submit" disabled={isSubmitting}
                  className="btn-shine flex w-full items-center justify-center gap-3 bg-signal px-8 py-4 font-kicker text-[13px] font-medium uppercase tracking-[0.12em] text-ink transition-opacity disabled:opacity-50">
                  {isSubmitting
                    ? <><span className="h-5 w-5 animate-spin rounded-full border-2 border-ink border-t-transparent" /> Sending…</>
                    : <><Send className="h-5 w-5" /> Fold &amp; send</>}
                </button>
                <p className="text-center text-sm text-ink/60">We reply within 1 business day. Pricing is in USD; projects typically start from $8,000.</p>
              </form>
            </div>
          </motion.div>

          <motion.div className="space-y-6 lg:col-span-5"
            initial={reduce ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.65, delay: 0.1, ease: EASE }}>
            <div id="book" className="grain grain-dark relative scroll-mt-28 overflow-hidden bg-ink px-6 py-8 text-paper md:px-8">
              <div className="relative z-10">
                <div className="flex items-start justify-between gap-4">
                  <Kicker n="●" dark>Prefer to talk?</Kicker>
                  <LogoMark variant="paper" size={44} animate="idle" />
                </div>
                <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.02] tracking-tight md:text-4xl">
                  Book a free<br /><span className="font-serif font-normal italic text-signal">30 minute call.</span>
                </h2>
                <p className="mt-4 leading-relaxed text-paper/75">
                  Discuss your project, get honest recommendations and a fixed scope next step.
                  No pitch deck, no obligation.
                </p>
                <button type="button" onClick={() => setShowCalendly(true)}
                  className="group mt-7 inline-flex items-center gap-2 bg-signal px-7 py-4 font-kicker text-[13px] font-medium uppercase tracking-[0.12em] text-ink">
                  <Calendar className="h-4 w-4" /> Schedule free consultation
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
                <ul className="mt-7 space-y-2.5 border-t border-paper/15 pt-6 font-kicker text-[12px] uppercase tracking-[0.12em] text-paper/65">
                  <li>Mon to Fri · Overlap with your working day</li>
                  <li>Daily overlap, wherever you are</li>
                  <li className="text-signal">Reply within 1 business day</li>
                </ul>
              </div>
            </div>

            <div className="border border-ink">
              {contactInfo.map((info, i) => {
                const Icon = info.icon;
                return (
                  <div key={info.title} className={`flex items-start gap-4 px-6 py-5 ${i > 0 ? 'border-t border-ink/15' : ''}`}>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-ink text-paper">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-kicker text-[11px] uppercase tracking-[0.16em] text-ink/55">{info.title}</h3>
                      <a href={info.link} className="mt-1 block break-words font-display text-lg font-bold tracking-tight hover:text-signal">{info.value}</a>
                      <p className="text-sm text-ink/60">{info.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="border-t border-ink/15 bg-paper px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Kicker n="●">Questions</Kicker>
            <h2 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-5xl">
              Frequently<br /><span className="font-serif font-normal normal-case italic tracking-normal text-signal">asked.</span>
            </h2>
            <p className="mt-5 max-w-xs text-ink/70">Quick answers about services and process, the rest, we cover on the call.</p>
          </div>
          <div className="lg:col-span-8"><FaqAccordion faqs={FAQS} idPrefix="contact" /></div>
        </div>
      </section>

      <CalendlyBooking isOpen={showCalendly} onClose={() => setShowCalendly(false)} />
    </>
  );
};
export default Contact;

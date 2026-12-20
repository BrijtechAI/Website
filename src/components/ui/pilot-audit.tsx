import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Download, Send } from 'lucide-react';
import EmailService from '../../services/emailService';
import { trackEvent } from '../../utils/analytics';
import { Kicker } from './page-hero';

const PILOT_ITEMS = [
  'One workflow mapped with your team, in writing',
  'Working agent or automation, live in your tools',
  'Human approval checkpoints and audit logs',
  'Runbook, handover and a scale or stop recommendation',
];

const AUDIT_ITEMS = [
  'Where manual work hides in your week',
  'Which workflow to automate first, and why',
  'Tool and data readiness checks',
  'Approval, privacy and failure handling',
];

/**
 * Two week Agent Pilot offer plus the free Automation Audit checklist
 * lead magnet. Pilot is fixed scope and quoted after the audit, with
 * existing starting price framing only.
 */
const PilotAudit: React.FC = () => {
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setState('error');
      setMessage('Please enter a valid email address.');
      return;
    }
    setState('sending');
    try {
      const result = await EmailService.processNewsletterSignup({ email: email.trim(), source: 'audit' });
      if (result.success) {
        trackEvent('form_submit', { form: 'automation_audit_checklist' });
        setState('done');
        setMessage('Checklist unlocked. Download it below, and check your inbox for confirmation.');
      } else {
        setState('error');
        setMessage(result.message);
      }
    } catch {
      setState('error');
      setMessage('Could not complete signup. Email support@brijtech.in and we will send the checklist.');
    }
  };

  return (
    <section id="pilot" className="scroll-mt-16 border-y border-ink bg-ink px-5 py-20 text-paper md:px-10 md:py-28">
      <div className="mx-auto max-w-[1440px]">
        <Kicker n="●" dark>Start small, prove it fast</Kicker>
        <h2 className="mt-4 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-7xl">
          Two week pilot.<br />
          <span className="font-serif font-normal normal-case italic tracking-normal text-signal">Free audit first.</span>
        </h2>

        <div className="mt-12 grid border border-paper/25 lg:grid-cols-2">
          <div className="p-7 md:p-10">
            <p className="font-kicker text-[11px] uppercase tracking-[0.2em] text-signal">The Agent Pilot</p>
            <p className="mt-4 font-display text-3xl font-extrabold tracking-tight">
              One workflow. Live in two weeks.
            </p>
            <p className="mt-3 leading-relaxed text-paper/70">
              Fixed scope, quoted in writing after the free audit. Automation pilots start from
              $8,000, so you know the floor before we talk.
            </p>
            <ul className="mt-7 space-y-3">
              {PILOT_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 font-medium">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              to={`/contact?message=${encodeURIComponent('I want the two week Agent Pilot. The workflow I want to automate first is: ')}`}
              onClick={() => trackEvent('cta_click', { cta: 'agent_pilot' })}
              className="mt-9 inline-flex items-center gap-2 bg-signal px-6 py-3.5 font-kicker text-[12px] uppercase tracking-[0.14em] text-ink transition-colors hover:bg-paper"
            >
              Claim a pilot slot <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="border-t border-paper/25 p-7 md:p-10 lg:border-l lg:border-t-0">
            <p className="font-kicker text-[11px] uppercase tracking-[0.2em] text-signal">Free lead magnet</p>
            <p className="mt-4 font-display text-3xl font-extrabold tracking-tight">
              Automation Audit checklist
            </p>
            <p className="mt-3 leading-relaxed text-paper/70">
              The exact checklist we run before scoping a pilot. Score your workflows in
              20 minutes and find the one worth automating first.
            </p>
            <ul className="mt-7 space-y-3">
              {AUDIT_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 font-medium">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
                  {item}
                </li>
              ))}
            </ul>
            {state === 'done' ? (
              <div className="mt-8">
                <p className="text-paper/80" role="status">{message}</p>
                <a
                  href="/automation-audit-checklist.pdf"
                  download
                  className="mt-4 inline-flex items-center gap-2 bg-paper px-6 py-3.5 font-kicker text-[12px] uppercase tracking-[0.14em] text-ink transition-colors hover:bg-signal"
                >
                  <Download className="h-4 w-4" /> Download the checklist PDF
                </a>
              </div>
            ) : (
              <form onSubmit={submit} className="mt-8">
                <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                  <label>Leave this field empty<input type="text" name="website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} /></label>
                </div>
                <label htmlFor="audit-email" className="mb-2 block font-kicker text-[11px] uppercase tracking-[0.16em] text-paper/60">
                  Work email
                </label>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <input
                    id="audit-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full border border-paper/40 bg-transparent px-4 py-3.5 text-paper placeholder:text-paper/60 focus:border-signal"
                  />
                  <button
                    type="submit"
                    disabled={state === 'sending'}
                    className="inline-flex shrink-0 items-center justify-center gap-2 bg-paper px-6 py-3.5 font-kicker text-[12px] uppercase tracking-[0.14em] text-ink transition-colors hover:bg-signal disabled:opacity-60"
                  >
                    {state === 'sending' ? 'Sending' : 'Send checklist'} <Send className="h-4 w-4" />
                  </button>
                </div>
                {state === 'error' && (
                  <p className="mt-3 text-signal" role="alert">{message}</p>
                )}
                <p className="mt-3 text-sm text-paper/65">
                  One email with the checklist. No spam, unsubscribe anytime.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PilotAudit;

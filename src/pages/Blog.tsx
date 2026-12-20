import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { POSTS, POST_CATEGORIES, type BlogPost } from '../data/posts';
import { CtaBand, Kicker, PageHero } from '../components/ui/page-hero';
import FilterTabs from '../components/ui/filter-tabs';
import EmailService from '../services/emailService';

const EASE = [0.22, 1, 0.36, 1] as const;
const fmtDate = (d: string) => new Date(d + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

function PostRow({ post, i }: { post: BlogPost; i: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.article layout={!reduce}
      initial={reduce ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduce ? undefined : { opacity: 0, y: -12 }}
      transition={{ duration: 0.4, delay: reduce ? 0 : i * 0.05, ease: EASE }}>
      <Link to={`/blog/${post.slug}`}
        className="group grid gap-3 border-b border-ink/20 py-7 transition-colors hover:bg-ink hover:text-paper md:grid-cols-12 md:items-baseline md:px-4">
        <span className="font-kicker text-sm text-signal md:col-span-1">0{i + 1}</span>
        <span className="md:col-span-6">
          <span className="font-display text-3xl font-bold leading-[1.02] tracking-tight md:text-4xl">{post.title}</span>
          <span className="mt-2 block max-w-xl leading-relaxed opacity-70">{post.excerpt}</span>
        </span>
        <span className="font-kicker text-[11px] uppercase tracking-[0.16em] opacity-60 md:col-span-2">{post.category}</span>
        <span className="font-kicker text-[11px] uppercase tracking-[0.14em] opacity-60 md:col-span-2">
          {fmtDate(post.date)} · {post.readTime}
        </span>
        <ArrowUpRight className="hidden h-6 w-6 justify-self-end text-signal transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 md:col-span-1 md:block" />
      </Link>
    </motion.article>
  );
}

const Blog: React.FC = () => {
  const reduce = useReducedMotion();
  const [cat, setCat] = useState('All');
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({ type: null, message: '' });

  const featured = POSTS.find((p) => p.featured) ?? POSTS[0];
  const shown = POSTS.filter((p) => (cat === 'All' || p.category === cat) && p.slug !== featured.slug);

  const subscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return;
    setSubmitting(true);
    setStatus({ type: null, message: '' });
    try {
      const result = await EmailService.processNewsletterSignup({ email, source: 'blog' });
      setStatus({ type: result.success ? 'success' : 'error', message: result.message });
      if (result.success) setEmail('');
    } catch {
      setStatus({ type: 'error', message: 'Could not complete signup. Please try again or email support@brijtech.in' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageHero
        kicker="Blog, notes from the studio"
        title="Tech"
        serif="insights."
        body="Practical notes on AI agents, automation, cloud, frontend, backend and security, written for people who ship, not for search engines. No invented statistics, no recycled listicles."
      />

      <section className="bg-paper px-5 py-14 md:px-10 md:py-20">
        <div className="mx-auto max-w-[1440px]">
          <Kicker n="01">Featured</Kicker>
          <Link to={`/blog/${featured.slug}`}
            className="grain grain-dark group relative mt-6 block overflow-hidden border border-ink bg-ink px-6 py-10 text-paper md:px-12 md:py-16">
            <div className="relative z-10 grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="font-kicker text-[11px] uppercase tracking-[0.18em] text-signal">
                  {featured.category} · {fmtDate(featured.date)} · {featured.readTime}
                </p>
                <h2 className="mt-4 font-display text-4xl font-extrabold leading-[0.98] tracking-tight md:text-6xl">{featured.title}</h2>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-paper/75">{featured.excerpt}</p>
                <span className="mt-7 inline-flex items-center gap-2 font-kicker text-[12px] uppercase tracking-[0.14em] text-signal">
                  Read the article <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
              <div className="flex flex-wrap content-start gap-2 lg:col-span-4 lg:justify-end">
                {featured.tags.map((t) => (
                  <span key={t} className="border border-paper/30 px-3 py-1.5 font-kicker text-[11px] uppercase tracking-[0.12em] text-paper/75">{t}</span>
                ))}
              </div>
            </div>
          </Link>

          <div className="mb-4 mt-16 flex flex-wrap items-center justify-between gap-5">
            <Kicker n="02">All articles</Kicker>
            <FilterTabs tabs={POST_CATEGORIES} value={cat} onChange={setCat} idPrefix="blog" />
          </div>
          <motion.div layout={!reduce} className="border-t border-ink">
            <AnimatePresence mode="popLayout" initial={false}>
              {shown.map((p, i) => <PostRow key={p.slug} post={p} i={i} />)}
            </AnimatePresence>
            {shown.length === 0 && (
              <p className="border-b border-ink/20 py-10 text-ink/65">
                Nothing in this category yet, the featured article above is the place to start.
              </p>
            )}
          </motion.div>
        </div>
      </section>

      <section className="border-t border-ink/15 bg-paper px-5 py-16 md:px-10 md:py-20">
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Kicker n="03">Newsletter</Kicker>
            <h2 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-5xl">
              One useful email,<br /><span className="font-serif font-normal normal-case italic tracking-normal text-signal">occasionally.</span>
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-ink/70">
              New articles and practical automation ideas. No spam, no growth-hack nonsense, unsubscribe anytime.
            </p>
          </div>
          <div className="lg:col-span-6">
            <form onSubmit={subscribe} className="border border-ink px-6 py-7 md:px-8">
                <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                  <label>Leave this field empty<input type="text" name="website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} /></label>
                </div>
              <label htmlFor="newsletter-email" className="font-kicker text-[11px] uppercase tracking-[0.16em] text-ink/60">Email address</label>
              <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                <input id="newsletter-email" type="email" autoComplete="email" required value={email}
                  onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" disabled={submitting}
                  className="min-w-0 flex-1 border border-ink/30 bg-paper px-4 py-3.5 focus:border-signal disabled:opacity-60" />
                <button type="submit" disabled={submitting}
                  className="btn-shine shrink-0 bg-signal px-7 py-3.5 font-kicker text-[12px] font-medium uppercase tracking-[0.12em] text-ink disabled:opacity-60">
                  {submitting ? 'Subscribing…' : 'Subscribe'}
                </button>
              </div>
              {status.type && (
                <p role="status" className={`mt-4 text-sm ${status.type === 'success' ? 'text-ink' : 'text-signal'}`}>{status.message}</p>
              )}
            </form>
          </div>
        </div>
      </section>

      <CtaBand title="Prefer building" serif="to reading?" />
    </>
  );
};
export default Blog;

import React, { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { POSTS } from '../data/posts';
import { Breadcrumb, CtaBand, Kicker } from '../components/ui/page-hero';
import ReadingProgress from '../components/ui/reading-progress';
import FaqAccordion from '../components/ui/faq-accordion';

const EASE = [0.22, 1, 0.36, 1] as const;
const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const fmtDate = (d: string) => new Date(d + 'T00:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

const BlogArticle: React.FC = () => {
  const { slug } = useParams();
  const reduce = useReducedMotion();
  const post = POSTS.find((p) => p.slug === slug);
  const [active, setActive] = useState('');

  useEffect(() => {
    if (!post) return;
    const ids = post.sections.map((s) => slugify(s.heading));
    const onScroll = () => {
      let current = ids[0] ?? '';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [post]);

  if (!post) return <Navigate to="/blog" replace />;
  const related = POSTS.filter((p) => p.slug !== post.slug)
    .sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category))
    .slice(0, 3);
  const words = post.sections.reduce((n, s) => n + s.paragraphs.join(' ').split(/\s+/).length, 0);

  return (
    <>
      <ReadingProgress />
      <section className="grain relative overflow-hidden border-b border-ink/15 bg-paper">
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-14 md:px-10 md:py-20">
          <Breadcrumb trail={[['Home', '/'], ['Blog', '/blog'], [post.category, '/blog']]} />
          <motion.div initial={reduce ? false : { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease: EASE }}>
            <Kicker n="●">{post.category}, {fmtDate(post.date)}</Kicker>
            <h1 className="mt-5 max-w-5xl font-display text-[clamp(2.4rem,6.5vw,5.25rem)] font-extrabold leading-[0.98] tracking-[-0.03em]">{post.title}</h1>
            <p className="mt-6 max-w-3xl text-xl leading-relaxed text-ink/70">{post.excerpt}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-ink/15 pt-6 font-kicker text-[11px] uppercase tracking-[0.16em] text-ink/55">
              <span>By {post.author}</span>
              <span>{post.readTime}</span>
              <span>{words.toLocaleString('en-US')} words</span>
              <span className="flex flex-wrap gap-2">
                {post.tags.map((t) => (
                  <span key={t} className="border border-ink/25 px-2.5 py-1 normal-case tracking-normal">{t}</span>
                ))}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-paper px-5 py-14 md:px-10 md:py-20">
        <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="font-kicker text-[11px] uppercase tracking-[0.18em] text-ink/55">On this page</p>
              <nav aria-label="Table of contents" className="mt-4 space-y-1 border-l border-ink/15">
                {post.sections.map((s, i) => {
                  const id = slugify(s.heading);
                  const isActive = active === id;
                  return (
                    <a key={id} href={`#${id}`}
                      className={`relative block py-1.5 pl-4 text-[15px] font-medium leading-snug transition-colors ${isActive ? 'text-ink' : 'text-ink/55 hover:text-signal'}`}>
                      <span aria-hidden className={`absolute -left-px top-0 h-full w-[3px] bg-signal transition-transform duration-300 ${isActive ? 'scale-y-100' : 'scale-y-0'}`} />
                      <span className="mr-2 font-kicker text-xs text-signal">0{i + 1}</span>{s.heading}
                    </a>
                  );
                })}
              </nav>
              <Link to="/blog" className="group mt-8 inline-flex items-center gap-2 font-kicker text-[12px] uppercase tracking-[0.14em] text-ink/70 hover:text-signal">
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" /> All articles
              </Link>
            </div>
          </aside>

          <article className="min-w-0 lg:col-span-8 lg:col-start-5">
            {post.sections.map((s, i) => (
              <section key={s.heading} id={slugify(s.heading)} className="scroll-mt-28">
                <h2 className="mt-12 font-display text-3xl font-extrabold tracking-tight first:mt-0 md:text-4xl">
                  <span className="mr-3 font-kicker text-base font-normal text-signal">0{i + 1}</span>{s.heading}
                </h2>
                {s.paragraphs.map((p, j) => (
                  <p key={j} className={`mt-5 text-lg leading-[1.75] text-ink/80 ${i === 0 && j === 0 ? 'first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-6xl first-letter:font-extrabold first-letter:leading-[0.85] first-letter:text-signal' : ''}`}>
                    {p}
                  </p>
                ))}
              </section>
            ))}


            {post.faqs && (
              <section className="mt-16">
                <h2 className="font-display text-3xl font-extrabold tracking-tight md:text-4xl">Frequently asked questions</h2>
                <div className="mt-8"><FaqAccordion faqs={post.faqs} idPrefix={`blog-${post.slug}`} /></div>
              </section>
            )}
            {post.links && (
              <nav aria-label="Related pages" className="mt-12 flex flex-wrap gap-3">
                {post.links.map((l) => (
                  <Link key={l.to} to={l.to} className="border border-ink/25 px-4 py-2.5 font-kicker text-[12px] uppercase tracking-[0.12em] hover:bg-ink hover:text-paper">
                    {l.label}
                  </Link>
                ))}
              </nav>
            )}

            <div className="grain grain-dark relative mt-16 overflow-hidden bg-ink px-6 py-9 text-paper md:px-9">
              <div className="relative z-10">
                <p className="font-kicker text-[11px] uppercase tracking-[0.18em] text-signal">Put it into practice</p>
                <p className="mt-3 font-display text-3xl font-extrabold tracking-tight">
                  Want this working in <span className="font-serif font-normal italic text-signal">your</span> stack?
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link to="/contact"
                    className="group inline-flex items-center gap-2 bg-signal px-6 py-3.5 font-kicker text-[12px] font-medium uppercase tracking-[0.12em] text-ink">
                    Book a free call <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                  <Link to="/services/ai-agents"
                    className="inline-flex items-center gap-2 border border-paper/40 px-6 py-3.5 font-kicker text-[12px] font-medium uppercase tracking-[0.12em] text-paper hover:border-paper">
                    AI agent services
                  </Link>
                  <Link to="/showcase"
                    className="inline-flex items-center gap-2 border border-paper/40 px-6 py-3.5 font-kicker text-[12px] font-medium uppercase tracking-[0.12em] text-paper hover:border-paper">
                    See live demos
                  </Link>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="border-t border-ink/15 bg-paper px-5 py-14 md:px-10 md:py-20">
        <div className="mx-auto max-w-[1440px]">
          <Kicker n="●">Keep reading</Kicker>
          <div className="mt-8 border-t border-ink">
            {related.map((p, i) => (
              <Link key={p.slug} to={`/blog/${p.slug}`}
                className="group grid items-baseline gap-2 border-b border-ink/20 py-6 transition-colors hover:bg-ink hover:text-paper md:grid-cols-12 md:px-4">
                <span className="font-kicker text-sm text-signal md:col-span-1">0{i + 1}</span>
                <span className="font-display text-2xl font-bold tracking-tight md:col-span-7 md:text-3xl">{p.title}</span>
                <span className="font-kicker text-[11px] uppercase tracking-[0.16em] opacity-60 md:col-span-3">{p.category} · {p.readTime}</span>
                <ArrowRight className="hidden h-6 w-6 justify-self-end text-signal transition-transform group-hover:translate-x-1 md:col-span-1 md:block" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
};
export default BlogArticle;

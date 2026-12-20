import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SERVICES } from '../data/services';
import { POSTS } from '../data/posts';
import { CASE_STUDIES } from '../data/caseStudies';
import { LANDING_PAGES } from '../data/landing';

const SITE = 'https://brijtech.in';

const ROUTES: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'BrijTech · AI Agents, Automation & Software, Worldwide',
    description:
      'Remote first AI and software studio building agents, automation, web and mobile products worldwide. USD pricing, quoted after a free audit.',
  },
  '/about': {
    title: 'About BrijTech · Remote First Software Studio',
    description:
      'BrijTech is a remote first studio working with clients worldwide on AI, web and mobile products, with daily overlap across your working day.',
  },
  '/services': {
    title: 'Services & USD Pricing · BrijTech',
    description:
      'AI agents, automation, custom software, web and mobile apps, cloud/DevOps, UI/UX and data from BrijTech, working worldwide. Fixed scope, quoted after a free audit.',
  },
  '/work': {
    title: 'Work · Illustrative Projects | BrijTech',
    description:
      'Illustrative examples of the AI, web and mobile products BrijTech builds. Ask on a call for verifiable, relevant work.',
  },
  '/portfolio': {
    title: 'Work · Illustrative Projects | BrijTech',
    description:
      'Illustrative examples of the AI, web and mobile products BrijTech builds. Ask on a call for verifiable, relevant work.',
  },
  '/showcase': {
    title: 'Agentic Showcase · Live AI Agent Demos | BrijTech',
    description:
      'Interactive sample demos of BrijTech AI agents: playground with approvals, agent swarm, computer use, RAG, prompt to product and memory graph.',
  },
  '/pricing': {
    title: 'Pricing · Fixed Scope, Quoted After Audit | BrijTech',
    description:
      'Automation pilots, product builds and ongoing teams, fixed scope and quoted after a free audit. USD pricing, ROI calculator included.',
  },
  '/blog': {
    title: 'Blog · AI Agents, Automation & Software Notes | BrijTech',
    description: 'Practical notes on AI agents, automation, cloud, frontend, backend and security from the remote first BrijTech team.',
  },
  '/careers': {
    title: 'Careers · BrijTech',
    description: 'Open remote roles at BrijTech, an AI and software studio working with clients worldwide.',
  },
  '/contact': {
    title: 'Contact BrijTech · Book a Free Consultation',
    description:
      'Contact BrijTech about your AI, web or mobile project. We work with clients across time zones.',
  },
  '/privacy': { title: 'Privacy Policy · BrijTech', description: 'How BrijTech collects, uses and protects personal information.' },
  '/terms': { title: 'Terms of Service · BrijTech', description: 'Terms governing use of the BrijTech website and services.' },
  '/cookies': { title: 'Cookie Policy · BrijTech', description: 'How BrijTech uses cookies on brijtech.in.' },
  '/security': {
    title: 'Security Practices · BrijTech',
    description: 'Practical security practices BrijTech applies to client projects, and how to report a security issue.',
  },
};

const CONTACT_FAQ = [
  { q: 'How long does a typical project take?', a: 'Project timelines vary based on complexity and scope. Simple web applications typically take 4 to 8 weeks, while complex enterprise solutions may take 3 to 6 months. We provide detailed timelines during our initial consultation.' },
  { q: 'What is your development process?', a: 'We follow an agile methodology with regular client communication. Our process includes discovery, planning, design, development, testing, and deployment phases with continuous feedback loops.' },
  { q: 'Do you provide ongoing support and maintenance?', a: 'Yes, we offer comprehensive support and maintenance packages including bug fixes, security updates, performance optimization, and feature enhancements.' },
  { q: 'Can you work with our existing team?', a: 'Absolutely! We can integrate with your existing development team, provide consulting services, or work as an extended team to supplement your capabilities.' },
];


const HOME_FAQ = [
  { q: 'How do you work across time zones?', a: 'We are a remote first studio working with clients across time zones worldwide. We keep daily overlap with your working day, and price in USD.' },
  { q: 'What does an AI agent project actually include?', a: 'Process mapping, agent and workflow build, integration with your CRM/tools, human approval steps, testing, documentation and handover. You own the code and your data stays in your systems.' },
  { q: 'How much does it cost to start?', a: 'Every project is quoted after a free audit, based on scope. Most clients begin with a fixed scope pilot, one workflow or an MVP, so value is proven before a larger commitment.' },
  { q: 'Can you build the product around the automation too?', a: 'Yes. Custom software, web and mobile apps, cloud/DevOps, UI/UX and data are in house, so the agent and the product it lives in ship from one team.' },
];

const PRICING_FAQ = [
  { q: 'Why fixed scope instead of hourly?', a: 'Because you should know the price before we start, not after. We scope tightly, price in USD, and absorb the estimation risk on agreed work.' },
  { q: 'What if the pilot proves the idea but needs more?', a: 'That is the intended path. The pilot is priced to prove value; expansion is scoped from evidence, not from a sales deck.' },
  { q: 'Are there costs beyond your price?', a: 'Third party costs (model usage, hosting, tool subscriptions) are billed in your accounts at cost, so you see exactly what the system costs to run.' },
  { q: 'How do payments work?', a: 'Milestone-based, agreed in writing before work starts. Message us if you want the exact structure for your project.' },
];

const CRUMB_NAMES: Record<string, string> = {
  '/about': 'About', '/services': 'Services', '/work': 'Work', '/portfolio': 'Work',
  '/showcase': 'Showcase', '/pricing': 'Pricing', '/blog': 'Blog', '/careers': 'Careers',
  '/contact': 'Contact', '/privacy': 'Privacy Policy', '/terms': 'Terms of Service',
  '/cookies': 'Cookie Policy', '/security': 'Security Practices',
};

function setMeta(selector: string, attr: string, value: string) {
  let el: Element | null = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(selector.startsWith('link') ? 'link' : 'meta');
    const m = selector.match(/\[(\w+)="([^"]+)"\]/);
    if (m) el.setAttribute(m[1], m[2]);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

function setJsonLd(id: string, data: unknown | null) {
  document.getElementById(id)?.remove();
  if (!data) return;
  const script = document.createElement('script');
  script.id = id;
  script.type = 'application/ld+json';
  script.text = JSON.stringify(data);
  document.head.appendChild(script);
}

const faqLd = (faqs: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

/** Per-route title/description/canonical + schema for this SPA (no SSR yet). */
export default function Seo() {
  const { pathname: rawPath } = useLocation();
  const pathname = rawPath.length > 1 ? rawPath.replace(/\/+$/, '') : rawPath;

  useEffect(() => {
    const service = SERVICES.find((s) => pathname === `/services/${s.slug}`);
    const post = POSTS.find((p) => pathname === `/blog/${p.slug}`);
    const study = CASE_STUDIES.find((c) => pathname === `/work/${c.slug}`);
    const landing = LANDING_PAGES.find((l) => pathname === `/${l.kind === 'industry' ? 'industries' : 'compare'}/${l.slug}`);
    const route = landing
      ? { title: landing.seoTitle, description: landing.seoDescription }
      : service
      ? { title: service.seoTitle, description: service.seoDescription }
      : study
        ? { title: `${study.title} · Sample Case Study | BrijTech`, description: study.description }
        : post
        ? { title: `${post.title} · BrijTech Blog`, description: post.excerpt }
        : ROUTES[pathname] ?? {
            title: 'Page Not Found · BrijTech',
            description: 'This page does not exist. Explore BrijTech services, pricing, work and blog.',
          };
    const url = SITE + (pathname === '/' ? '/' : pathname);
    document.title = route.title;
    setMeta('meta[name="description"]', 'content', route.description);
    setMeta('link[rel="canonical"]', 'href', url);
    setMeta('meta[property="og:title"]', 'content', route.title);
    setMeta('meta[property="og:description"]', 'content', route.description);
    setMeta('meta[property="og:url"]', 'content', url);
    setMeta('meta[property="og:type"]', 'content', post ? 'article' : 'website');
    const ogImage = landing
      ? `${SITE}/og/${landing.kind}-${landing.slug}.png`
      : study
      ? `${SITE}/og/case-${study.slug}.png`
      : service
      ? `${SITE}/og/service-${service.slug}.png`
      : post
        ? `${SITE}/og/blog-${post.slug}.png`
        : `${SITE}/og/${pathname === '/' ? 'home' : pathname.replace(/^\//, '').replace(/\//g, '-')}.png`;
    setMeta('meta[property="og:image"]', 'content', ogImage);
    setMeta('meta[name="twitter:image"]', 'content', ogImage);
    setMeta('meta[name="twitter:title"]', 'content', route.title);
    setMeta('meta[name="twitter:description"]', 'content', route.description);

    setJsonLd('faq-jsonld',
      pathname === '/contact' ? faqLd(CONTACT_FAQ)
        : pathname === '/' ? faqLd(HOME_FAQ)
          : pathname === '/pricing' ? faqLd(PRICING_FAQ)
            : landing ? faqLd(landing.faqs)
              : service ? faqLd(service.faqs)
                : post?.faqs ? faqLd(post.faqs)
              : null);

    setJsonLd('page-jsonld',
      landing
        ? {
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': landing.kind === 'industry' ? 'Service' : 'WebPage',
                name: landing.title,
                description: landing.seoDescription,
                url,
                ...(landing.kind === 'industry'
                  ? { provider: { '@type': 'Organization', name: 'BrijTech', url: SITE }, areaServed: 'Worldwide' }
                  : {}),
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
                  { '@type': 'ListItem', position: 2, name: landing.kind === 'industry' ? 'Industries' : 'Compare', item: SITE + (landing.kind === 'industry' ? '/industries' : '/compare') },
                  { '@type': 'ListItem', position: 3, name: landing.title, item: url },
                ],
              },
            ],
          }
        : service
        ? {
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Service',
                name: service.title,
                description: service.seoDescription,
                url,
                provider: { '@type': 'Organization', name: 'BrijTech', url: SITE },
                areaServed: 'Worldwide',
                offers: {
                  '@type': 'Offer',
                  priceCurrency: 'USD',
                  description: service.scopeLabel,
                },
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
                  { '@type': 'ListItem', position: 2, name: 'Services', item: SITE + '/services' },
                  { '@type': 'ListItem', position: 3, name: service.title, item: url },
                ],
              },
            ],
          }
        : post
          ? {
              '@context': 'https://schema.org',
              '@graph': [
              {
              '@type': 'Article',
              headline: post.title,
              description: post.excerpt,
              datePublished: post.date,
              author: { '@type': 'Organization', name: post.author },
              publisher: { '@type': 'Organization', name: 'BrijTech', url: SITE },
              mainEntityOfPage: url,
              image: ogImage,
              dateModified: post.date,
              keywords: post.tags.join(', '),
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
                  { '@type': 'ListItem', position: 2, name: 'Blog', item: SITE + '/blog' },
                  { '@type': 'ListItem', position: 3, name: post.title, item: url },
                ],
              },
              ],
            }
          : study
            ? {
                '@context': 'https://schema.org',
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
                  { '@type': 'ListItem', position: 2, name: 'Work', item: SITE + '/work' },
                  { '@type': 'ListItem', position: 3, name: study.title, item: url },
                ],
              }
          : CRUMB_NAMES[pathname]
            ? {
                '@context': 'https://schema.org',
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
                  { '@type': 'ListItem', position: 2, name: CRUMB_NAMES[pathname], item: url },
                ],
              }
            : null);

    if (!window.location.hash) window.scrollTo({ top: 0 });
  }, [pathname]);

  return null;
}

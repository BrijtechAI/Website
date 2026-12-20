import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SERVICES } from '../data/services';
import { POSTS } from '../data/posts';

const SITE = 'https://brijtech.in';

const ROUTES: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'BrijTech · AI Agents, Automation & Software Development, Working Worldwide',
    description:
      'BrijTech is a remote first AI and software development studio building web, mobile and AI products for clients worldwide. USD pricing, reply within 1 business day.',
  },
  '/about': {
    title: 'About BrijTech · Remote first Software Studio Working Worldwide',
    description:
      'BrijTech is a remote first studio working with clients worldwide on AI, web and mobile products, with daily overlap across your working day.',
  },
  '/services': {
    title: 'Services & USD Pricing · BrijTech',
    description:
      'AI agents, automation, custom software, web and mobile apps, cloud/DevOps, UI/UX and data from BrijTech, working worldwide. Projects start from $8,000.',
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
      'Interactive sample simulations of BrijTech AI agents: agent playground with approvals, multi agent swarm, computer use, RAG pipeline, prompt to product, memory graph and agentic OS.',
  },
  '/pricing': {
    title: 'Pricing · Fixed Scope from $8,000 | BrijTech',
    description:
      'Automation pilots from $8,000, product builds from $15,000, ongoing teams monthly. Fixed scope, USD pricing, ROI calculator included.',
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
      'Contact BrijTech about your AI, web or mobile project. We work with clients across time zones and reply within 1 business day.',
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
  { q: 'How long does a typical project take?', a: 'Project timelines vary based on complexity and scope. Simple web applications typically take 4-8 weeks, while complex enterprise solutions may take 3-6 months. We provide detailed timelines during our initial consultation.' },
  { q: 'What is your development process?', a: 'We follow an agile methodology with regular client communication. Our process includes discovery, planning, design, development, testing, and deployment phases with continuous feedback loops.' },
  { q: 'Do you provide ongoing support and maintenance?', a: 'Yes, we offer comprehensive support and maintenance packages including bug fixes, security updates, performance optimization, and feature enhancements.' },
  { q: 'Can you work with our existing team?', a: 'Absolutely! We can integrate with your existing development team, provide consulting services, or work as an extended team to supplement your capabilities.' },
];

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
  const { pathname } = useLocation();

  useEffect(() => {
    const service = SERVICES.find((s) => pathname === `/services/${s.slug}`);
    const post = POSTS.find((p) => pathname === `/blog/${p.slug}`);
    const route = service
      ? { title: service.seoTitle, description: service.seoDescription }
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
    const ogImage = service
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
        : service ? faqLd(service.faqs)
          : null);

    setJsonLd('page-jsonld',
      service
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
                  price: service.price,
                  description: service.priceLabel,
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
            }
          : null);

    if (!window.location.hash) window.scrollTo({ top: 0 });
  }, [pathname]);

  return null;
}

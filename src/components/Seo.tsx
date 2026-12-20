import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE = 'https://brijtech.in';

const ROUTES: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'BrijTech (India) — AI, Web & Mobile Development for Global Clients',
    description:
      'BrijTech is an AI and software development studio based in Bangalore, India, building web, mobile and AI products for clients in the US, UK, EU and Australia. USD pricing, reply within 1 business day.',
  },
  '/about': {
    title: 'About BrijTech — India-Based Software Studio Working Globally',
    description:
      'BrijTech is based in Bangalore, India and works remotely with clients in the US, UK, EU and Australia on AI, web and mobile products, with daily timezone overlap.',
  },
  '/services': {
    title: 'Services & USD Pricing — BrijTech India',
    description:
      'Custom software, web and mobile apps, cloud/DevOps, AI/ML automation and UI/UX from BrijTech, Bangalore, India. Projects typically start from $8,000.',
  },
  '/portfolio': {
    title: 'Example Projects — BrijTech India',
    description:
      'Illustrative examples of the kinds of AI, web and mobile products BrijTech builds for global clients. Ask us on a call for relevant, verifiable work.',
  },
  '/blog': {
    title: 'Blog — BrijTech India',
    description: 'Notes on AI, cloud, frontend, backend and security from the BrijTech team in Bangalore, India.',
  },
  '/careers': {
    title: 'Careers — BrijTech India',
    description: 'Open roles at BrijTech, an AI and software studio based in Bangalore, India, working with clients worldwide.',
  },
  '/contact': {
    title: 'Contact BrijTech — Book a Free Consultation',
    description:
      'Contact BrijTech in Bangalore, India about your AI, web or mobile project. Clients in the US, UK, EU and Australia; we reply within 1 business day.',
  },
  '/privacy': {
    title: 'Privacy Policy — BrijTech',
    description: 'How BrijTech (Bangalore, India) collects, uses and protects personal information.',
  },
  '/terms': {
    title: 'Terms of Service — BrijTech',
    description: 'Terms governing use of the BrijTech website and services.',
  },
  '/cookies': {
    title: 'Cookie Policy — BrijTech',
    description: 'How BrijTech uses cookies on brijtech.in.',
  },
  '/security': {
    title: 'Security Practices — BrijTech',
    description: 'Practical security practices BrijTech applies to client projects, and how to report a security issue.',
  },
};

const FAQ = [
  {
    question: 'How long does a typical project take?',
    answer:
      'Project timelines vary based on complexity and scope. Simple web applications typically take 4-8 weeks, while complex enterprise solutions may take 3-6 months. We provide detailed timelines during our initial consultation.',
  },
  {
    question: 'What is your development process?',
    answer:
      'We follow an agile methodology with regular client communication. Our process includes discovery, planning, design, development, testing, and deployment phases with continuous feedback loops.',
  },
  {
    question: 'Do you provide ongoing support and maintenance?',
    answer:
      'Yes, we offer comprehensive support and maintenance packages including bug fixes, security updates, performance optimization, and feature enhancements.',
  },
  {
    question: 'Can you work with our existing team?',
    answer:
      'Absolutely! We can integrate with your existing development team, provide consulting services, or work as an extended team to supplement your capabilities.',
  },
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

/** Per-route title/description/canonical for this SPA (no SSR yet). */
export default function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const route = ROUTES[pathname] ?? ROUTES['/'];
    const url = SITE + (pathname === '/' ? '/' : pathname);
    document.title = route.title;
    setMeta('meta[name="description"]', 'content', route.description);
    setMeta('link[rel="canonical"]', 'href', url);
    setMeta('meta[property="og:title"]', 'content', route.title);
    setMeta('meta[property="og:description"]', 'content', route.description);
    setMeta('meta[property="og:url"]', 'content', url);
    setMeta('meta[name="twitter:title"]', 'content', route.title);
    setMeta('meta[name="twitter:description"]', 'content', route.description);

    document.getElementById('faq-jsonld')?.remove();
    if (pathname === '/contact') {
      const script = document.createElement('script');
      script.id = 'faq-jsonld';
      script.type = 'application/ld+json';
      script.text = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQ.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      });
      document.head.appendChild(script);
    }
    window.scrollTo({ top: 0 });
  }, [pathname]);

  return null;
}

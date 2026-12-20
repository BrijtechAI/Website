/**
 * Postbuild prerender for crawlers and AI bots.
 * Writes dist/<route>/index.html for every route with correct title,
 * meta, canonical, OG image and JSON-LD, plus meaningful body content
 * inside #root. React createRoot replaces that content on load, so
 * visitors get the full SPA and bots get readable pages without JS.
 * GitHub Pages serves folder index.html on direct nested visits.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://brijtech.in';
const template = readFileSync(join(root, 'dist', 'index.html'), 'utf8');

const servicesText = readFileSync(join(root, 'src/data/services.ts'), 'utf8');
const services = [...servicesText.matchAll(
  /slug: '([^']+)', n: '[^']+', title: '([^']+)', serif: '([^']+)', dark: (?:true|false),\s+short: '([^']+)',\s+hero: '([^']+)'.*?price: (\d+), priceLabel: '([^']+)'.*?seoTitle: '([^']+)',\s+seoDescription: '([^']+)'/gs,
)].map((m) => ({
  slug: m[1], title: m[2], serif: m[3], short: m[4], hero: m[5],
  price: Number(m[6]), priceLabel: m[7], seoTitle: m[8], seoDescription: m[9],
}));

const postsText = readFileSync(join(root, 'src/data/posts.ts'), 'utf8');
const posts = [...postsText.matchAll(
  /slug: "([^"]+)",\s+title: "([^"]+)",\s+excerpt: "([^"]+)".*?date: "([^"]+)".*?author: "([^"]+)"/gs,
)].map((m) => ({ slug: m[1], title: m[2], excerpt: m[3], date: m[4], author: m[5] }));

const caseText = readFileSync(join(root, 'src/data/caseStudies.ts'), 'utf8');
const caseStudies = [...caseText.matchAll(
  /slug: '([^']+)',\s+title: '([^']+)',\s+sector: '([^']+)',.*?summary:\s+'([^']+)',\s+description:\s+'([^']+)'/gs,
)].map((m) => ({ slug: m[1], title: m[2], sector: m[3], summary: m[4], description: m[5] }));

if (services.length !== 6 || posts.length !== 6 || caseStudies.length !== 3) {
  throw new Error(`Prerender data parse failed: ${services.length} services, ${posts.length} posts, ${caseStudies.length} case studies`);
}

const NAV = [
  ['Home', '/'], ['Services', '/services'], ['Showcase', '/showcase'],
  ['Work', '/work'], ['Pricing', '/pricing'], ['Blog', '/blog'],
  ['About', '/about'], ['Careers', '/careers'], ['Contact', '/contact'],
];

const ROUTES = [
  { path: '/', og: 'home', title: 'BrijTech · AI Agents, Automation & Software, Worldwide',
    description: 'Remote first AI and software studio building agents, automation, web and mobile products worldwide. USD pricing, reply within 1 business day.',
    h1: 'We build AI agents, automations and products that do the work.',
    body: 'BrijTech is a remote first AI first development studio working worldwide. We build AI agents, automation, custom software, web and mobile apps, cloud and DevOps, UI/UX and data products. Start with a free Automation Audit checklist or a two week Agent Pilot, fixed scope and quoted in writing. Projects start from $8,000, reply within 1 business day.' },
  { path: '/about', og: 'about', title: 'About BrijTech · Remote First Software Studio',
    description: 'BrijTech is a remote first studio working with clients worldwide on AI, web and mobile products, with daily overlap across your working day.',
    h1: 'One team, working worldwide.',
    body: 'BrijTech is a remote first AI and software studio. One senior team designs, builds and launches AI agents, automation and software for clients worldwide, with daily overlap with your working day and honest, illustrative labelling of work examples.' },
  { path: '/services', og: 'services', title: 'Services & USD Pricing · BrijTech',
    description: 'AI agents, automation, custom software, web and mobile apps, cloud/DevOps, UI/UX and data from BrijTech, working worldwide. Projects start from $8,000.',
    h1: 'Six services, one senior team.',
    body: 'AI Agents from $20,000. Automation pilot from $8,000. Custom Software from $15,000. Web and Mobile Apps from $12,000. Cloud and DevOps from $10,000. UI/UX and Data from $8,000. Fixed scope, USD pricing, human approval built in.' },
  { path: '/work', og: 'work', title: 'Work · Illustrative Projects | BrijTech',
    description: 'Illustrative examples of the AI, web and mobile products BrijTech builds. Ask on a call for verifiable, relevant work.',
    h1: 'Illustrative work, honestly labelled.',
    body: 'Examples of the kinds of AI, web and mobile systems BrijTech builds, labelled as illustrative rather than dressed up as client proof. Ask on a call for verifiable, relevant experience.' },
  { path: '/portfolio', og: 'portfolio', title: 'Work · Illustrative Projects | BrijTech',
    description: 'Illustrative examples of the AI, web and mobile products BrijTech builds. Ask on a call for verifiable, relevant work.',
    h1: 'Illustrative work, honestly labelled.',
    body: 'Examples of the kinds of AI, web and mobile systems BrijTech builds, labelled as illustrative rather than dressed up as client proof.' },
  { path: '/showcase', og: 'showcase', title: 'Agentic Showcase · Live AI Agent Demos | BrijTech',
    description: 'Interactive sample demos of BrijTech AI agents: playground with approvals, agent swarm, computer use, RAG, prompt to product and memory graph.',
    h1: 'Agents, live on stage.',
    body: 'Interactive sample simulations: a live agent playground with approval checkpoints, a multi agent swarm in Three.js, a computer use demo, a RAG pipeline, prompt to product, an agent memory graph and an agentic OS panel. All demos are labelled samples, no real data is sent.' },
  { path: '/pricing', og: 'pricing', title: 'Pricing · Fixed Scope from $8,000 | BrijTech',
    description: 'Automation pilots from $8,000, product builds from $15,000, ongoing teams monthly. Fixed scope, USD pricing, ROI calculator included.',
    h1: 'Fixed scope, known price.',
    body: 'Automation pilot from $8,000. Product build from $15,000. Ongoing team monthly. Two week Agent Pilot, fixed scope and quoted after a free Automation Audit. ROI calculator included so you can run your own numbers.' },
  { path: '/blog', og: 'blog', title: 'Blog · AI Agents, Automation & Software Notes | BrijTech',
    description: 'Practical notes on AI agents, automation, cloud, frontend, backend and security from the remote first BrijTech team.',
    h1: 'Notes on agents and software.',
    body: 'Practical articles on AI in software development, cloud native architecture, React, cybersecurity, APIs and low code platforms, written by the BrijTech team.' },
  { path: '/careers', og: 'careers', title: 'Careers · BrijTech',
    description: 'Open remote roles at BrijTech, an AI and software studio working with clients worldwide.',
    h1: 'Build agents with us.',
    body: 'Open remote roles at BrijTech across engineering, design and product. Each role on the careers page has a direct apply link by email.' },
  { path: '/contact', og: 'contact', title: 'Contact BrijTech · Book a Free Consultation',
    description: 'Contact BrijTech about your AI, web or mobile project. We work with clients across time zones and reply within 1 business day.',
    h1: 'Tell us what to automate.',
    body: 'Email support@brijtech.in, call or WhatsApp +91 9782174123, or book a free 30 minute consultation. We reply within 1 business day and work worldwide with daily overlap with your working day.' },
  { path: '/privacy', og: 'privacy', title: 'Privacy Policy · BrijTech',
    description: 'How BrijTech collects, uses and protects personal information.',
    h1: 'Privacy policy.', body: 'How BrijTech collects, uses and protects personal information on brijtech.in and in client projects.' },
  { path: '/terms', og: 'terms', title: 'Terms of Service · BrijTech',
    description: 'Terms governing use of the BrijTech website and services.',
    h1: 'Terms of service.', body: 'Terms governing use of the BrijTech website and services.' },
  { path: '/cookies', og: 'cookies', title: 'Cookie Policy · BrijTech',
    description: 'How BrijTech uses cookies on brijtech.in.',
    h1: 'Cookie policy.', body: 'BrijTech loads analytics cookies only after you accept them in the cookie banner. You can decline or change your choice anytime from Cookie settings in the footer.' },
  { path: '/security', og: 'security', title: 'Security Practices · BrijTech',
    description: 'Practical security practices BrijTech applies to client projects, and how to report a security issue.',
    h1: 'Security practices.', body: 'Practical security practices BrijTech applies to client projects, including data boundaries, access control, audit logs and how to report a security issue.' },
  ...services.map((s) => ({
    path: `/services/${s.slug}`, og: `service-${s.slug}`,
    title: s.seoTitle, description: s.seoDescription,
    h1: `${s.title}, ${s.serif}.`,
    body: `${s.short} ${s.hero} ${s.priceLabel}.`,
    jsonLd: {
      '@context': 'https://schema.org', '@type': 'Service', name: s.title,
      description: s.seoDescription, url: `${SITE}/services/${s.slug}`,
      provider: { '@type': 'Organization', name: 'BrijTech', url: SITE },
      areaServed: 'Worldwide',
      offers: { '@type': 'Offer', priceCurrency: 'USD', price: s.price, description: s.priceLabel },
    },
  })),
  ...caseStudies.map((c) => ({
    path: `/work/${c.slug}`, og: `case-${c.slug}`,
    title: `${c.title} · Sample Case Study | BrijTech`, description: c.description,
    h1: c.title,
    body: `Illustrative case study, a sample scenario not a client engagement. ${c.summary} Outcomes on the page are targets we would agree and measure, not achieved results.`,
  })),
  ...posts.map((p) => ({
    path: `/blog/${p.slug}`, og: `blog-${p.slug}`,
    title: `${p.title} · BrijTech Blog`, description: p.excerpt,
    h1: p.title,
    body: `${p.excerpt} Published ${p.date} by ${p.author}. Read the full article on the BrijTech blog.`,
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org', '@type': 'Article', headline: p.title,
      description: p.excerpt, datePublished: p.date, dateModified: p.date,
      author: { '@type': 'Organization', name: p.author },
      publisher: { '@type': 'Organization', name: 'BrijTech', url: SITE },
      mainEntityOfPage: `${SITE}/blog/${p.slug}`,
      image: `${SITE}/og/blog-${p.slug}.png`,
    },
  })),
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function render(route) {
  const url = SITE + (route.path === '/' ? '/' : route.path);
  const og = `${SITE}/og/${route.og}.png`;
  let html = template;
  html = html.replace(/<title>.*?<\/title>/, `<title>${esc(route.title)}</title>`);
  html = html.replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(route.description)}$2`);
  html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`);
  html = html.replace(/(<meta property="og:type" content=")[^"]*(")/, `$1${route.type || 'website'}$2`);
  html = html.replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`);
  html = html.replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(route.title)}$2`);
  html = html.replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(route.description)}$2`);
  html = html.replace(/(<meta property="og:image" content=")[^"]*(")/, `$1${og}$2`);
  html = html.replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(route.title)}$2`);
  html = html.replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${esc(route.description)}$2`);
  html = html.replace(/(<meta name="twitter:image" content=")[^"]*(")/, `$1${og}$2`);
  if (route.jsonLd) {
    html = html.replace('</head>', `    <script type="application/ld+json">${JSON.stringify(route.jsonLd)}</script>\n  </head>`);
  }
  const nav = NAV.map(([label, to]) => `<a href="${to}" style="color:#111;margin-right:18px">${label}</a>`).join('');
  const serviceLinks = services
    .map((s) => `<li><a href="/services/${s.slug}" style="color:#111">${esc(s.title)}</a>: ${esc(s.short)}</li>`)
    .join('');
  const content = `<div style="background:#f7f7f5;color:#111;font-family:system-ui,sans-serif;padding:48px 24px;max-width:960px;margin:0 auto">
      <p style="font-weight:800;font-size:28px">brijtech<span style="color:#ff6a13">.</span></p>
      <nav aria-label="Primary" style="margin:18px 0 36px">${nav}</nav>
      <h1 style="font-size:44px;line-height:1.05;letter-spacing:-0.02em">${esc(route.h1)}</h1>
      <p style="font-size:18px;line-height:1.6;color:#333">${esc(route.body)}</p>
      <h2 style="margin-top:36px">Services</h2>
      <ul style="line-height:1.7">${serviceLinks}</ul>
      <p style="margin-top:32px"><a href="/contact" style="color:#ff6a13;font-weight:700">Start a project</a> · <a href="/pricing" style="color:#111">Pricing</a> · <a href="/showcase" style="color:#111">Agentic showcase</a></p>
      <p style="color:#555">Email support@brijtech.in · Call or WhatsApp +91 9782174123 · Reply within 1 business day · Working worldwide</p>
    </div>`;
  html = html.replace('<div id="root"></div>', `<div id="root">${content}</div>`);
  return html;
}

for (const route of ROUTES) {
  const dir = route.path === '/' ? join(root, 'dist') : join(root, 'dist', route.path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), render(route));
}
console.log(`Prerendered ${ROUTES.length} routes with crawler content.`);

export interface ServiceFaq { q: string; a: string }
export interface Service {
  slug: string;
  n: string;
  title: string;
  serif: string;
  short: string;
  hero: string;
  price: number;
  priceLabel: string;
  timeline: string;
  dark: boolean;
  build: { title: string; body: string }[];
  deliverables: string[];
  process: { step: string; body: string }[];
  stack: string[];
  faqs: ServiceFaq[];
  seoTitle: string;
  seoDescription: string;
}

const PROCESS = (a: string, b: string, c: string, d: string) => [
  { step: 'Map', body: a },
  { step: 'Build', body: b },
  { step: 'Approve', body: c },
  { step: 'Launch', body: d },
];

export const SERVICES: Service[] = [
  {
    slug: 'ai-agents', n: '01', title: 'AI Agents', serif: 'that act', dark: true,
    short: 'Agents that qualify leads, answer support and update your CRM, with human approval where it matters.',
    hero: 'An agent is not a chatbot with a new name. It reads a trigger, calls your tools, drafts the action, asks a human when the stakes are real, and logs every step. We build that loop around one workflow at a time, so value shows up in weeks, not in a slide deck.',
    price: 20000, priceLabel: 'AI agents & ML from $20,000', timeline: 'Pilot in weeks, full build 10 to 20 weeks',
    build: [
      { title: 'Lead follow up agents', body: 'New enquiry lands, the agent enriches it, checks the CRM, drafts a reply in your tone and proposes meeting slots. A human approves anything customer facing until you trust the loop.' },
      { title: 'Support copilots', body: 'Grounded in your help centre, tickets and product docs, the copilot drafts answers with sources attached. Your team edits and sends, or lets it handle the repetitive tier directly.' },
      { title: 'Internal ops agents', body: 'Invoice chasing, status updates, report assembly, data entry between tools. The unglamorous work that eats afternoons, done quietly and logged to the last step.' },
      { title: 'Document agents', body: 'Contracts, forms, PDFs and inboxes in; structured data, summaries and next actions out, routed into the systems your team already uses.' },
    ],
    deliverables: ['Process map and agent design', 'Tool integrations (CRM, email, calendar, chat)', 'Human approval steps and guardrails', 'Audit log for every action', 'Testing against real examples', 'Documentation and team handover'],
    process: PROCESS('We shadow one workflow and mark every step: trigger, decision, tool, approval.', 'Agent, tools and guardrails built in weekly demos you can click.', 'Your team approves real outputs; we tune tone, thresholds and escalation.', 'Go live with monitoring, logs and a clear owner on your side.'),
    stack: ['OpenAI', 'Python', 'Node.js', 'RAG pipelines', 'WhatsApp API', 'CRM APIs'],
    faqs: [
      { q: 'Will the agent send things without approval?', a: 'Only if you ask it to. We start with human approval on anything customer facing, then relax step by step as the logs earn trust.' },
      { q: 'Does our data train someone else’s model?', a: 'No. We design around your accounts and your data boundaries, with retrieval over your documents rather than training on them.' },
      { q: 'How fast can a first agent be live?', a: 'A single well scoped workflow is typically a pilot measured in weeks. Larger multi agent systems are phased so each phase ships something usable.' },
    ],
    seoTitle: 'AI Agent Development · BrijTech',
    seoDescription: 'BrijTech builds AI agents for lead follow up, support and operations, with human approval and audit logs. Remote first, working worldwide, from $20,000.',
  },
  {
    slug: 'automation', n: '02', title: 'Automation', serif: 'end to end', dark: false,
    short: 'WhatsApp, email, CRM, sheets and billing wired into one workflow that runs itself.',
    hero: 'Most automation projects fail because they automate the tool, not the process. We map the process first, who does what, where it stalls, what “done” means, then wire WhatsApp, email, CRM, sheets and billing into one flow with a human checkpoint where judgement lives.',
    price: 8000, priceLabel: 'Automation pilot from $8,000', timeline: 'Pilot scoped in week one',
    build: [
      { title: 'WhatsApp + CRM workflows', body: 'Enquiries, reminders, order updates and follow ups on the channel customers actually answer, written back to your CRM automatically.' },
      { title: 'Document processing', body: 'Invoices, forms and PDFs read, checked and filed into your systems, exceptions routed to a person instead of silently failing.' },
      { title: 'Reporting pipelines', body: 'The Monday morning spreadsheet, assembled by a workflow instead of a person: pulled, cleaned, summarised and delivered where the team reads it.' },
      { title: 'Approval chains', body: 'Quotes, discounts, refunds and releases routed to the right approver with context attached, chased automatically, logged permanently.' },
    ],
    deliverables: ['Workflow map with owners and checkpoints', 'Integrations across your existing stack', 'Error handling and exception routing', 'Run logs and alerting', 'Team training and documentation'],
    process: PROCESS('We trace one workflow end to end and price the pilot in week one.', 'Workflow built and tested against real cases, including the messy ones.', 'Your team runs it in parallel with the manual process until it proves out.', 'Manual step retired, monitoring on, next workflow queued.'),
    stack: ['n8n', 'Make', 'Zapier', 'WhatsApp API', 'HubSpot', 'Slack', 'Google Workspace'],
    faqs: [
      { q: 'Do we need to replace our current tools?', a: 'Almost never. Automation works best across the stack you already have; we integrate rather than rip and replace.' },
      { q: 'What happens when a workflow fails?', a: 'It fails loudly: the run is logged, the exception is routed to a named person, and nothing customer facing goes out half-finished.' },
      { q: 'Can we start small?', a: 'Yes, that is the model. One workflow, fixed scope, from $8,000, live in weeks. Expand when it pays for itself.' },
    ],
    seoTitle: 'Business Process Automation · BrijTech',
    seoDescription: 'WhatsApp, CRM, document and reporting automation from BrijTech. Fixed scope pilot from $8,000, remote first and working worldwide.',
  },
  {
    slug: 'custom-software', n: '03', title: 'Custom Software', serif: 'built to last', dark: false,
    short: 'Platforms, portals and internal systems in React, Node and Python, boring reliability, interesting outcomes.',
    hero: 'Off-the-shelf software is a great servant and a poor strategy. When the workflow is your advantage, we build the platform around it: React front ends, Node and Python services, clean APIs, and architecture you can hand to any competent team later, including your own.',
    price: 15000, priceLabel: 'Custom software from $15,000', timeline: '8 to 16 weeks typical',
    build: [
      { title: 'SaaS platforms', body: 'Multi tenant products with billing, roles, admin and the unsexy essentials, password resets, audit trails, exports, done properly from day one.' },
      { title: 'Portals and internal systems', body: 'Customer portals, ops consoles and back office tools that replace the spreadsheet and email status quo your team has outgrown.' },
      { title: 'API integrations', body: 'Payments, CRMs, ERPs, logistics, identity, integrated with contracts, retries and observability, not hopeful glue code.' },
      { title: 'Legacy modernisation', body: 'Strangler-fig migrations off ageing stacks, in slices your business can absorb, without a big-bang rewrite gamble.' },
    ],
    deliverables: ['Architecture and technical roadmap', 'Design system and product UI', 'Tested, documented codebase you own', 'CI/CD and environments', 'Launch support and handover'],
    process: PROCESS('Discovery: users, workflows, constraints, and what “done” looks like in writing.', 'Weekly builds on a staging URL, you click progress, not status reports.', 'UAT with your team against acceptance criteria agreed upfront.', 'Launch, monitoring and a support plan priced before we start.'),
    stack: ['React', 'TypeScript', 'Node.js', 'Python', 'PostgreSQL', 'Redis'],
    faqs: [
      { q: 'Do we own the code?', a: 'Yes, code, infrastructure definitions and documentation are yours, in your repositories, from the start.' },
      { q: 'Can you work with our existing team?', a: 'Yes. We regularly build alongside in house engineers, or hand over cleanly with documentation and pairing sessions.' },
      { q: 'What does a typical build cost?', a: 'Custom software starts from $15,000, with most first releases scoped as an MVP in the 8 to 16 week range. Fixed scope, known price.' },
    ],
    seoTitle: 'Custom Software Development · BrijTech',
    seoDescription: 'Custom platforms, portals and internal systems from BrijTech, from $15,000. Remote first studio working worldwide, reply within 1 business day.',
  },
  {
    slug: 'web-mobile-apps', n: '04', title: 'Web & Mobile', serif: 'people keep', dark: true,
    short: 'Next.js web apps and React Native / Flutter mobile apps, designed and shipped by one team.',
    hero: 'One team designs it, builds it and publishes it, web, iOS and Android, so nothing is lost between a design file, a web build and a mobile port. Fast pages, honest analytics, and an app store submission handled for you.',
    price: 12000, priceLabel: 'Web & mobile from $12,000', timeline: '6 to 12 weeks typical',
    build: [
      { title: 'Web applications', body: 'Next.js products with server rendering where it helps, edge caching where it counts, and Core Web Vitals treated as a feature.' },
      { title: 'Cross platform mobile apps', body: 'React Native or Flutter, chosen for your product, one codebase, native feel, both stores, over-the-air updates where appropriate.' },
      { title: 'PWAs', body: 'Installable web apps for audiences who will never visit an app store: offline-tolerant, fast, and cheap to distribute.' },
      { title: 'App-store publishing', body: 'Listings, screenshots, review responses and release trains, the last mile that quietly eats launch weeks, handled.' },
    ],
    deliverables: ['Product design and design system', 'Web and/or mobile codebase you own', 'Analytics and crash reporting', 'Store listings and submission', 'Launch and iteration support'],
    process: PROCESS('We define the smallest lovable release and the metrics that judge it.', 'Design and build in weekly demos on real devices.', 'Beta with real users; fix what they actually trip on.', 'Store submission, launch, and a prioritised iteration backlog.'),
    stack: ['Next.js', 'React Native', 'Flutter', 'TypeScript', 'Tailwind CSS'],
    faqs: [
      { q: 'React Native or Flutter?', a: 'It depends on your team, integrations and design ambitions. We recommend in writing during discovery, and we build both.' },
      { q: 'Can you redesign our existing app?', a: 'Yes. We audit the current product, keep what users love, and rebuild the rest in slices rather than a risky relaunch.' },
      { q: 'What does it cost to start?', a: 'Web and mobile builds start from $12,000, typically 6 to 12 weeks for a first release.' },
    ],
    seoTitle: 'Web & Mobile App Development · BrijTech',
    seoDescription: 'Next.js web apps and React Native / Flutter mobile apps from BrijTech, from $12,000. One team from design to app store launch, working worldwide.',
  },
  {
    slug: 'cloud-devops', n: '05', title: 'Cloud & DevOps', serif: 'without drama', dark: false,
    short: 'AWS, Azure and GCP with Kubernetes, CI/CD and infrastructure as code. Deploys you can repeat.',
    hero: 'Cloud bills nobody can read and deploys nobody dares repeat are a choice, not a law of nature. We set up infrastructure as code, pipelines that test before they ship, and observability that answers “what broke?” before customers do.',
    price: 10000, priceLabel: 'Cloud & DevOps from $10,000', timeline: '4 to 8 weeks typical',
    build: [
      { title: 'Cloud migration', body: 'Lift, shift and then improve, in that order, with rollback plans and a bill you can forecast before you move.' },
      { title: 'CI/CD pipelines', body: 'Every merge tested, built and deployed the same way, with preview environments so review happens on a URL, not in imagination.' },
      { title: 'Kubernetes, when it earns it', body: 'Orchestration for workloads that need it, and honest advice when a simpler platform would serve you better.' },
      { title: 'Cost & reliability reviews', body: 'We read the bill and the error logs, then hand you a prioritised list: what to fix, what it saves, what it risks.' },
    ],
    deliverables: ['Infrastructure as code in your repos', 'CI/CD with preview environments', 'Monitoring, alerting and runbooks', 'Cost report with concrete savings', 'Team walkthrough and documentation'],
    process: PROCESS('Audit: architecture, bill, deploy process and failure modes.', 'Pipelines and infrastructure built alongside your current setup.', 'Game-day: break it on purpose, watch the alerts work.', 'Cutover with rollback ready, then steady-state support options.'),
    stack: ['AWS', 'Azure', 'GCP', 'Kubernetes', 'Terraform', 'Docker', 'GitHub Actions'],
    faqs: [
      { q: 'Which cloud should we be on?', a: 'The one your team can operate and your customers’ data rules allow. We work across AWS, Azure and GCP and recommend in writing.' },
      { q: 'Can you reduce our cloud bill?', a: 'Often, yes, rightsizing, scheduling and architecture changes usually beat renegotiating. A review tells you exactly where.' },
      { q: 'What does an engagement cost?', a: 'Cloud and DevOps work starts from $10,000, typically 4 to 8 weeks for a migration or pipeline build.' },
    ],
    seoTitle: 'Cloud & DevOps Services · BrijTech',
    seoDescription: 'AWS, Azure and GCP, Kubernetes, CI/CD and infrastructure as code from BrijTech, from $10,000. Remote first, working worldwide.',
  },
  {
    slug: 'ui-ux-data', n: '06', title: 'UI/UX & Data', serif: 'that converts', dark: false,
    short: 'Product strategy, design systems and analytics dashboards that turn data into decisions.',
    hero: 'Design that cannot be built is decoration; dashboards nobody reads are wallpaper. We pair product strategy and design systems with analytics that answer the questions your team actually asks on Monday morning.',
    price: 8000, priceLabel: 'UI/UX & data from $8,000', timeline: '4 to 8 weeks typical',
    build: [
      { title: 'UX research & strategy', body: 'Interviews, journey maps and prototypes tested with real users before engineering spends a sprint building the wrong thing beautifully.' },
      { title: 'Design systems', body: 'Tokens, components and documentation your engineers will actually use, in Figma and in code, kept in sync.' },
      { title: 'BI dashboards', body: 'The five numbers that run the business, on one screen, from sources that agree with each other.' },
      { title: 'Real time analytics', body: 'Event pipelines and live views for operations that cannot wait for last night’s batch job.' },
    ],
    deliverables: ['Research findings and journey maps', 'Clickable prototypes, user-tested', 'Design system (Figma + code tokens)', 'Dashboard build and data model', 'Handover and training'],
    process: PROCESS('We learn the users and the decisions the product must support.', 'Prototypes and dashboard drafts in weekly reviews.', 'Test with real users; measure before polishing.', 'Ship the system, train the team, iterate on evidence.'),
    stack: ['Figma', 'Design tokens', 'dbt', 'PostgreSQL', 'Metabase', 'React'],
    faqs: [
      { q: 'Can you design without building?', a: 'Yes, design-only engagements are common, with developer-ready files and a system your team can implement.' },
      { q: 'Our data is a mess. Still worth it?', a: 'That is usually the point. We start with the data model and definitions, so dashboards stop disagreeing with each other.' },
      { q: 'What does it cost?', a: 'UI/UX and data engagements start from $8,000, typically 4 to 8 weeks.' },
    ],
    seoTitle: 'UI/UX Design & Data Analytics · BrijTech',
    seoDescription: 'Product strategy, design systems and analytics dashboards from BrijTech, from $8,000. Remote first studio working worldwide.',
  },
];

export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);

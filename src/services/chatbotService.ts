// BrijTech assistant: local intent engine grounded in the current website,
// with an optional backend proxy for open ended questions. No secrets in
// the frontend. The local engine always works offline.

export interface ChatLink {
  label: string;
  to: string;
  external?: boolean;
}

export interface ChatReply {
  text: string;
  links: ChatLink[];
  suggestions: string[];
}

const CALENDLY = 'https://calendly.com/brijtech-support/30min';
const WHATSAPP = 'https://wa.me/919782174123?text=' + encodeURIComponent('Hello BrijTech, I would like to talk about a project.');
const LINKEDIN = 'https://www.linkedin.com/company/brijtech';

export const SITE_FACTS = {
  email: 'support@brijtech.in',
  phone: '+91 9782174123',
  calendly: CALENDLY,
  services: [
    { title: 'AI Agents', to: '/services/ai-agents', scope: 'quoted after a free audit', note: 'Lead follow up, support copilots, document and ops agents with human approval and audit logs.' },
    { title: 'Automation', to: '/services/automation', scope: 'quoted after a free audit', note: 'WhatsApp, email, CRM, sheets and billing wired into one workflow.' },
    { title: 'Custom Software', to: '/services/custom-software', scope: 'quoted after a free audit', note: 'Platforms, portals and internal systems in React, Node and Python.' },
    { title: 'Web and Mobile Apps', to: '/services/web-mobile-apps', scope: 'quoted after a free audit', note: 'Next.js web apps and React Native or Flutter mobile apps.' },
    { title: 'Cloud and DevOps', to: '/services/cloud-devops', scope: 'quoted after a free audit', note: 'AWS, Azure and GCP with Kubernetes, CI/CD and infrastructure as code.' },
    { title: 'UI/UX and Data', to: '/services/ui-ux-data', scope: 'quoted after a free audit', note: 'Product strategy, design systems and analytics dashboards.' },
  ],
};

const has = (m: string, words: string[]) => words.some((w) => m.includes(w));

function reply(text: string, links: ChatLink[] = [], suggestions: string[] = []): ChatReply {
  return { text, links, suggestions };
}

const DEFAULT_SUGGESTIONS = ['What services do you offer?', 'What does it cost?', 'Start a project'];

export class ChatbotService {
  private static readonly PROXY_URL = (import.meta as any).env.VITE_CHATBOT_PROXY_URL as string | undefined;

  static greeting(): ChatReply {
    return reply(
      'Hello, I am the BrijTech assistant. Ask me about AI agents, automation, software, pricing or timelines. You can also start a project brief here in three quick questions.',
      [],
      DEFAULT_SUGGESTIONS,
    );
  }

  /** Deterministic, website grounded answers. Returns null for open ended input. */
  static localReply(raw: string): ChatReply | null {
    const m = raw.toLowerCase().trim();

    if (/^(hi|hello|hey|namaste)\b/.test(m)) return this.greeting();

    if (has(m, ['price', 'pricing', 'cost', 'budget', 'how much', 'charge', 'quote', 'estimate', 'roi', 'payback'])) {
      return reply(
        'We do not publish starting prices. Every engagement is fixed scope and quoted in writing after a free audit, so the price matches your workflow rather than a generic tier. The pricing page explains the options and has an ROI calculator you can run with your own numbers.',
        [
          { label: 'Pricing and ROI calculator', to: '/pricing' },
          { label: 'Start a project', to: '/contact' },
        ],
        ['How long does a project take?', 'Start a project', 'Book a call'],
      );
    }

    if (has(m, ['agent', 'chatbot', 'copilot', 'llm', 'rag', 'ai solution', 'artificial intelligence'])) {
      return reply(
        'We build AI agents that do real work in your tools: lead follow up, support copilots, document processing and internal ops. Every agent starts with human approval on customer facing actions and logs each step, so your team stays in control. A pilot is scoped around one workflow first and quoted after a free audit.',
        [
          { label: 'AI Agents service', to: '/services/ai-agents' },
          { label: 'Build my agent', to: '/#builder' },
        ],
        ['What does it cost?', 'How does the process work?', 'Start a project'],
      );
    }

    if (has(m, ['automat', 'workflow', 'whatsapp', 'crm', 'zapier', 'n8n', 'manual work', 'busywork'])) {
      return reply(
        'Automation is our fastest way in: one workflow, fixed scope, quoted after a free audit. We wire WhatsApp, email, CRM, sheets and billing together, with a human checkpoint where judgement matters and alerts when anything fails.',
        [
          { label: 'Automation service', to: '/services/automation' },
          { label: 'ROI calculator', to: '/pricing' },
        ],
        ['What does it cost?', 'Build my agent', 'Start a project'],
      );
    }

    if (has(m, ['app', 'mobile', 'ios', 'android', 'flutter', 'react native', 'website', 'web app', 'platform', 'portal', 'saas', 'software', 'mvp'])) {
      const mobile = has(m, ['app', 'mobile', 'ios', 'android', 'flutter']);
      return reply(
        mobile
          ? 'We build web and mobile apps with one team: Next.js on the web, React Native or Flutter on mobile, including app store publishing. Web and mobile is quoted after scoping, typically 6 to 12 weeks.'
          : 'We build custom software around your workflow: platforms, portals and internal systems in React, Node and Python, with clean APIs your own team can take over later. Custom software is quoted after scoping, typically 8 to 16 weeks.',
        [
          { label: mobile ? 'Web and Mobile Apps' : 'Custom Software', to: mobile ? '/services/web-mobile-apps' : '/services/custom-software' },
          { label: 'See pricing', to: '/pricing' },
        ],
        ['How long does it take?', 'What does it cost?', 'Start a project'],
      );
    }

    if (has(m, ['cloud', 'devops', 'aws', 'azure', 'kubernetes', 'deploy', 'hosting', 'infrastructure'])) {
      return reply(
        'Cloud and DevOps is quoted after scoping: AWS, Azure or GCP with Kubernetes, CI/CD and infrastructure as code, so deploys are repeatable and bills are readable. Typical timeline is 4 to 8 weeks.',
        [{ label: 'Cloud and DevOps', to: '/services/cloud-devops' }],
        ['What services do you offer?', 'Start a project'],
      );
    }

    if (has(m, ['design', 'ui', 'ux', 'dashboard', 'analytics', 'data'])) {
      return reply(
        'UI/UX and data is quoted after scoping: product strategy, design systems and analytics dashboards that turn raw data into decisions your team actually makes. Typical timeline is 4 to 8 weeks.',
        [{ label: 'UI/UX and Data', to: '/services/ui-ux-data' }],
        ['What services do you offer?', 'Start a project'],
      );
    }

    if (has(m, ['service', 'what do you do', 'offer', 'capabilit', 'help with'])) {
      const list = SITE_FACTS.services.map((s) => s.title).join(', ');
      return reply(
        `Six services, one team: ${list}. Each service page lists deliverables, process and FAQs.`,
        [
          { label: 'All services', to: '/services' },
          { label: 'AI Agents', to: '/services/ai-agents' },
          { label: 'Automation', to: '/services/automation' },
        ],
        ['What does it cost?', 'Build my agent', 'Start a project'],
      );
    }

    if (has(m, ['timeline', 'how long', 'duration', 'when can', 'deadline', 'weeks'])) {
      return reply(
        'Typical timelines: automation pilot scoped in week one, cloud and UI/UX 4 to 8 weeks, web and mobile 6 to 12 weeks, custom software 8 to 16 weeks, AI agents pilot in weeks with a full build of 10 to 20 weeks. We phase work so something usable ships early.',
        [
          { label: 'See services', to: '/services' },
          { label: 'Start a project', to: '/contact' },
        ],
        ['How does the process work?', 'What does it cost?'],
      );
    }

    if (has(m, ['process', 'how do you work', 'how does it work', 'steps', 'method'])) {
      return reply(
        'Four steps: Map, Build, Approve, Launch. We shadow one workflow, build in weekly demos you can click, your team approves real outputs, then we launch with monitoring and logs. Scope and price are fixed in writing before work starts, and we reply within 1 business day.',
        [
          { label: 'About BrijTech', to: '/about' },
          { label: 'Book a call', to: CALENDLY, external: true },
        ],
        ['What does it cost?', 'Start a project'],
      );
    }

    if (has(m, ['work', 'portfolio', 'case stud', 'example', 'past project', 'clients', 'testimonial', 'proof'])) {
      return reply(
        'The work page shows illustrative examples of the kinds of systems we build, labelled as illustrative rather than dressed up as client proof. On a call we can walk through relevant, verifiable experience for your use case.',
        [
          { label: 'See the work page', to: '/work' },
          { label: 'Book a call', to: CALENDLY, external: true },
        ],
        ['What services do you offer?', 'Start a project'],
      );
    }

    if (has(m, ['blog', 'article', 'read', 'guide'])) {
      return reply(
        'The blog covers AI agents, automation, cloud and frontend topics with practical notes, no invented statistics. Each article links back to the relevant service.',
        [{ label: 'Read the blog', to: '/blog' }],
        ['What services do you offer?', 'Start a project'],
      );
    }

    if (has(m, ['career', 'job', 'hiring', 'apply', 'vacancy', 'role'])) {
      return reply(
        'Open roles are listed on the careers page, all remote. Each role has a direct apply link by email.',
        [{ label: 'See careers', to: '/careers' }],
        ['What services do you offer?'],
      );
    }

    if (has(m, ['human', 'person', 'talk to', 'speak', 'call', 'book', 'meeting', 'contact', 'email', 'phone'])) {
      return reply(
        `You can book a free 30 minute call, email ${SITE_FACTS.email}, or use the contact form. We reply within 1 business day and work worldwide with daily overlap with your working day.`,
        [
          { label: 'Book a call', to: CALENDLY, external: true },
          { label: 'WhatsApp us', to: WHATSAPP, external: true },
          { label: 'Contact form', to: '/contact' },
          { label: 'Email us', to: `mailto:${SITE_FACTS.email}`, external: true },
        ],
        ['Start a project', 'What does it cost?'],
      );
    }

    if (has(m, ['where', 'location', 'based', 'country', 'timezone', 'time zone', 'remote'])) {
      return reply(
        'BrijTech is remote first and works worldwide, with daily overlap with your working day. Pricing is in USD and we reply within 1 business day.',
        [{ label: 'About BrijTech', to: '/about' }],
        ['Book a call', 'Start a project'],
      );
    }

    if (has(m, ['pilot', 'audit', 'checklist', 'free', 'lead magnet', 'two week', '2 week'])) {
      return reply(
        'Two ways to start small. The free Automation Audit checklist helps you score workflows and pick the one worth automating first, it is on the homepage and pricing page. The two week Agent Pilot then builds one workflow live in your tools, fixed scope, quoted in writing after the audit.',
        [
          { label: 'Pilot and free audit', to: '/#pilot' },
          { label: 'Pricing', to: '/pricing' },
        ],
        ['What does it cost?', 'Start a project'],
      );
    }

    if (has(m, ['linkedin', 'social', 'follow'])) {
      return reply(
        'You can follow BrijTech on LinkedIn, X and Instagram. Links are in the footer of every page.',
        [{ label: 'BrijTech on LinkedIn', to: LINKEDIN, external: true }],
        ['What services do you offer?', 'Book a call'],
      );
    }

    if (has(m, ['builder', 'configure', 'build my agent', 'scope my'])) {
      return reply(
        'The agent builder on the homepage lets you pick a workflow, tools and autonomy level, then prefills the contact form with your summary.',
        [{ label: 'Open the agent builder', to: '/#builder' }],
        ['What does it cost?', 'Start a project'],
      );
    }

    if (has(m, ['thank', 'thanks', 'great', 'perfect', 'ok', 'okay'])) {
      return reply('Any time. If you want, I can turn your idea into a short project brief in three questions.', [], DEFAULT_SUGGESTIONS);
    }

    return null;
  }

  private static systemPrompt(): string {
    const services = SITE_FACTS.services.map((s) => `${s.title} (${s.scope}): ${s.note}`).join('\n');
    return [
      'You are the BrijTech assistant on brijtech.in. Be concise, plain and helpful.',
      'BrijTech is a remote first AI first development studio working worldwide. Never mention any country, city or office location.',
      'Services (no published starting prices, every engagement quoted after a free audit):',
      services,
      'Pages: /services, /showcase, /pricing with ROI calculator, /work with illustrative examples, /blog, /careers, /contact. Agent builder is at /#builder. Free Automation Audit checklist and two week Agent Pilot are at /#pilot.',
      'Process: Map, Build, Approve, Launch. Reply within 1 business day.',
      `Contact: ${SITE_FACTS.email}, WhatsApp ${WHATSAPP}, LinkedIn ${LINKEDIN}, book a call at ${CALENDLY}.`,
      'Never invent clients, testimonials, statistics, certifications, team size or guarantees. Work examples are illustrative.',
      'Never use emojis. Never use em dashes or en dashes. Use commas, colons or periods.',
      'Only answer about BrijTech, its services, process and pricing. Politely steer anything else back.',
      'Keep answers under 90 words and end with one clear next step.',
    ].join('\n');
  }

  private static clean(text: string): string {
    return text
      .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '')
      .replace(/\s*\u2014\s*/g, ', ')
      .replace(/(\d)\s*\u2013\s*(\d)/g, '$1 to $2')
      .replace(/\s*\u2013\s*/g, ', ')
      .trim();
  }

  /** Local answer first. Optional proxy only for open ended questions. */
  static async generateResponse(userMessage: string): Promise<ChatReply> {
    const local = this.localReply(userMessage);
    if (local) return local;

    if (this.PROXY_URL) {
      try {
        const response = await fetch(this.PROXY_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            model: 'llama-3.1-70b-versatile',
            messages: [
              { role: 'system', content: this.systemPrompt() },
              { role: 'user', content: userMessage },
            ],
            max_tokens: 300,
            temperature: 0.4,
          }),
        });
        if (response.ok) {
          const data = await response.json();
          const text = this.clean(data.choices?.[0]?.message?.content || '');
          if (text) {
            return reply(text, [{ label: 'Contact BrijTech', to: '/contact' }], DEFAULT_SUGGESTIONS);
          }
        }
      } catch {
        // fall through to the offline answer
      }
    }

    return reply(
      'I can help with services, pricing, timelines, process, careers and booking a call. For anything specific, send the team a short brief and we reply within 1 business day.',
      [
        { label: 'All services', to: '/services' },
        { label: 'Pricing and ROI', to: '/pricing' },
        { label: 'Contact form', to: '/contact' },
      ],
      DEFAULT_SUGGESTIONS,
    );
  }
}

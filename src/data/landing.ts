export interface LandingFaq { q: string; a: string }
export interface LandingPage {
  kind: "industry" | "compare";
  slug: string;
  title: string;
  serif: string;
  answer: string;
  seoTitle: string;
  seoDescription: string;
  pains: { title: string; body: string }[];
  examples: { title: string; body: string }[];
  table?: { head: string[]; rows: string[][] };
  faqs: LandingFaq[];
  services: string[];
}

const PROCESS_FAQ: LandingFaq = {
  q: "How does an engagement start?",
  a: "With a free audit of one workflow. We map the trigger, tools, decisions and approval points, then quote a fixed scope pilot in writing. You approve the scope before any build starts.",
};
const APPROVAL_FAQ: LandingFaq = {
  q: "Will an agent act without human approval?",
  a: "Only where you explicitly allow it. Customer facing steps start with human approval, and every action is logged so your team can audit, tune or stop the workflow.",
};

export const LANDING_PAGES: LandingPage[] = [
  {
    kind: "industry", slug: "saas", title: "AI Agents for SaaS", serif: "that follow up fast.",
    answer: "BrijTech builds AI agents for SaaS teams that qualify inbound leads, draft support replies from your help centre, update the CRM and book meetings, with human approval on customer facing steps. Start with one workflow as a fixed scope pilot, quoted after a free audit.",
    seoTitle: "AI Agents for SaaS Teams · BrijTech",
    seoDescription: "AI agents for SaaS lead follow up, support copilots, onboarding and CRM updates, with human approval. Fixed scope pilot quoted after a free audit.",
    pains: [
      { title: "Leads wait for a human", body: "Trial signups and demo requests sit in a queue while competitors reply first. Speed to first useful reply is where pipeline leaks." },
      { title: "Support repeats itself", body: "The same setup, billing and how to questions arrive daily. Senior staff spend hours drafting answers that already exist in your docs." },
      { title: "CRM data goes stale", body: "Notes live in inboxes and call recordings. Forecasts get built on records nobody updated." },
      { title: "Onboarding stalls", body: "New accounts need documents, data imports and check ins. Without nudges, activation quietly dies." },
    ],
    examples: [
      { title: "Lead follow up agent (illustrative)", body: "A demo request arrives. The agent enriches the company, checks the CRM, drafts a reply in your tone and offers meeting slots. A person approves the send." },
      { title: "Support copilot (illustrative)", body: "A ticket arrives. The copilot retrieves the relevant help articles, drafts an answer with sources, and your team edits or sends." },
      { title: "Onboarding agent (illustrative)", body: "A new account is created. The agent sends the setup checklist, chases missing items and flags stalled accounts to customer success." },
    ],
    faqs: [
      { q: "Which SaaS workflows should we automate first?", a: "The one that repeats weekly, moves data between tools, and only needs a human at the approval step. For most SaaS teams that is lead follow up or tier one support drafting." },
      PROCESS_FAQ, APPROVAL_FAQ,
    ],
    services: ["ai-agents", "automation", "custom-software"],
  },
  {
    kind: "industry", slug: "agencies", title: "AI Agents for Agencies", serif: "that protect billable time.",
    answer: "BrijTech builds AI agents for agencies that qualify enquiries, assemble client reports, chase approvals and documents, and keep project tools updated, with human approval before anything reaches a client. Start with one workflow as a fixed scope pilot, quoted after a free audit.",
    seoTitle: "AI Agents and Automation for Agencies · BrijTech",
    seoDescription: "Automation for agencies: enquiry follow up, client reporting, approval chasing and document collection, with human approval. Fixed scope pilot quoted after a free audit.",
    pains: [
      { title: "Reporting eats Fridays", body: "Account managers pull numbers from five platforms into slides, every week, by hand." },
      { title: "Approvals stall delivery", body: "Creative, copy and invoices wait on client replies that nobody chased politely and on time." },
      { title: "Enquiries go cold", body: "New business enquiries get a reply when someone finds a gap, often after the prospect has booked a competitor." },
      { title: "Assets live everywhere", body: "Briefs, brand files and feedback scatter across email, chat and drives. Finding the latest version becomes its own job." },
    ],
    examples: [
      { title: "Reporting agent (illustrative)", body: "The agent pulls campaign data, drafts the client summary with the numbers that moved, and an account manager approves before it sends." },
      { title: "Approval chaser (illustrative)", body: "A deliverable is waiting. The agent sends a polite nudge with the link and deadline, logs the reply and updates the project board." },
      { title: "Enquiry agent (illustrative)", body: "A website enquiry is qualified against your criteria, added to the CRM and offered a call slot, with a human approving the first reply." },
    ],
    faqs: [
      { q: "Can an agent write client reports in our voice?", a: "It drafts from your data and past reports, and your team approves every send. Tone rules and templates are part of the build, and the logs show exactly what was sent." },
      PROCESS_FAQ, APPROVAL_FAQ,
    ],
    services: ["ai-agents", "automation", "ui-ux-data"],
  },
  {
    kind: "industry", slug: "real-estate", title: "AI Agents for Real Estate", serif: "that answer every enquiry.",
    answer: "BrijTech builds AI agents for real estate teams that respond to listing enquiries, qualify buyers and tenants, book viewings, collect documents and update the CRM, with human approval on customer facing messages. Start with one workflow as a fixed scope pilot, quoted after a free audit.",
    seoTitle: "AI Agents for Real Estate Teams · BrijTech",
    seoDescription: "Real estate automation for enquiry response, lead qualification, viewing bookings and document collection, with human approval. Fixed scope pilot quoted after a free audit.",
    pains: [
      { title: "Enquiries arrive after hours", body: "Portals generate interest at night and on weekends. By the next working day, the buyer has booked viewings elsewhere." },
      { title: "Qualification is repetitive", body: "Budget, timeline, location and financing questions get asked one message at a time, across hundreds of threads." },
      { title: "Viewings need coordination", body: "Slots, confirmations, reminders and reschedules bounce between agents, buyers and calendars." },
      { title: "Documents chase themselves", body: "Identity, proof of funds and signed forms arrive in fragments. Someone has to track what is still missing." },
    ],
    examples: [
      { title: "Enquiry agent (illustrative)", body: "A portal enquiry gets a drafted reply answering the listing questions, asking budget and timeline, and offering viewing slots for approval." },
      { title: "Viewing coordinator (illustrative)", body: "The agent confirms the slot, sends reminders, handles reschedule requests and writes the outcome back to the CRM." },
      { title: "Document collector (illustrative)", body: "Applicants get a checklist, uploads are checked for completeness, and missing items are chased automatically with a log." },
    ],
    faqs: [
      { q: "Does the agent talk to buyers directly?", a: "It can draft and, where you allow, send routine replies such as viewing confirmations. Anything sensitive stays behind human approval, and every message is logged." },
      PROCESS_FAQ, APPROVAL_FAQ,
    ],
    services: ["ai-agents", "automation", "web-mobile-apps"],
  },
  {
    kind: "industry", slug: "accounting", title: "AI Agents for Accounting", serif: "that clear the paperwork.",
    answer: "BrijTech builds AI agents for accounting and bookkeeping firms that process invoices and receipts, chase missing documents, draft client replies and prepare month end packs, with human review before anything is filed or sent. Start with one workflow as a fixed scope pilot, quoted after a free audit.",
    seoTitle: "AI Agents and Automation for Accounting Firms · BrijTech",
    seoDescription: "Accounting automation for invoice processing, document chasing, client intake and month end packs, with human review. Fixed scope pilot quoted after a free audit.",
    pains: [
      { title: "Invoices arrive in every format", body: "PDFs, photos, email attachments and portal downloads. Staff retype the same fields into the ledger all month." },
      { title: "Clients send documents late", body: "Month end waits on bank statements, receipts and answers that need three polite reminders." },
      { title: "Intake is manual", body: "New client forms, identity checks and engagement letters move by email with no single tracker." },
      { title: "Queries repeat", body: "Deadline, status and what do you need from me questions fill the inbox during the busiest weeks." },
    ],
    examples: [
      { title: "Invoice agent (illustrative)", body: "Invoices are read, fields extracted, matched to suppliers and coded for review. Exceptions go to a person with the reason attached." },
      { title: "Document chaser (illustrative)", body: "Each client gets a checklist. The agent tracks uploads, sends reminders and reports who is blocking month end." },
      { title: "Client reply copilot (illustrative)", body: "Routine queries get a drafted answer grounded in your guidance and the client record. Your team approves the send." },
    ],
    faqs: [
      { q: "Who checks the numbers before posting?", a: "Your team does. The agent prepares and flags; a person reviews exceptions and approves posting. Nothing is filed or sent without the approval step you define." },
      PROCESS_FAQ, APPROVAL_FAQ,
    ],
    services: ["automation", "ai-agents", "custom-software"],
  },
  {
    kind: "industry", slug: "ecommerce", title: "AI Agents for Ecommerce", serif: "that keep orders moving.",
    answer: "BrijTech builds AI agents for ecommerce operators that answer order and returns questions, update customers proactively, reconcile supplier emails and keep store, helpdesk and spreadsheet data in sync, with human approval on refunds and sensitive replies. Start with one workflow as a fixed scope pilot, quoted after a free audit.",
    seoTitle: "AI Agents and Automation for Ecommerce · BrijTech",
    seoDescription: "Ecommerce automation for order updates, returns, support drafting and supplier workflows, with human approval. Fixed scope pilot quoted after a free audit.",
    pains: [
      { title: "Where is my order, again", body: "Tracking questions dominate the inbox, and every answer needs a lookup in another system." },
      { title: "Returns are a relay race", body: "Labels, inspections, refunds and restocking updates pass between support, warehouse and finance by hand." },
      { title: "Supplier email chaos", body: "Price changes, delays and invoices arrive as unstructured email. Stock data goes stale silently." },
      { title: "Spreadsheets run the store", body: "Catalogue, inventory and promotion data get copied between tools, and errors surface as customer complaints." },
    ],
    examples: [
      { title: "Order support agent (illustrative)", body: "A customer asks about delivery. The agent checks the order and carrier status, drafts the reply with the tracking link, and logs it." },
      { title: "Returns agent (illustrative)", body: "A return is approved against your policy, the label is issued, and the refund is prepared for a human to release." },
      { title: "Supplier inbox agent (illustrative)", body: "Supplier emails are read, price and delay changes extracted, and your catalogue or purchase sheet updated for review." },
    ],
    faqs: [
      { q: "Can the agent issue refunds on its own?", a: "Only within limits you set, and we recommend human approval for refunds at the start. The agent prepares everything so approval takes seconds." },
      PROCESS_FAQ, APPROVAL_FAQ,
    ],
    services: ["ai-agents", "automation", "custom-software"],
  },
  {
    kind: "compare", slug: "ai-agent-vs-chatbot", title: "AI Agent vs Chatbot", serif: "what is the difference?",
    answer: "A chatbot answers questions in a conversation. An AI agent completes a workflow: it reads a trigger, calls your tools, drafts or performs the action, asks a human to approve where it matters, and logs every step. If the job ends at an answer, a chatbot is enough. If the job ends at a booked meeting, an updated CRM or a processed document, you need an agent.",
    seoTitle: "AI Agent vs Chatbot: Difference, Examples, When to Use Each · BrijTech",
    seoDescription: "Chatbots answer questions. AI agents complete workflows across your CRM, inbox and calendar with human approval. Compare capabilities, examples and when each fits.",
    pains: [
      { title: "Choose a chatbot when", body: "The task is answering known questions from a fixed knowledge base, with no system updates and no follow through needed." },
      { title: "Choose an agent when", body: "The task spans tools and steps: qualify, update, book, chase, file, report. The value is the completed action, not the reply." },
      { title: "The hybrid most teams ship", body: "A conversational front door for customers, with an agent behind it doing the work and a human approving the sensitive steps." },
    ],
    examples: [
      { title: "Chatbot example (illustrative)", body: "A visitor asks about pricing. The bot replies with the pricing page summary and a contact link. Nothing else changes." },
      { title: "Agent example (illustrative)", body: "A demo request arrives. The agent enriches the lead, creates the CRM record, drafts the reply, offers slots and books the meeting after approval." },
    ],
    table: {
      head: ["", "Chatbot", "AI agent"],
      rows: [
        ["Main job", "Answer questions", "Complete a workflow"],
        ["Tools", "Knowledge base", "CRM, inbox, calendar, billing, documents"],
        ["Output", "A message", "An action plus a message"],
        ["Human role", "Handles escalations", "Approves defined steps"],
        ["Audit trail", "Chat transcript", "Step by step action log"],
        ["Best first use", "FAQ deflection", "Lead follow up, documents, operations"],
      ],
    },
    faqs: [
      { q: "Is an AI agent just a chatbot with tools?", a: "Tools are part of it, but the design difference is the workflow: triggers, decisions, approvals, retries and logs around a business outcome, not just a conversation." },
      { q: "Can BrijTech add an agent behind our existing chatbot?", a: "Yes. We often keep the chat interface customers know and build the agent layer behind it, connected to your CRM and calendar with approval steps." },
      PROCESS_FAQ,
    ],
    services: ["ai-agents", "automation"],
  },
  {
    kind: "compare", slug: "custom-agent-vs-zapier", title: "Custom Agent vs Zapier", serif: "and automation tools.",
    answer: "Zapier, Make and similar tools are excellent for simple, rules based connections between apps. A custom AI agent fits when the workflow needs judgement: reading unstructured email or documents, drafting in your tone, deciding what is missing, and asking a human to approve. Many teams use both, with automation tools moving data and an agent handling the steps that need reading and deciding.",
    seoTitle: "Custom AI Agent vs Zapier and Make: When Each Fits · BrijTech",
    seoDescription: "Zapier and Make suit rules based app connections. Custom AI agents suit workflows needing judgement, documents and approvals. Compare cost drivers, limits and examples.",
    pains: [
      { title: "Choose Zapier or Make when", body: "The steps are fixed and structured: a form submission creates a CRM record and sends a templated email. No reading, no judgement." },
      { title: "Choose a custom agent when", body: "Inputs are messy, replies need tone, documents need reading, or exceptions are common enough that a rules chain breaks weekly." },
      { title: "Watch the hidden costs", body: "Per task pricing, brittle zaps nobody owns, and silent failures add up. A custom build is quoted fixed scope, with logs and an owner." },
    ],
    examples: [
      { title: "Automation tool example (illustrative)", body: "A new form entry creates a spreadsheet row and a Slack message. Fixed fields, fixed steps, perfect for a zap." },
      { title: "Custom agent example (illustrative)", body: "An invoice PDF arrives by email. The agent extracts fields, matches the supplier, flags a price change and prepares the entry for approval." },
    ],
    table: {
      head: ["", "Zapier / Make", "Custom AI agent"],
      rows: [
        ["Best for", "Fixed, structured steps", "Messy inputs and judgement"],
        ["Setup", "Self serve, fast", "Built and tested with your cases"],
        ["Documents and email", "Limited parsing", "Reads, extracts, drafts replies"],
        ["Approvals", "Basic pauses", "Designed approval steps with context"],
        ["Failure handling", "Task history", "Exception routing and audit log"],
        ["Pricing shape", "Per task subscription", "Fixed scope quote after audit"],
      ],
    },
    faqs: [
      { q: "Should we replace our zaps with an agent?", a: "Not the ones that work. Keep simple connections where they are. Add an agent for the workflow where staff still read, decide and retype between the zaps." },
      { q: "Can BrijTech work with our existing automation tools?", a: "Yes. We build with n8n, Make and Zapier where they fit, and custom agent code where judgement is needed, so you keep what already works." },
      PROCESS_FAQ,
    ],
    services: ["automation", "ai-agents"],
  },
];

export const landingBySlug = (kind: string, slug: string) =>
  LANDING_PAGES.find((p) => p.kind === kind && p.slug === slug);

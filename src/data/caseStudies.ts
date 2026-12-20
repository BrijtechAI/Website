/**
 * Illustrative case studies. These are sample scenarios based on
 * BrijTech capabilities and the live demos on /showcase. They are not
 * client engagements, and every outcome below is a target we would
 * agree and measure, not an achieved result.
 */
export interface CaseStudy {
  slug: string;
  title: string;
  sector: string;
  serviceSlug: string;
  serviceLabel: string;
  summary: string;
  description: string;
  problem: string[];
  approach: string[];
  architecture: string[];
  timeline: { phase: string; detail: string }[];
  targets: string[];
  guardrails: string[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'lead-follow-up-agent',
    title: 'Lead follow up agent for a B2B services team',
    sector: 'Sample scenario · B2B services',
    serviceSlug: 'ai-agents',
    serviceLabel: 'AI Agents',
    summary:
      'A supervised agent that qualifies inbound leads, drafts the first reply and books the call, with a human approving every message before it sends.',
    description:
      'Sample scenario: a supervised lead follow up agent with human approval, CRM updates and audit logs. Illustrative case study, targets not results.',
    problem: [
      'Inbound enquiries land in a shared inbox and a web form. First replies wait until someone has a free hour, and by then the prospect has often booked a competitor.',
      'Qualification is inconsistent. Budget, timeline and fit get asked on the call instead of before it, so calendars fill with the wrong meetings.',
      'CRM records are updated from memory at the end of the week, so pipeline reporting is guesswork.',
    ],
    approach: [
      'Map the current enquiry flow and agree qualification criteria in writing before any build starts.',
      'Connect the form and inbox to an agent that enriches each lead, scores fit against the agreed criteria and drafts a personal first reply.',
      'Route every draft to a human approval queue. Nothing sends without a person clicking approve, and edits are logged so the agent improves.',
      'On approval, the agent sends the reply, offers calendar slots, creates the CRM record and writes an audit log entry for each step.',
    ],
    architecture: [
      'Trigger: web form, shared inbox or CRM webhook.',
      'Agent layer: LLM drafting with retrieval over your services, pricing and past approved replies.',
      'Approval queue: Slack, email or a simple internal dashboard, with approve, edit and reject actions.',
      'Integrations: CRM, calendar and email stay the systems of record. Your data stays in your accounts.',
      'Observability: audit log of every draft, edit, approval and send, reviewable at any time.',
    ],
    timeline: [
      { phase: 'Week 1', detail: 'Process mapping, qualification criteria, data and tool access, success metrics agreed.' },
      { phase: 'Week 2', detail: 'Agent build, approval queue and CRM integration, tested on sample enquiries.' },
      { phase: 'Pilot', detail: 'Live on real enquiries with human approval on every message, reviewed daily.' },
      { phase: 'Scale or stop', detail: 'Report against the agreed targets and a written recommendation, expand, adjust or stop.' },
    ],
    targets: [
      'Target: first reply drafted within minutes of enquiry, during agreed coverage hours.',
      'Target: every qualified lead offered a call slot in the first reply.',
      'Target: CRM records created at enquiry time, not reconstructed later.',
      'Target: approval edits trending down week over week as drafts improve.',
    ],
    guardrails: [
      'Human approval before any external message sends.',
      'Pricing and commitments only from approved source material, never invented by the model.',
      'Full audit log, and a kill switch that returns the inbox to fully manual handling.',
    ],
  },
  {
    slug: 'support-copilot-rag',
    title: 'Support copilot with retrieval over your help centre',
    sector: 'Sample scenario · SaaS support',
    serviceSlug: 'ai-agents',
    serviceLabel: 'AI Agents',
    summary:
      'A retrieval grounded copilot that drafts support replies from your own documentation, cites its sources and escalates when it is not sure.',
    description:
      'Sample scenario: a RAG support copilot grounded in your documentation, with citations, confidence based escalation and human approval.',
    problem: [
      'Agents answer the same questions repeatedly, searching docs and old tickets while customers wait.',
      'Answers vary by who picks up the ticket, and outdated help articles quietly produce wrong replies.',
      'New support hires take weeks to learn where the correct answer lives.',
    ],
    approach: [
      'Audit the help centre and ticket history, remove or flag stale content before indexing anything.',
      'Build a retrieval pipeline over approved documentation, with every draft citing the exact passages it used.',
      'Draft replies inside the helpdesk for a human to approve, edit or reject. Low confidence questions escalate with a summary instead of a guess.',
      'Feed approved edits back into evaluation sets so quality is measured, not assumed.',
    ],
    architecture: [
      'Ingestion: help centre, product docs and approved macros, chunked and embedded with source links kept.',
      'Retrieval: hybrid search over the index, reranked, with citation required for every claim in a draft.',
      'Agent layer: draft generation constrained to retrieved passages, plus confidence scoring.',
      'Helpdesk integration: drafts appear as internal notes, agents stay in control of sending.',
      'Evaluation: golden question set scored on every change, so regressions are caught before customers see them.',
    ],
    timeline: [
      { phase: 'Week 1', detail: 'Content audit, source selection, evaluation question set built from real tickets.' },
      { phase: 'Week 2', detail: 'Retrieval pipeline and copilot draft flow inside the helpdesk.' },
      { phase: 'Pilot', detail: 'Live on a ticket category with human approval, quality reviewed against the evaluation set.' },
      { phase: 'Scale or stop', detail: 'Coverage and quality report, then expand categories or stop with the evidence in hand.' },
    ],
    targets: [
      'Target: first response draft ready when the agent opens the ticket.',
      'Target: every draft traceable to a cited source passage.',
      'Target: low confidence questions escalated, never answered with a guess.',
      'Target: new hires productive on common questions in days, measured on the evaluation set.',
    ],
    guardrails: [
      'No source, no answer. Drafts without citations are blocked.',
      'Customer data stays in your helpdesk and accounts, access scoped to what the copilot needs.',
      'Human approval on every customer facing reply during the pilot, and for as long as you want it.',
    ],
  },
  {
    slug: 'invoice-document-automation',
    title: 'Invoice and document automation for operations',
    sector: 'Sample scenario · Operations and finance',
    serviceSlug: 'automation',
    serviceLabel: 'Automation',
    summary:
      'An automation that reads invoices and documents, extracts the fields, checks them against your rules and routes exceptions to a person.',
    description:
      'Sample scenario: invoice and document automation with extraction, validation rules, exception routing and a full audit trail.',
    problem: [
      'Invoices arrive as PDFs and email attachments in every format imaginable, and someone retypes them into the accounting system.',
      'Mismatched amounts, duplicate invoices and missing purchase orders surface late, usually at payment time.',
      'Month end becomes a hunt through inboxes for documents nobody filed.',
    ],
    approach: [
      'Sample real documents and agree the fields, validation rules and exception paths in writing.',
      'Build extraction with confidence scores per field. High confidence, rule passing documents flow straight through.',
      'Anything uncertain or failing a rule routes to a review queue with the document, the extracted values and the reason side by side.',
      'Approved data posts to your accounting or ERP system, with the source document filed and linked.',
    ],
    architecture: [
      'Intake: email inbox, upload portal or shared drive, deduplicated on arrival.',
      'Extraction: OCR plus LLM field extraction with per field confidence.',
      'Rules engine: totals, tax, purchase order match, duplicate detection and approval thresholds you set.',
      'Review queue: exceptions with side by side document and data, one click approve or correct.',
      'Posting and audit: API into your accounting system, every step logged with who approved what.',
    ],
    timeline: [
      { phase: 'Week 1', detail: 'Document sampling, field and rule definitions, exception paths agreed.' },
      { phase: 'Week 2', detail: 'Extraction, rules and review queue built and tested on your sample set.' },
      { phase: 'Pilot', detail: 'Live on one document stream with human review on exceptions, accuracy measured daily.' },
      { phase: 'Scale or stop', detail: 'Accuracy and time report against targets, then widen streams or stop.' },
    ],
    targets: [
      'Target: routine invoices processed without retyping, exceptions only reaching a person.',
      'Target: duplicates and mismatches flagged on arrival, not at payment time.',
      'Target: every posted entry linked to its source document and approval record.',
      'Target: month end document hunt replaced by a filed, searchable trail.',
    ],
    guardrails: [
      'Payments never release automatically. Approval thresholds stay with your team.',
      'Low confidence fields always route to review, the system does not guess numbers.',
      'Full audit trail from document arrival to posting, exportable for your accountants.',
    ],
  },
];

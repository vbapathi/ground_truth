"use client";

import { motion } from "framer-motion";
import {
  IconAlertTriangle,
  IconBrain,
  IconChartBar,
  IconMessageChatbot,
  IconQuestionMark,
  IconSearch,
} from "@tabler/icons-react";
import clsx from "clsx";

/* ─── SVG Logo Components ─── */

function LogoPowerBI() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
      <rect x="3" y="10" width="4" height="11" rx="1" fill="#F2C811" />
      <rect x="8.5" y="6" width="4" height="15" rx="1" fill="#F2C811" opacity="0.8" />
      <rect x="14" y="3" width="4" height="18" rx="1" fill="#F2C811" opacity="0.6" />
    </svg>
  );
}

function LogoTableau() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
      <path d="M12 2v4M12 18v4M2 12h4M18 12h4" stroke="#4E79A7" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6" stroke="#4E79A7" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
      <circle cx="12" cy="12" r="2" fill="#4E79A7" />
    </svg>
  );
}

function LogoLooker() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
      <circle cx="12" cy="12" r="9" stroke="#34A853" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" fill="#34A853" opacity="0.4" />
      <circle cx="12" cy="12" r="1.5" fill="#34A853" />
      <line x1="18" y1="12" x2="22" y2="12" stroke="#34A853" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function LogoDatabricks() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
      <path d="M12 2L3 7l9 5 9-5-9-5z" fill="#FF3621" opacity="0.8" />
      <path d="M3 12l9 5 9-5" stroke="#FF3621" strokeWidth="1.5" fill="none" />
      <path d="M3 17l9 5 9-5" stroke="#FF3621" strokeWidth="1.5" fill="none" opacity="0.6" />
    </svg>
  );
}

function LogoSnowflake() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
      <path d="M12 2v20M4 7l16 10M20 7L4 17" stroke="#29B5E8" strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="2" r="1.5" fill="#29B5E8" />
      <circle cx="12" cy="22" r="1.5" fill="#29B5E8" />
      <circle cx="4" cy="7" r="1.5" fill="#29B5E8" />
      <circle cx="20" cy="7" r="1.5" fill="#29B5E8" />
      <circle cx="4" cy="17" r="1.5" fill="#29B5E8" />
      <circle cx="20" cy="17" r="1.5" fill="#29B5E8" />
    </svg>
  );
}

function LogoThoughtSpot() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
      <circle cx="10" cy="10" r="7" stroke="#9B59B6" strokeWidth="2" />
      <line x1="15" y1="15" x2="21" y2="21" stroke="#9B59B6" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="10" cy="10" r="3" fill="#9B59B6" opacity="0.3" />
    </svg>
  );
}

function LogoChatGPT() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
      <path d="M12 3C7 3 3 7 3 12s4 9 9 9 9-4 9-9-4-9-9-9z" stroke="#10A37F" strokeWidth="1.5" />
      <path d="M8 12h8M8 9h8M8 15h5" stroke="#10A37F" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function LogoDbt() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
      <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" stroke="#FF694A" strokeWidth="1.5" fill="#FF694A" fillOpacity="0.15" />
      <path d="M12 8v8M9 11l3-3 3 3" stroke="#FF694A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LogoSalesforceAgent() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
      <path d="M4 14c0-3 2-5 5-5 1-2 3-3 5-3 3 0 5 2 5 5 2 0 3 1.5 3 3.5S21 18 19 18H6c-2 0-4-1.5-4-4z" fill="#00A1E0" fillOpacity="0.3" stroke="#00A1E0" strokeWidth="1.5" />
    </svg>
  );
}

function LogoServiceNow() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
      <circle cx="12" cy="12" r="9" stroke="#81B5A1" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="4" fill="#81B5A1" />
    </svg>
  );
}

function LogoZendesk() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
      <path d="M12 4L4 16h16L12 4z" fill="#03363D" fillOpacity="0.3" stroke="#03363D" strokeWidth="1.5" />
      <circle cx="12" cy="18" r="2.5" fill="#03363D" opacity="0.5" />
    </svg>
  );
}

function LogoIntercom() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
      <rect x="4" y="4" width="16" height="14" rx="3" stroke="#286EFA" strokeWidth="1.5" />
      <path d="M8 9v4M11 8v5M14 9v4M17 10v2" stroke="#286EFA" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M8 20l4-2 4 2" stroke="#286EFA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LogoWorkday() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
      <circle cx="12" cy="8" r="4" stroke="#F68D2E" strokeWidth="1.5" />
      <path d="M5 20c0-4 3-7 7-7s7 3 7 7" stroke="#F68D2E" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function LogoCopilot365() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
      <rect x="3" y="3" width="8" height="8" rx="1.5" fill="#F25022" fillOpacity="0.7" />
      <rect x="13" y="3" width="8" height="8" rx="1.5" fill="#7FBA00" fillOpacity="0.7" />
      <rect x="3" y="13" width="8" height="8" rx="1.5" fill="#00A4EF" fillOpacity="0.7" />
      <rect x="13" y="13" width="8" height="8" rx="1.5" fill="#FFB900" fillOpacity="0.7" />
    </svg>
  );
}

function LogoUiPath() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
      <path d="M4 8h16v8a4 4 0 01-4 4H8a4 4 0 01-4-4V8z" stroke="#FA4616" strokeWidth="1.5" />
      <circle cx="9" cy="13" r="2" fill="#FA4616" opacity="0.5" />
      <circle cx="15" cy="13" r="2" fill="#FA4616" opacity="0.5" />
      <path d="M4 8l4-4h8l4 4" stroke="#FA4616" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

/* ─── Tool Data ─── */

const ANALYTICS_AGENTS = [
  {
    name: "Power BI Copilot",
    company: "Microsoft",
    logo: LogoPowerBI,
    what: "Generates insights, reports, and DAX from natural language.",
    gap: "Without semantic model preparation, Copilot produces inaccurate outputs.",
    color: "text-yellow-500",
    bg: "bg-yellow-500/10",
    border: "border-yellow-500/30",
  },
  {
    name: "Tableau Pulse",
    company: "Salesforce",
    logo: LogoTableau,
    what: "Surfaces metric changes, trends, and natural-language explanations.",
    gap: "Summarizes the chart, not the business logic behind the metric.",
    color: "text-blue-400",
    bg: "bg-blue-400/10",
    border: "border-blue-400/30",
  },
  {
    name: "Looker + Gemini",
    company: "Google",
    logo: LogoLooker,
    what: "Conversational analytics grounded in LookML semantic models.",
    gap: "Quality depends on how well LookML and Explores are prepared.",
    color: "text-green-400",
    bg: "bg-green-400/10",
    border: "border-green-400/30",
  },
  {
    name: "Databricks Genie",
    company: "Databricks",
    logo: LogoDatabricks,
    what: "Natural language Q&A over lakehouse data with SQL generation.",
    gap: "Struggles with business-specific terms like churn, net revenue, or utilization.",
    color: "text-red-400",
    bg: "bg-red-400/10",
    border: "border-red-400/30",
  },
  {
    name: "Cortex Analyst",
    company: "Snowflake",
    logo: LogoSnowflake,
    what: "LLM-powered structured data Q&A directly on Snowflake.",
    gap: "Returns a number, but did it use the semantic model or just generate raw SQL?",
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
    border: "border-cyan-400/30",
  },
  {
    name: "ThoughtSpot Spotter",
    company: "ThoughtSpot",
    logo: LogoThoughtSpot,
    what: "Search-style AI analyst for business-ready insights.",
    gap: "Business users still need a governed vocabulary to ask the right question.",
    color: "text-purple-400",
    bg: "bg-purple-400/10",
    border: "border-purple-400/30",
  },
  {
    name: "ChatGPT / Claude",
    company: "OpenAI / Anthropic",
    logo: LogoChatGPT,
    what: "General-purpose AI assistants used over exported CSVs and data dumps.",
    gap: "No access to your business definitions. Guesses at what revenue, churn, or active means.",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    border: "border-emerald-400/30",
  },
  {
    name: "dbt Semantic Layer",
    company: "dbt Labs",
    logo: LogoDbt,
    what: "Centralized metric definitions compiled to SQL via MetricFlow.",
    gap: "The gold standard for governed metrics. 90% accuracy without it, 98.2% with it.",
    color: "text-orange-400",
    bg: "bg-orange-400/10",
    border: "border-orange-400/30",
  },
];

const OPERATIONAL_AGENTS = [
  {
    name: "Salesforce Agentforce",
    company: "Salesforce",
    logo: LogoSalesforceAgent,
    what: "Autonomous service and sales agents that act on CRM data.",
    gap: "Without a shared definition of 'qualified lead' or 'at-risk account,' agents escalate the wrong cases.",
    color: "text-sky-400",
    bg: "bg-sky-400/10",
    border: "border-sky-400/30",
  },
  {
    name: "ServiceNow Now Assist",
    company: "ServiceNow",
    logo: LogoServiceNow,
    what: "AI agents that resolve IT tickets, HR requests, and workflows.",
    gap: "Routes tickets by keyword match, not business priority. 'Urgent' means different things to different teams.",
    color: "text-teal-400",
    bg: "bg-teal-400/10",
    border: "border-teal-400/30",
  },
  {
    name: "Zendesk AI Agents",
    company: "Zendesk",
    logo: LogoZendesk,
    what: "Automated customer support resolution and ticket triage.",
    gap: "Resolves 'billing issue' without knowing whether the customer is on a legacy or current pricing model.",
    color: "text-lime-400",
    bg: "bg-lime-400/10",
    border: "border-lime-400/30",
  },
  {
    name: "Intercom Fin",
    company: "Intercom",
    logo: LogoIntercom,
    what: "AI customer support agent trained on help center and past conversations.",
    gap: "Answers product questions from stale docs. Doesn't know which features are deprecated or gated.",
    color: "text-indigo-400",
    bg: "bg-indigo-400/10",
    border: "border-indigo-400/30",
  },
  {
    name: "Microsoft 365 Copilot",
    company: "Microsoft",
    logo: LogoCopilot365,
    what: "AI assistant across Word, Excel, Teams, Outlook, and SharePoint.",
    gap: "Summarizes meetings and drafts emails, but uses generic language, not your org's terminology.",
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    border: "border-amber-400/30",
  },
  {
    name: "Workday AI Assistant",
    company: "Workday",
    logo: LogoWorkday,
    what: "HR and finance AI for workforce planning, expenses, and reporting.",
    gap: "Calculates headcount but doesn't know your org's definition of FTE vs contractor vs contingent.",
    color: "text-orange-300",
    bg: "bg-orange-300/10",
    border: "border-orange-300/30",
  },
  {
    name: "UiPath Autopilot",
    company: "UiPath",
    logo: LogoUiPath,
    what: "AI-powered automation for document processing and workflows.",
    gap: "Extracts fields from invoices but misclassifies line items without a governed chart of accounts.",
    color: "text-rose-400",
    bg: "bg-rose-400/10",
    border: "border-rose-400/30",
  },
  {
    name: "Custom LLM Agents",
    company: "In-house / Startups",
    logo: LogoChatGPT,
    what: "RAG pipelines, function-calling agents, and workflow automation built on foundation models.",
    gap: "Every team builds its own definitions. Three agents, three answers, zero alignment.",
    color: "text-violet-400",
    bg: "bg-violet-400/10",
    border: "border-violet-400/30",
  },
];

const INDUSTRY_PAINS = [
  {
    icon: IconChartBar,
    function: "Finance",
    question: "What was net revenue this quarter?",
    traps: ["Fiscal vs calendar quarter", "Gross vs net revenue", "Refunds, test accounts, intercompany", "Bookings vs billings vs recognized"],
    prompt: "How many of you have seen two dashboards show two different revenue numbers, both technically correct?",
  },
  {
    icon: IconSearch,
    function: "Sales",
    question: "Which accounts are most likely to churn?",
    traps: ["Logo churn vs revenue churn vs voluntary churn", "Account hierarchy unclear", "Pipeline stage definitions vary by region"],
    prompt: "When someone asks 'what is churn,' does your organization have one answer or five?",
  },
  {
    icon: IconBrain,
    function: "Healthcare",
    question: "How many active patients are overdue for follow-up?",
    traps: ["Active = visit recency, enrollment, insurance, consent?", "Clinical vs operational definitions", "PHI/PII restrictions on query scope"],
    prompt: "Would you rather the AI guess the patient definition, or stop and ask for clarification?",
  },
  {
    icon: IconMessageChatbot,
    function: "Supply Chain",
    question: "Which suppliers are causing the most late deliveries?",
    traps: ["Late by promised date vs requested date", "Supplier fault vs carrier fault", "Partial vs complete delivery", "Timezone misalignment"],
    prompt: "When your business says 'late,' does that mean late to warehouse, store, customer, or promise date?",
  },
];

const AUDIENCE_QUESTIONS = [
  {
    question: "Who has used a conversational analytics tool or AI assistant to ask a business data question?",
    examples: "Power BI Copilot, Tableau Pulse, Looker, Snowflake Cortex, Databricks Genie, ThoughtSpot, ChatGPT over CSV, or a custom agent.",
  },
  {
    question: "How often was the answer directionally useful but not fully trusted?",
    examples: "Trusted immediately? Useful but someone validated it? Looked good but was wrong? Stopped using it?",
  },
  {
    question: "When it gave an answer, did it show its assumptions?",
    examples: "Metric definition, date logic, filters, joins, SQL, lineage, confidence, policy constraints.",
  },
  {
    question: "Did the agent know your company's language?",
    examples: "Active customer. Net revenue. Eligible patient. Churn. Bookings. Utilization. On-time delivery.",
  },
];

export function RealWorldAgents({ onStartDemo }: { onStartDemo: () => void }) {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      {/* Opening hook */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <p className="text-caption uppercase tracking-widest text-naive-accent mb-2">
          The problem
        </p>
        <h2 className="text-h1 text-text-primary max-w-3xl mx-auto">
          Every AI agent has the same blind spot
        </h2>
        <p className="mt-3 text-body text-text-secondary max-w-2xl mx-auto">
          Analytics agents, service bots, workflow copilots. They all generate confident answers.
          But did they use the right business definition?
        </p>
      </motion.div>

      {/* Analytics Agents */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.5 }}
        className="mb-8"
      >
        <div className="flex items-center gap-3 mb-4 justify-center">
          <IconChartBar size={18} className="text-text-muted" />
          <p className="text-sm font-semibold uppercase tracking-widest text-text-muted">
            Analytics &amp; BI agents
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ANALYTICS_AGENTS.map((tool) => {
            const Logo = tool.logo;
            return (
              <div
                key={tool.name}
                className={clsx(
                  "rounded-card border p-4 transition-all hover:-translate-y-0.5 hover:shadow-sm",
                  tool.border, tool.bg
                )}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Logo />
                  <span className={clsx("text-sm font-bold", tool.color)}>{tool.name}</span>
                </div>
                <p className="text-xs text-text-muted mb-2">{tool.company}</p>
                <p className="text-sm text-text-secondary mb-2">{tool.what}</p>
                <div className="flex items-start gap-1.5 mt-auto">
                  <IconAlertTriangle size={14} className="text-naive-accent shrink-0 mt-0.5" />
                  <p className="text-xs text-naive-accent">{tool.gap}</p>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Operational & Service Agents */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.5 }}
        className="mb-12"
      >
        <div className="flex items-center gap-3 mb-4 justify-center">
          <IconMessageChatbot size={18} className="text-text-muted" />
          <p className="text-sm font-semibold uppercase tracking-widest text-text-muted">
            Operational &amp; service agents
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {OPERATIONAL_AGENTS.map((tool) => {
            const Logo = tool.logo;
            return (
              <div
                key={tool.name}
                className={clsx(
                  "rounded-card border p-4 transition-all hover:-translate-y-0.5 hover:shadow-sm",
                  tool.border, tool.bg
                )}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Logo />
                  <span className={clsx("text-sm font-bold", tool.color)}>{tool.name}</span>
                </div>
                <p className="text-xs text-text-muted mb-2">{tool.company}</p>
                <p className="text-sm text-text-secondary mb-2">{tool.what}</p>
                <div className="flex items-start gap-1.5 mt-auto">
                  <IconAlertTriangle size={14} className="text-naive-accent shrink-0 mt-0.5" />
                  <p className="text-xs text-naive-accent">{tool.gap}</p>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* The core question */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="mb-12 rounded-card border-2 border-naive-border bg-naive-bg/30 p-6 text-center"
      >
        <IconQuestionMark size={32} className="mx-auto mb-3 text-naive-accent" />
        <p className="text-h2 text-text-primary mb-2">
          Has anyone seen an AI answer that looked confident, but later turned out to be wrong?
        </p>
        <p className="text-body text-text-secondary max-w-2xl mx-auto">
          Not hallucinated facts. Real data, real tables, real SQL. Just the wrong definition,
          wrong calendar, wrong join, or wrong filter. A plausible number that nobody questioned.
        </p>
      </motion.div>

      {/* Industry pain points */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="mb-12"
      >
        <p className="text-sm font-semibold uppercase tracking-widest text-text-muted mb-4 text-center">
          Where it breaks by business function
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          {INDUSTRY_PAINS.map((pain) => {
            const Icon = pain.icon;
            return (
              <div key={pain.function} className="rounded-card border border-surface-border bg-surface p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Icon size={20} className="text-text-muted" />
                  <span className="text-sm font-bold uppercase tracking-widest text-text-muted">{pain.function}</span>
                </div>
                <p className="text-base font-semibold text-text-primary mb-2">&ldquo;{pain.question}&rdquo;</p>
                <ul className="space-y-1 mb-3">
                  {pain.traps.map((trap) => (
                    <li key={trap} className="flex items-start gap-1.5 text-sm text-text-secondary">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-naive-accent" />
                      {trap}
                    </li>
                  ))}
                </ul>
                <p className="text-sm text-text-muted italic">&ldquo;{pain.prompt}&rdquo;</p>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Audience engagement questions */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="mb-12"
      >
        <p className="text-sm font-semibold uppercase tracking-widest text-text-muted mb-4 text-center">
          Ask your audience
        </p>
        <div className="grid gap-3 md:grid-cols-2">
          {AUDIENCE_QUESTIONS.map((aq, i) => (
            <div key={i} className="rounded-card border border-surface-border bg-elevated/30 p-5">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-grounded-accent text-xs font-bold text-white mb-2">
                {i + 1}
              </span>
              <p className="text-base font-semibold text-text-primary mb-2">{aq.question}</p>
              <p className="text-sm text-text-muted">{aq.examples}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Transition to demo */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="text-center"
      >
        <div className="rounded-card border-2 border-grounded-border bg-grounded-bg/30 p-8">
          <p className="text-h2 text-text-primary mb-2">
            That is not a model problem. It is a meaning problem.
          </p>
          <p className="text-body text-text-secondary max-w-2xl mx-auto mb-6">
            Same model. Same data. Same question. The only variable is whether the agent has a governed
            vocabulary of your business. Watch what happens.
          </p>
          <button
            type="button"
            onClick={onStartDemo}
            className="rounded-pill bg-grounded-accent px-8 py-3 text-base font-semibold text-white transition-all hover:bg-grounded-strong hover:-translate-y-0.5 hover:shadow-lg"
          >
            See the live demo
          </button>
        </div>
      </motion.div>
    </div>
  );
}

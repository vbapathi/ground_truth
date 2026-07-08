"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  IconDatabase,
  IconBrain,
  IconSchema,
  IconRoute,
  IconChevronDown,
  IconShield,
  IconRobot,
  IconMessageChatbot,
  IconChartPie,
  IconUsers,
} from "@tabler/icons-react";
import clsx from "clsx";

const EASE: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];

function FadeIn({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function ArchitectureDiagram() {
  return (
    <div className="relative flex flex-col items-center gap-0">
      {/* 1. User question — top center */}
      <div className="w-full max-w-sm rounded-card border border-surface-border bg-surface p-5 text-center shadow-sm">
        <IconMessageChatbot size={28} className="mx-auto mb-2 text-text-muted" />
        <p className="text-base font-semibold text-text-primary">User asks a question</p>
        <p className="text-sm text-text-secondary mt-1">&ldquo;What&rsquo;s our revenue this quarter?&rdquo;</p>
      </div>

      {/* 2. Fork connector — SVG lines branching left and right */}
      <svg
        viewBox="0 0 600 60"
        className="w-full max-w-2xl h-12 md:h-14"
        preserveAspectRatio="xMidYMid meet"
      >
        <line x1="300" y1="0" x2="300" y2="20" stroke="currentColor" strokeWidth="2" className="text-text-subtle" />
        <line x1="150" y1="20" x2="450" y2="20" stroke="currentColor" strokeWidth="2" className="text-text-subtle" />
        <line x1="150" y1="20" x2="150" y2="60" stroke="currentColor" strokeWidth="2" className="text-naive-accent" />
        <line x1="450" y1="20" x2="450" y2="60" stroke="currentColor" strokeWidth="2" className="text-grounded-accent" />
        <circle cx="150" cy="20" r="4" fill="currentColor" className="text-naive-accent" />
        <circle cx="450" cy="20" r="4" fill="currentColor" className="text-grounded-accent" />
      </svg>

      {/* 3. Two-lane labels */}
      <div className="w-full grid grid-cols-2 gap-6">
        <p className="text-center text-sm font-semibold uppercase tracking-widest text-naive-accent">
          Path A: Raw schema only
        </p>
        <p className="text-center text-sm font-semibold uppercase tracking-widest text-grounded-accent">
          Path B: Ontology-grounded
        </p>
      </div>

      {/* 4. Two-lane flow cards */}
      <div className="w-full grid grid-cols-2 gap-6 mt-4">
        {/* Left lane — naive path */}
        <div className="flex flex-col items-center gap-3">
          <div className="w-full rounded-card border border-naive-border bg-naive-bg/30 p-4 text-center">
            <IconDatabase size={22} className="mx-auto mb-1.5 text-naive-accent" />
            <p className="text-sm font-semibold text-naive-accent">Tables + columns</p>
            <p className="text-sm text-text-secondary mt-1">DDL schema only. No definitions.</p>
          </div>
          <IconArrowDown className="text-naive-accent" />
          <div className="w-full rounded-card border border-surface-border bg-surface p-4 text-center">
            <IconBrain size={22} className="mx-auto mb-1.5 text-text-muted" />
            <p className="text-sm font-semibold text-text-primary">Claude Sonnet 4.6</p>
            <p className="text-sm text-text-secondary mt-1">Guesses what &ldquo;revenue&rdquo; means</p>
          </div>
          <IconArrowDown className="text-naive-accent" />
          <div className="w-full rounded-card border-2 border-naive-border bg-naive-bg p-5 text-center">
            <IconRobot size={24} className="mx-auto mb-2 text-naive-accent" />
            <p className="text-base font-semibold text-naive-accent">Confident but wrong</p>
            <p className="mt-1 text-sm text-text-secondary">Uses gross revenue instead of net</p>
            <p className="text-sm text-text-secondary">Includes test accounts &amp; refunds</p>
          </div>
        </div>

        {/* Right lane — grounded path */}
        <div className="flex flex-col items-center gap-3">
          <div className="w-full rounded-card border-2 border-grounded-border bg-grounded-bg/50 p-4 text-center">
            <IconSchema size={22} className="mx-auto mb-1.5 text-grounded-accent" />
            <p className="text-sm font-semibold text-grounded-accent">Ontology layer</p>
            <p className="text-sm text-text-secondary mt-1">248 lines of YAML. Definitions, rules, joins.</p>
          </div>
          <IconArrowDown className="text-grounded-accent" />
          <div className="w-full rounded-card border border-surface-border bg-surface p-4 text-center">
            <IconBrain size={22} className="mx-auto mb-1.5 text-text-muted" />
            <p className="text-sm font-semibold text-text-primary">Claude Sonnet 4.6</p>
            <p className="text-sm text-text-secondary mt-1">Knows exact metric definition</p>
          </div>
          <IconArrowDown className="text-grounded-accent" />
          <div className="w-full rounded-card border-2 border-grounded-border bg-grounded-bg p-5 text-center">
            <IconShield size={24} className="mx-auto mb-2 text-grounded-accent" />
            <p className="text-base font-semibold text-grounded-accent">Governed &amp; correct</p>
            <p className="mt-1 text-sm text-text-secondary">Uses net revenue definition</p>
            <p className="text-sm text-text-secondary">Excludes test accounts &amp; refunds</p>
          </div>
        </div>
      </div>

      {/* 5. Bottom callout */}
      <div className="mt-6 w-full rounded-card border border-surface-border bg-elevated/50 px-5 py-3 text-center">
        <p className="text-sm text-text-secondary">
          <span className="font-semibold text-text-primary">Same model. Same data. Same question.</span>{" "}
          The only difference is whether the agent has the ontology.
        </p>
      </div>
    </div>
  );
}

function IconArrowDown({ className }: { className?: string }) {
  return (
    <svg width="16" height="24" viewBox="0 0 16 24" fill="none" className={className}>
      <path d="M8 0V20M8 20L2 14M8 20L14 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const ONTOLOGY_YAML = `cubes:
  - name: transactions
    measures:
      - name: net_revenue
        type: sum
        sql: amount_usd
        filters:
          - sql: "status = 'succeeded'"
          - sql: "patient_id NOT IN (SELECT id FROM patients WHERE notes ILIKE '%test%')"
          - sql: "subscription_id NOT IN (SELECT id FROM subscriptions WHERE tier = 'legacy_founder')"
        description: >
          Revenue excluding refunds, test accounts,
          and legacy_founder ($0) subscriptions.
          Use for board reporting and finance KPIs.

      - name: gross_revenue
        type: sum
        sql: amount_usd
        filters:
          - sql: "status = 'succeeded'"
        description: >
          Raw sum of all succeeded transactions.
          Includes refunds and test accounts.
          Rarely the right answer for reporting.

rules:
  - name: refusal_rule
    description: >
      If a user asks for a metric not defined in
      this ontology, refuse politely. Explain what
      alternatives exist. Never guess.`;

function OntologyPeek() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="rounded-card border border-surface-border bg-surface shadow-sm overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex w-full items-center justify-between px-5 py-4 text-left transition-colors hover:bg-elevated/50"
      >
        <div className="flex items-center gap-3">
          <IconDatabase size={20} className="text-grounded-accent" />
          <div>
            <p className="text-lg font-semibold text-text-primary">Inside the ontology</p>
            <p className="text-sm text-text-secondary">See the 248 lines of YAML that make the difference</p>
          </div>
        </div>
        <motion.div
          animate={{ rotate: expanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <IconChevronDown size={18} className="text-text-muted" />
        </motion.div>
      </button>

      <motion.div
        initial={false}
        animate={{ height: expanded ? "auto" : 0 }}
        transition={{ duration: 0.3, ease: EASE }}
        className="overflow-hidden"
      >
        <div className="border-t border-surface-border px-5 py-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-text-muted">
                What it defines
              </p>
              <ul className="space-y-2">
                {[
                  "5 cubes: patients, subscriptions, transactions, regions, outreach",
                  "Net vs gross revenue with explicit filter logic",
                  "3 definitions of \"active patient\" for different stakeholders",
                  "Fiscal calendar (August start) vs calendar quarters",
                  "Refusal rule: don't guess, offer alternatives",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-body text-text-secondary">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-grounded-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="overflow-x-auto rounded-lg bg-elevated border border-surface-border p-4">
              <pre className="text-sm font-mono text-text-secondary leading-relaxed whitespace-pre">
                {ONTOLOGY_YAML}
              </pre>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function MultiAgentRouting() {
  return (
    <div className="rounded-card border border-surface-border bg-surface p-6 shadow-sm">
      <div className="mb-5">
        <h3 className="text-h2 text-text-primary">Beyond this demo: multi-agent routing</h3>
        <p className="mt-2 text-body text-text-secondary">
          In production, the ontology layer sits at the center of a routing architecture.
          Different questions go to different specialized agents, each grounded in the same ontology.
        </p>
      </div>

      {/* Router diagram */}
      <div className="relative">
        {/* Incoming question */}
        <div className="mx-auto mb-4 max-w-md rounded-card border border-surface-border bg-elevated p-4 text-center">
          <p className="text-base font-semibold text-text-primary">Incoming question</p>
          <p className="text-sm text-text-secondary">&ldquo;Show me churn by region&rdquo;</p>
        </div>

        {/* Router */}
        <div className="mx-auto mb-4 flex max-w-sm items-center justify-center gap-2 rounded-pill border-2 border-grounded-border bg-grounded-bg px-4 py-2">
          <IconRoute size={16} className="text-grounded-accent" />
          <span className="text-base font-semibold text-grounded-accent">Ontology Router</span>
        </div>

        {/* Agent cards */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            {
              icon: IconChartPie,
              name: "Analytics agent",
              description: "SQL generation, KPI queries, dashboards",
              example: "Revenue, churn, engagement metrics",
              active: true,
            },
            {
              icon: IconUsers,
              name: "Survey agent",
              description: "CRM queries, NPS scores, feedback analysis",
              example: "Salesforce, satisfaction data",
              active: false,
            },
            {
              icon: IconMessageChatbot,
              name: "Research agent",
              description: "RAG over documents, knowledge base Q&A",
              example: "Policy docs, clinical guidelines",
              active: false,
            },
          ].map((agent) => (
            <div
              key={agent.name}
              className={clsx(
                "rounded-card border p-4 transition-all",
                agent.active
                  ? "border-grounded-border bg-grounded-bg/50 shadow-sm"
                  : "border-surface-border bg-surface"
              )}
            >
              <agent.icon
                size={20}
                className={agent.active ? "text-grounded-accent" : "text-text-muted"}
              />
              <p className={clsx(
                "mt-2 text-base font-semibold",
                agent.active ? "text-grounded-accent" : "text-text-primary"
              )}>
                {agent.name}
              </p>
              <p className="mt-1 text-sm text-text-secondary">{agent.description}</p>
              <p className="mt-2 text-sm italic text-text-muted">{agent.example}</p>
            </div>
          ))}
        </div>

        <p className="mt-4 text-center text-sm text-text-secondary">
          Each agent shares the same ontology. The router classifies intent and delegates.
          Like BCG&rsquo;s multi-agent pattern: Salesforce for CRM, analytical RAG for data, research agents for documents.
        </p>
      </div>
    </div>
  );
}

export function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto max-w-7xl px-6 py-16">
      <FadeIn>
        <div className="text-center mb-10">
          <p className="text-caption uppercase tracking-widest text-grounded-accent mb-2">
            How it works
          </p>
          <h2 className="text-h1 text-text-primary">
            The ontology is the difference
          </h2>
          <p className="mt-3 text-body text-text-secondary max-w-2xl mx-auto">
            Same model. Same data. Same question. The only variable is whether the agent has
            access to your business vocabulary. 248 lines of YAML. That&rsquo;s what separates
            guessing from knowing.
          </p>
        </div>
      </FadeIn>

      <div className="space-y-6">
        <FadeIn delay={0.1}>
          <ArchitectureDiagram />
        </FadeIn>

        <FadeIn delay={0.2}>
          <OntologyPeek />
        </FadeIn>

        <FadeIn delay={0.3}>
          <MultiAgentRouting />
        </FadeIn>
      </div>
    </section>
  );
}

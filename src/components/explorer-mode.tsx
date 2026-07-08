"use client";

import { motion } from "framer-motion";
import { IconSparkles, IconBulb } from "@tabler/icons-react";
import clsx from "clsx";
import { QuestionInput } from "@/components/question-input";

const BUSINESS_CONTEXT = {
  company: "NorthWind Health Systems",
  description:
    "A fictional health-tech SaaS company with 271K rows of synthetic data across patients, subscriptions, transactions, providers, outreach events, and regions.",
  fiscalNote: "Fiscal year starts in August. FQ1 = Aug-Oct, FQ4 = May-Jul.",
};

const ONTOLOGY_SCOPE = [
  {
    label: "What the governed agent knows",
    items: [
      "Net revenue vs gross revenue definitions",
      "Three definitions of 'active patient' (paying, engaged, all logged-in)",
      "Fiscal calendar (August start, not January)",
      "Voluntary vs involuntary churn",
      "Approved join paths between tables",
      "Which metrics exist and which don't",
    ],
  },
  {
    label: "What it will refuse",
    items: [
      "Undefined or contradictory metrics",
      "Metrics that combine unrelated tables without approved joins",
      "Ambiguous terms without surfacing all definitions",
    ],
  },
];

const SUGGESTED_QUESTIONS = [
  "What is our gross revenue this quarter?",
  "How many patients enrolled last month?",
  "What is the average subscription price by plan tier?",
  "Show me outreach event outcomes by channel",
  "What is the churn rate for basic plan patients?",
  "Which provider specialty has the most patients?",
  "Compare premium vs enterprise plan revenue",
  "How many patients are in each region?",
];

/* ─── Business Context — rendered above the demo ─── */

export function BusinessContext() {
  return (
    <section className="mx-auto max-w-7xl px-6 pt-8">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15, duration: 0.5 }}
        className="rounded-card border border-surface-border bg-surface p-6 shadow-sm"
      >
        <div className="flex items-start gap-3 mb-5">
          <IconSparkles size={24} className="mt-0.5 shrink-0 text-grounded-accent" />
          <div>
            <h2 className="text-h2 text-text-primary">About the demo</h2>
            <p className="mt-1 text-body text-text-secondary">
              Two AI agents answer the same business questions using the same model and data.
              One has a governed ontology. One doesn&rsquo;t. See what breaks.
            </p>
          </div>
        </div>

        {/* Business context */}
        <div className="mb-5 rounded-control border border-surface-border bg-elevated/50 p-5">
          <p className="text-sm font-semibold uppercase tracking-widest text-text-muted mb-3">
            About the data
          </p>
          <p className="text-body text-text-primary font-semibold">
            {BUSINESS_CONTEXT.company}
          </p>
          <p className="mt-1 text-body text-text-secondary">
            {BUSINESS_CONTEXT.description}
          </p>
          <p className="mt-2 text-sm text-text-muted">
            {BUSINESS_CONTEXT.fiscalNote}
          </p>
        </div>

        {/* Scope grid */}
        <div className="grid gap-4 md:grid-cols-2">
          {ONTOLOGY_SCOPE.map((scope) => (
            <div
              key={scope.label}
              className={clsx(
                "rounded-control border p-5",
                scope.label.includes("knows")
                  ? "border-grounded-border bg-grounded-bg/30"
                  : "border-naive-border bg-naive-bg/30"
              )}
            >
              <p className={clsx(
                "text-sm font-semibold mb-3",
                scope.label.includes("knows") ? "text-grounded-accent" : "text-naive-accent"
              )}>
                {scope.label}
              </p>
              <ul className="space-y-1.5">
                {scope.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-text-secondary">
                    <span className={clsx(
                      "mt-2 h-1.5 w-1.5 shrink-0 rounded-full",
                      scope.label.includes("knows") ? "bg-grounded-accent" : "bg-naive-accent"
                    )} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

/* ─── Explorer Input — rendered below the demo ─── */

interface ExplorerModeProps {
  onAsk: (question: string) => void;
  isStreaming: boolean;
}

export function ExplorerMode({ onAsk, isStreaming }: ExplorerModeProps) {
  return (
    <section id="explorer" className="mx-auto max-w-7xl px-6 mt-16">
      <div className="rounded-card border border-surface-border bg-surface p-6 shadow-sm">
        <div className="flex items-start gap-3 mb-5">
          <IconSparkles size={24} className="mt-0.5 shrink-0 text-grounded-accent" />
          <div>
            <h2 className="text-h2 text-text-primary">Try your own questions</h2>
            <p className="mt-1 text-body text-text-secondary">
              The guided demo covers five failure modes. Now ask anything about NorthWind&rsquo;s data.
              Both agents answer live using Claude Sonnet 4.6.
            </p>
          </div>
        </div>

        {/* Suggested questions */}
        <div className="mb-5">
          <div className="flex items-center gap-2 mb-3">
            <IconBulb size={16} className="text-text-muted" />
            <p className="text-sm font-semibold text-text-muted">Suggested questions</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {SUGGESTED_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => onAsk(q)}
                disabled={isStreaming}
                className={clsx(
                  "rounded-pill border border-surface-border bg-elevated px-4 py-2 text-sm text-text-secondary text-left transition-all",
                  isStreaming
                    ? "cursor-not-allowed opacity-50"
                    : "hover:border-grounded-border hover:bg-grounded-bg/40 hover:text-grounded-accent hover:-translate-y-0.5 hover:shadow-sm"
                )}
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Free text input */}
        <div className="border-t border-surface-border pt-4">
          <QuestionInput onSubmit={onAsk} disabled={isStreaming} />
        </div>
      </div>
    </section>
  );
}

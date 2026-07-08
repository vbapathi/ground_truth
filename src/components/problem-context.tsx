"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  IconAlertTriangle,
  IconCurrencyDollar,
  IconUsers,
  IconCalendar,
  IconChartBar,
  IconArrowDown,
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
  const isInView = useInView(ref, { once: true, margin: "-40px" });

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

interface FailureExample {
  icon: React.ElementType;
  domain: string;
  question: string;
  naiveAnswer: string;
  realAnswer: string;
  consequence: string;
  accentColor: string;
}

const FAILURE_EXAMPLES: FailureExample[] = [
  {
    icon: IconCurrencyDollar,
    domain: "Finance",
    question: "What was Q1 revenue?",
    naiveAnswer: "$14.2M",
    realAnswer: "$11.8M (net, excluding refunds & test accounts)",
    consequence: "CFO presented inflated numbers to the board. Caught in audit 3 weeks later. AI initiative shelved.",
    accentColor: "text-naive-accent",
  },
  {
    icon: IconUsers,
    domain: "Healthcare",
    question: "How many active patients do we have?",
    naiveAnswer: "24,500 active patients",
    realAnswer: "14,982 paying active (excludes trial, former, test accounts)",
    consequence: "Staffing model built on 24K patients. Clinics overstaffed by 40%. $2M wasted.",
    accentColor: "text-naive-accent",
  },
  {
    icon: IconCalendar,
    domain: "Retail",
    question: "Compare Q1 to Q2 growth",
    naiveAnswer: "Q1 Jan-Mar vs Q2 Apr-Jun: +12% growth",
    realAnswer: "Fiscal Q1 (Feb-Apr) vs Fiscal Q2 (May-Jul): +3% growth",
    consequence: "Marketing claimed 12% growth in board deck. Finance reported 3%. CEO lost confidence in both teams.",
    accentColor: "text-naive-accent",
  },
  {
    icon: IconChartBar,
    domain: "SaaS",
    question: "What is our churn rate?",
    naiveAnswer: "2.1% monthly churn",
    realAnswer: "4.7% voluntary churn (excluding plan migrations, counted as cancellations by the naive query)",
    consequence: "Investor deck showed 2.1% churn. Due diligence found 4.7%. Valuation dropped by $30M.",
    accentColor: "text-naive-accent",
  },
];

function FailureCard({ example, index }: { example: FailureExample; index: number }) {
  const Icon = example.icon;

  return (
    <FadeIn delay={index * 0.1}>
      <div className="group rounded-card border border-surface-border bg-surface p-5 shadow-sm transition-all duration-200 hover:shadow-md hover:border-naive-border">
        {/* Header */}
        <div className="flex items-center gap-2 mb-3">
          <Icon size={18} className="text-text-muted" />
          <span className="text-caption font-medium uppercase tracking-widest text-text-muted">
            {example.domain}
          </span>
        </div>

        {/* Question */}
        <p className="text-body font-medium text-text-primary mb-4">
          &ldquo;{example.question}&rdquo;
        </p>

        {/* Comparison */}
        <div className="space-y-3">
          <div className="rounded-control border border-naive-border bg-naive-bg p-3">
            <p className="text-caption font-medium uppercase tracking-widest text-naive-accent mb-1">
              AI answered
            </p>
            <p className="text-body font-medium text-text-primary">
              {example.naiveAnswer}
            </p>
          </div>

          <div className="rounded-control border border-grounded-border bg-grounded-bg p-3">
            <p className="text-caption font-medium uppercase tracking-widest text-grounded-accent mb-1">
              Correct answer
            </p>
            <p className="text-body font-medium text-text-primary">
              {example.realAnswer}
            </p>
          </div>
        </div>

        {/* Consequence */}
        <div className="mt-4 flex items-start gap-2">
          <IconAlertTriangle size={14} className="mt-0.5 shrink-0 text-naive-strong" />
          <p className="text-caption text-text-secondary leading-relaxed">
            {example.consequence}
          </p>
        </div>
      </div>
    </FadeIn>
  );
}

function StatBlock({ value, label, delay }: { value: string; label: string; delay: number }) {
  return (
    <FadeIn delay={delay} className="text-center">
      <p className="text-h1 font-semibold text-text-primary">{value}</p>
      <p className="mt-1 text-caption text-text-muted">{label}</p>
    </FadeIn>
  );
}

export function ProblemContext() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      {/* Section header */}
      <FadeIn>
        <div className="text-center mb-6">
          <p className="text-caption uppercase tracking-widest text-naive-accent mb-2">
            The problem
          </p>
          <h2 className="text-h1 text-text-primary">
            AI doesn&rsquo;t crash. It confidently gives the wrong answer.
          </h2>
          <p className="mt-4 text-body text-text-secondary max-w-2xl mx-auto">
            These are real failure patterns from enterprise AI deployments. The model responds.
            It sounds right. The numbers look plausible. And the business makes decisions on fiction.
          </p>
        </div>
      </FadeIn>

      {/* Stats row */}
      <div className="my-10 grid grid-cols-3 gap-6 rounded-card border border-surface-border bg-surface p-6 shadow-sm">
        <StatBlock value="95%" label="of enterprise AI pilots fail to reach production" delay={0.1} />
        <StatBlock value="63%" label="hallucination rate without ontology grounding" delay={0.2} />
        <StatBlock value="1.7%" label="hallucination rate with ontology (Ali et al. 2026)" delay={0.3} />
      </div>

      {/* Failure example cards */}
      <div className="grid gap-5 sm:grid-cols-2">
        {FAILURE_EXAMPLES.map((example, i) => (
          <FailureCard key={example.domain} example={example} index={i} />
        ))}
      </div>

      {/* Transition to demo */}
      <FadeIn delay={0.4}>
        <div className="mt-12 text-center">
          <div className={clsx(
            "inline-flex items-center gap-2 rounded-pill border border-grounded-border bg-grounded-bg px-5 py-2.5",
            "text-body font-medium text-grounded-accent"
          )}>
            <span>See it happen live below</span>
            <IconArrowDown size={16} className="animate-bounce" />
          </div>
          <p className="mt-3 text-caption text-text-muted">
            Same model. Same data. Same question. Watch the difference that 248 lines of YAML makes.
          </p>
        </div>
      </FadeIn>
    </section>
  );
}

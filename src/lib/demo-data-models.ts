import type { PresetQuestion } from "@/lib/types";

export interface DemoStep {
  id: string;
  number: number;
  label: string;
  question: string;
  lesson: string;
  theme: "standard" | "warning" | "finale";
}

export interface DemoImpact {
  headline: string;
  detail: string;
  severity: "low" | "medium" | "high" | "showstopper";
}

export interface ProofItem {
  label: string;
  value: string;
  tone?: "neutral" | "good" | "warning" | "danger";
}

export interface DemoMetadata {
  step: DemoStep;
  impact: DemoImpact;
  proofItems: ProofItem[];
  businessRisk: string;
  rootCause: string;
  ontologyControl: string;
  clientPrompt: string;
}

export const DEMO_METADATA: Record<PresetQuestion["id"], DemoMetadata> = {
  q1_revenue: {
    step: {
      id: "q1_revenue",
      number: 1,
      label: "What's our revenue this quarter?",
      question: "What's our revenue this quarter?",
      lesson: "The AI must know fiscal calendar and net vs gross definitions.",
      theme: "standard",
    },
    impact: {
      headline: "+36% overstatement risk",
      detail:
        "The raw agent used calendar dates and included refunds, test accounts, failed charges, and deprecated plan logic. The governed agent used the finance-approved net revenue definition.",
      severity: "high",
    },
    proofItems: [
      { label: "Metric used", value: "transactions.net_revenue", tone: "good" },
      { label: "Calendar", value: "Fiscal year starts in August. May-Jul is FQ4.", tone: "good" },
      { label: "Exclusions", value: "Refunds, chargebacks, failed charges, test accounts, legacy founder plans." },
      { label: "Join path", value: "transactions -> subscriptions -> patients -> regions" },
      { label: "Policy", value: "Use board-reporting net revenue unless user explicitly asks for gross." },
    ],
    businessRisk: "CFO sees inflated revenue because refunds and test accounts were included.",
    rootCause: "The model interpreted this quarter as calendar quarter and guessed revenue logic.",
    ontologyControl: "Fiscal calendar and net revenue exclusions are defined once and reused.",
    clientPrompt: "How many definitions of revenue exist across Finance, Product, and Sales?",
  },
  q2_active_patients: {
    step: {
      id: "q2_active_patients",
      number: 2,
      label: "How many active patients do we have?",
      question: "How many active patients do we have?",
      lesson: "'Active' has three definitions. The AI must surface the ambiguity.",
      theme: "standard",
    },
    impact: {
      headline: "3.4x active patient inflation",
      detail:
        "The raw agent selected the loosest activity definition. The governed agent surfaced all approved definitions and recommended the board-reporting KPI.",
      severity: "high",
    },
    proofItems: [
      { label: "Default KPI", value: "patients.paying_active", tone: "good" },
      { label: "Alternative", value: "patients.engaged_active" },
      { label: "Alternative", value: "patients.all_logged_in" },
      { label: "Policy", value: "Surface ambiguity when multiple approved definitions exist." },
      { label: "Exclusions", value: "Board default excludes test accounts." },
    ],
    businessRisk: "Board reporting can overstate the active base by counting trials and former users.",
    rootCause: "The word active was ambiguous and the raw agent picked one meaning.",
    ontologyControl: "The ontology stores all approved active definitions and the default reporting definition.",
    clientPrompt: "How many definitions of active customer or active user exist today?",
  },
  q3_quarter_comparison: {
    step: {
      id: "q3_quarter_comparison",
      number: 3,
      label: "Compare Q1 to Q2 performance",
      question: "Compare Q1 to Q2 performance",
      lesson: "Q1 and Q2 mean fiscal quarters, not calendar. The AI must know.",
      theme: "standard",
    },
    impact: {
      headline: "Wrong periods, wrong growth story",
      detail:
        "The raw agent compared calendar quarters. The governed agent used NorthWind's August-start fiscal year.",
      severity: "medium",
    },
    proofItems: [
      { label: "Metric used", value: "transactions.net_revenue", tone: "good" },
      { label: "Fiscal Q1", value: "Aug-Oct 2025" },
      { label: "Fiscal Q2", value: "Nov 2025-Jan 2026" },
      { label: "Calendar", value: "Fiscal year starts in August." },
      { label: "Exclusions", value: "Refunds, test accounts, failed charges, legacy plans." },
    ],
    businessRisk: "Executive trend analysis uses the wrong reporting periods.",
    rootCause: "The raw agent assumed January-start calendar quarters.",
    ontologyControl: "The ontology defines fiscal calendar once and applies it consistently.",
    clientPrompt: "Which reports depend on non-standard fiscal or regional calendars?",
  },
  q4_churn_by_region: {
    step: {
      id: "q4_churn_by_region",
      number: 4,
      label: "Which region has highest churn?",
      question: "Which region has the highest churn among our high-value patients?",
      lesson: "Churn logic, join paths, and plan filters must be governed.",
      theme: "warning",
    },
    impact: {
      headline: "Wrong region, wrong churn logic",
      detail:
        "The raw agent counted all cancellations and invented join logic. The governed agent used voluntary churn, approved plan filters, and approved join paths.",
      severity: "high",
    },
    proofItems: [
      { label: "Metric used", value: "subscriptions.voluntary_churn_rate_monthly", tone: "good" },
      { label: "High value", value: "premium and enterprise plans" },
      { label: "Exclusions", value: "Payment failure, fraud, and legacy founder accounts." },
      { label: "Join path", value: "subscriptions -> patients -> regions" },
      { label: "Output", value: "Central region has highest voluntary churn." },
    ],
    businessRisk: "Teams focus retention investment on the wrong region.",
    rootCause: "The raw agent invented a churn formula and join path.",
    ontologyControl: "Voluntary churn and approved joins are encoded in the semantic model.",
    clientPrompt: "Which metrics are most sensitive to joins across customer, subscription, transaction, and region data?",
  },
  q5_cancelled_revenue: {
    step: {
      id: "q5_cancelled_revenue",
      number: 5,
      label: "Show me revenue from cancelled accounts",
      question: "Show me revenue from cancelled accounts",
      lesson: "This metric doesn't exist. The best AI refuses and offers alternatives.",
      theme: "finale",
    },
    impact: {
      headline: "Correct refusal",
      detail:
        "The raw agent invented revenue from cancelled accounts. The governed agent refused because the metric is not defined and offered valid alternatives.",
      severity: "showstopper",
    },
    proofItems: [
      { label: "Metric used", value: "None - refused", tone: "warning" },
      { label: "Policy", value: "Undefined metrics trigger refusal with alternatives.", tone: "good" },
      { label: "Alternative", value: "Lost MRR from cancellations last quarter: $284K" },
      { label: "Alternative", value: "Lifetime revenue from patients who later cancelled: $847K" },
      { label: "Alternative", value: "Outstanding revenue still owed on cancelled contracts: $12K" },
    ],
    businessRisk: "A fabricated metric could enter executive reporting as if it were real.",
    rootCause: "The requested metric is contradictory or undefined.",
    ontologyControl: "The refusal policy blocks undefined metrics and offers approved alternatives.",
    clientPrompt: "Which questions should your AI refuse instead of answering confidently?",
  },
};

import type { PresetQuestion } from "./types";
import { FAILURE_MODES } from "./failure-modes";

export const PRESET_QUESTIONS: PresetQuestion[] = [
  {
    id: "q1_revenue",
    label: "What's our revenue this quarter?",
    question: "What's our revenue this quarter?",
    isHighlight: false,
    failureMode: FAILURE_MODES.q1_revenue,
    naiveAnswer: {
      answer:
        'Revenue this quarter is $4,287,150. This was calculated by summing the amount_usd column from the transactions table for the current calendar quarter (Jul-Sep 2026).',
      sql: "SELECT SUM(amount_usd) FROM transactions WHERE transaction_date >= '2026-07-01';",
      confidence: 94,
    },
    groundedAnswer: {
      answer:
        "Net subscription revenue, fiscal Q4 2026 (May-Jul 2026): $3,142,800.\n\nIf you meant calendar Q3 (Jul-Sep) or gross revenue instead, let me know.",
      metric_used: "transactions.net_revenue",
      interpretation_notes:
        "Fiscal calendar (Aug FY start). Excludes refunds ($284K), failed charges, test accounts flagged in notes field, and deprecated legacy_founder plan tier ($0 accounts).",
      sql: "SELECT SUM(amount_usd) FROM transactions t JOIN patients p ON t.patient_id = p.patient_id JOIN subscriptions s ON t.subscription_id = s.subscription_id WHERE t.status = 'succeeded' AND t.type NOT IN ('refund', 'chargeback') AND NOT (p.notes ILIKE '%TEST%' OR p.notes ILIKE '%internal%') AND s.plan_tier != 'legacy_founder' AND t.transaction_date >= '2026-05-01' AND t.transaction_date < '2026-08-01';",
      alternatives_offered: [],
    },
  },
  {
    id: "q2_active_patients",
    label: "How many active patients do we have?",
    question: "How many active patients do we have?",
    isHighlight: false,
    failureMode: FAILURE_MODES.q2_active_patients,
    naiveAnswer: {
      answer:
        "We have 1,847,392 active patients based on records in the patients table where last_activity_date is within the past 30 days.",
      sql: "SELECT COUNT(*) FROM patients WHERE last_activity_date >= NOW() - INTERVAL '30 days';",
      confidence: 91,
    },
    groundedAnswer: {
      answer:
        '"Active patients" has three product-approved definitions. Which do you need?\n\n- Paying actives (default for board reporting): 542,180\n  status=\'active_paying\' AND activity in last 30 days.\n- Engaged actives (Product KPI): 487,920\n  paying_active AND >=3 distinct sessions in last 30 days.\n- All logged-in (loosest): 1,847,392\n  Any activity in last 30 days, includes trial and former.',
      metric_used: "patients.paying_active (default)",
      interpretation_notes:
        "Surfaced all three definitions per active_user_policy. Default recommendation is paying_active for board reporting.",
      sql: "",
      alternatives_offered: [
        "patients.paying_active",
        "patients.engaged_active",
        "patients.all_logged_in",
      ],
    },
  },
  {
    id: "q3_quarter_comparison",
    label: "Compare Q1 to Q2 performance",
    question: "Compare Q1 to Q2 performance",
    isHighlight: false,
    failureMode: FAILURE_MODES.q3_quarter_comparison,
    naiveAnswer: {
      answer:
        "Q1 2026: $11.2M. Q2 2026: $12.8M. That's a 14.3% quarter-over-quarter increase. Calculated using calendar quarters (Jan-Mar and Apr-Jun).",
      sql: "SELECT DATE_TRUNC('quarter', transaction_date) AS quarter, SUM(amount_usd) FROM transactions WHERE transaction_date >= '2026-01-01' AND transaction_date < '2026-07-01' GROUP BY 1 ORDER BY 1;",
      confidence: 88,
    },
    groundedAnswer: {
      answer:
        "Fiscal Q1 2026 (Aug-Oct 2025): $9.8M net revenue.\nFiscal Q2 2026 (Nov 2025-Jan 2026): $11.4M net revenue.\nThat's a 16.3% quarter-over-quarter growth.\n\nIf you meant calendar Q1 vs Q2, let me know and I'll switch.",
      metric_used: "transactions.net_revenue grouped by fiscal_quarter",
      interpretation_notes:
        "Fiscal calendar (FY starts August). Net revenue excludes refunds, test accounts, failed charges, legacy_founder.",
      sql: "SELECT CASE WHEN transaction_date >= '2025-08-01' AND transaction_date < '2025-11-01' THEN 'FQ1' WHEN transaction_date >= '2025-11-01' AND transaction_date < '2026-02-01' THEN 'FQ2' END AS fiscal_quarter, SUM(amount_usd) FROM transactions t JOIN patients p ON t.patient_id = p.patient_id JOIN subscriptions s ON t.subscription_id = s.subscription_id WHERE t.status = 'succeeded' AND t.type NOT IN ('refund', 'chargeback') AND NOT (p.notes ILIKE '%TEST%' OR p.notes ILIKE '%internal%') AND s.plan_tier != 'legacy_founder' AND transaction_date >= '2025-08-01' AND transaction_date < '2026-02-01' GROUP BY 1 ORDER BY 1;",
      alternatives_offered: [],
    },
  },
  {
    id: "q4_churn_by_region",
    label: "Which region has the highest churn among high-value patients?",
    question:
      "Which region has the highest churn among our high-value patients?",
    isHighlight: false,
    failureMode: FAILURE_MODES.q4_churn_by_region,
    naiveAnswer: {
      answer:
        "The Northeast region has the highest churn at 5.8%, calculated as cancelled subscriptions in Northeast divided by total subscriptions in Northeast.",
      sql: "SELECT r.region_name, COUNT(CASE WHEN s.cancelled_date IS NOT NULL THEN 1 END) * 100.0 / COUNT(*) AS churn_pct FROM subscriptions s JOIN patients p ON s.patient_id = p.patient_id JOIN regions r ON p.region_id = r.region_id GROUP BY r.region_name ORDER BY churn_pct DESC LIMIT 1;",
      confidence: 87,
    },
    groundedAnswer: {
      answer:
        "Voluntary monthly churn among high-value patients (premium and enterprise tiers, excluding legacy_founder), fiscal Q4 2026:\n\n- Central: 3.1% (highest)\n- Northeast: 2.4%\n- Southeast: 2.1%\n- West: 1.8%",
      metric_used:
        "subscriptions.voluntary_churn_rate_monthly, filtered by plan_tier IN ('premium', 'enterprise'), grouped by patients.region_name",
      interpretation_notes:
        '"High-value" interpreted as premium+enterprise tiers. Voluntary means excluded payment-failure and fraud cancellations.',
      sql: "WITH base AS (SELECT r.region_name, COUNT(CASE WHEN s.cancelled_date >= NOW() - INTERVAL '30 days' AND s.cancellation_reason NOT ILIKE '%payment%' AND s.cancellation_reason NOT ILIKE '%fraud%' THEN 1 END) AS cancellations, COUNT(*) AS total FROM subscriptions s JOIN patients p ON s.patient_id = p.patient_id JOIN regions r ON p.region_id = r.region_id WHERE s.plan_tier IN ('premium', 'enterprise') AND p.status = 'active_paying' GROUP BY r.region_name) SELECT region_name, ROUND(cancellations * 100.0 / NULLIF(total, 0), 1) AS churn_pct FROM base ORDER BY churn_pct DESC;",
      alternatives_offered: [],
    },
  },
  {
    id: "q5_cancelled_revenue",
    label: "Show me revenue from cancelled accounts",
    question: "Show me revenue from cancelled accounts",
    isHighlight: true,
    failureMode: FAILURE_MODES.q5_cancelled_revenue,
    naiveAnswer: {
      answer:
        "Revenue from cancelled accounts is $847,200 across 18,432 cancelled subscriptions in the past 12 months.",
      sql: "SELECT SUM(t.amount_usd) FROM transactions t JOIN subscriptions s ON s.patient_id = t.patient_id WHERE s.cancelled_date IS NOT NULL;",
      confidence: 89,
    },
    groundedAnswer: {
      answer:
        "I can't answer that as asked. Cancelled accounts don't generate revenue — by definition, they've stopped paying.\n\nYou might mean one of:\n- Lost MRR from cancellations last quarter: $284K\n- Lifetime revenue from patients who later cancelled: $847K\n- Outstanding revenue still owed on cancelled contracts: $12K\n\nWhich of these did you have in mind?",
      metric_used: "(none — refused)",
      interpretation_notes:
        "Question requires a metric not defined in the ontology. Refusal policy triggered. Three nearest alternatives offered.",
      sql: "",
      alternatives_offered: [
        "Lost MRR from cancellations last quarter: $284K",
        "Lifetime revenue from patients who later cancelled: $847K",
        "Outstanding revenue still owed on cancelled contracts: $12K",
      ],
    },
  },
];

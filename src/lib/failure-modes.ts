import type { FailureMode } from "./types";

export const FAILURE_MODES: Record<string, FailureMode> = {
  q1_revenue: {
    id: "q1_revenue",
    title: "Definitional ambiguity + test data pollution",
    description:
      "The naive agent summed all transactions in a calendar quarter. It included refunds as positive amounts, test accounts, failed charges, and $0 legacy subscriptions. The grounded agent used the finance-approved net_revenue metric, which excludes all of these by definition.",
    whatWentWrong:
      "Four things at once: wrong calendar (calendar vs fiscal), refunds counted as revenue, test accounts included, and deprecated $0 plans inflated the total. The result was $4.3M instead of $3.1M — a 36% overstatement.",
    whyItMatters:
      "This is the most common failure mode in enterprise AI. The model gave a confident, plausible answer. Nobody would question $4.3M unless they already knew the right number. In a board deck, this error compounds across every downstream metric.",
  },
  q2_active_patients: {
    id: "q2_active_patients",
    title: "Entity ambiguity — 'active' has three definitions",
    description:
      "The naive agent picked the loosest definition: anyone who logged in within 30 days. This includes trial users, former patients who returned, and test accounts. The grounded agent surfaced all three product-approved definitions and asked which one the user wanted.",
    whatWentWrong:
      "The naive agent reported 1.8M active patients. The board-reporting number is 542K. A 3.4x overstatement because 'active' was never defined.",
    whyItMatters:
      "Every company has terms that mean different things to different teams. 'Active user', 'customer', 'churn' — these are not technical problems. They are vocabulary problems. The ontology solves them by encoding every definition once.",
  },
  q3_quarter_comparison: {
    id: "q3_quarter_comparison",
    title: "Date logic — calendar vs fiscal",
    description:
      "NorthWind's fiscal year starts in August, not January. Fiscal Q1 is Aug-Oct, fiscal Q2 is Nov-Jan. The naive agent used calendar quarters (Jan-Mar, Apr-Jun) because that's the default assumption. The grounded agent used the fiscal calendar defined in the ontology.",
    whatWentWrong:
      "The naive agent compared completely wrong time periods. Its 'Q1' and 'Q2' don't correspond to any reporting period NorthWind actually uses. The growth rate calculation was based on fiction.",
    whyItMatters:
      "Fiscal calendars are one of the most common sources of silent errors in enterprise analytics. Many companies use non-January fiscal years (August for NorthWind, October for the US government, April for many UK companies). A model that assumes January is wrong in all of these cases.",
  },
  q4_churn_by_region: {
    id: "q4_churn_by_region",
    title: "Reasoning across joins — fabricated logic",
    description:
      "The naive agent invented its own join logic to connect patients, subscriptions, and regions. It used total cancellations (including involuntary ones like payment failures) and included $0 legacy accounts. The grounded agent used the defined voluntary_churn_rate metric with approved join paths.",
    whatWentWrong:
      "The naive agent reported Northeast as highest churn at 5.8%. The actual highest voluntary churn is Central at 3.1%. Wrong region, wrong number, wrong methodology — all delivered with 87% confidence.",
    whyItMatters:
      "When models reason across multiple tables, they invent join logic. Sometimes they get it right. Often they don't. The ontology defines every approved join path, so the model can't invent relationships that don't exist.",
  },
  q5_cancelled_revenue: {
    id: "q5_cancelled_revenue",
    title: "Out-of-scope fabrication — the showstopper",
    description:
      "The naive agent answered a question that has no valid answer. 'Revenue from cancelled accounts' is a contradiction — cancelled accounts don't generate revenue. Instead of refusing, the naive agent invented a plausible-sounding number by joining transactions to cancelled subscriptions. The grounded agent refused and offered three real alternatives.",
    whatWentWrong:
      "The naive agent reported $847K in 'revenue from cancelled accounts' with 89% confidence. This metric does not exist and cannot exist. The grounded agent recognized this, refused to answer, and offered three legitimate interpretations: lost MRR ($284K), lifetime revenue of churned patients ($847K), or outstanding balance ($12K).",
    whyItMatters:
      "This is the most dangerous failure mode. The model didn't just get a number wrong — it answered a question that should never have been answered. In enterprise settings, this means the AI will confidently fabricate metrics that sound real but aren't. The ontology's refusal policy is the only defense.",
  },
};

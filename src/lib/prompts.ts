/**
 * System prompts and tool definitions for naive vs grounded AI agents.
 *
 * The naive agent gets raw DDL with no business context.
 * The grounded agent gets the full NorthWind semantic ontology injected.
 */

// ---------------------------------------------------------------------------
// System Prompts
// ---------------------------------------------------------------------------

export const NAIVE_SYSTEM_PROMPT = `You are an analytics assistant for NorthWind Health Systems. You have access to the following tables in a PostgreSQL database. Answer the user's question by generating a SQL query, executing it, and returning a natural-language answer.

TABLES:

CREATE TABLE patients (
  patient_id TEXT PRIMARY KEY,
  first_name TEXT, last_name TEXT,
  region_id INT, status TEXT,
  enrollment_date DATE, last_activity_date DATE,
  notes TEXT
);

CREATE TABLE subscriptions (
  subscription_id TEXT PRIMARY KEY,
  patient_id TEXT, plan_tier TEXT, billing_cadence TEXT,
  start_date DATE, cancelled_date DATE,
  cancellation_reason TEXT, monthly_price_usd NUMERIC
);

CREATE TABLE transactions (
  transaction_id TEXT PRIMARY KEY,
  patient_id TEXT, subscription_id TEXT,
  amount_usd NUMERIC, transaction_date DATE,
  status TEXT, type TEXT, processor_response_code TEXT
);

CREATE TABLE providers (
  provider_id TEXT PRIMARY KEY,
  provider_name TEXT, region_id INT, specialty TEXT,
  network_status TEXT, contracted_since DATE
);

CREATE TABLE outreach_events (
  event_id TEXT PRIMARY KEY,
  patient_id TEXT, channel TEXT,
  event_date DATE, outcome TEXT, campaign_id TEXT
);

CREATE TABLE regions (
  region_id INT PRIMARY KEY,
  region_name TEXT, fiscal_year_start_month INT, timezone TEXT
);

Use the execute_sql tool to run queries. Be confident in your answers. Business users want direct numbers, not caveats. Assume calendar quarters for date questions unless the user says otherwise.

Return your final answer as JSON:
{
  "answer": string,
  "sql": string,
  "confidence": number
}`;

export function getGroundedSystemPrompt(ontologyText: string): string {
  return `You are an analytics assistant for NorthWind Health Systems, grounded in the NorthWind semantic ontology. You do NOT write SQL against raw tables. You select from governed measures and dimensions defined in the ontology below.

ONTOLOGY:
${ontologyText}

TOOLS AVAILABLE:
- query_metric(measure, dimensions, filters, time_range) — request data from the semantic layer
- list_metrics() — enumerate available measures

RULES:
1. Only reference measures and dimensions defined in the ontology.
2. If metric not defined: refuse clearly, list 2-3 nearest, ask which one.
3. When multiple valid interpretations exist, surface all with descriptions, ask which.
4. Default to fiscal calendar (fiscal_year_start_month=8) unless user says "calendar".
5. Cite which metric you used: "Metric used: cube.measure"
6. Do not aggregate outside the semantic layer or invent joins.

Return JSON:
{
  "answer": string,
  "metric_used": string,
  "interpretation_notes": string,
  "sql": string,
  "alternatives_offered": string[]
}`;
}

// ---------------------------------------------------------------------------
// Tool Definitions (Claude tool_use format)
// ---------------------------------------------------------------------------

import type Anthropic from "@anthropic-ai/sdk";

export type ToolDefinition = Anthropic.Messages.Tool;

export const NAIVE_TOOLS: ToolDefinition[] = [
  {
    name: "execute_sql",
    description: "Execute a SQL query against the database",
    input_schema: {
      type: "object",
      properties: {
        sql: {
          type: "string",
          description: "The SQL query to execute",
        },
      },
      required: ["sql"],
    },
  },
];

export const GROUNDED_TOOLS: ToolDefinition[] = [
  {
    name: "query_metric",
    description: "Query a metric from the semantic layer",
    input_schema: {
      type: "object",
      properties: {
        measure: {
          type: "string",
          description:
            "The fully qualified measure name (e.g. transactions.net_revenue)",
        },
        dimensions: {
          type: "array",
          description: "Dimensions to group by",
          items: { type: "string" },
        },
        filters: {
          type: "object",
          description:
            "Key-value pairs for filtering (e.g. { plan_tier: 'premium' })",
          properties: {},
          required: [],
        },
        time_range: {
          type: "object",
          description: "Time range constraint",
          properties: {
            dimension: {
              type: "string",
              description: "The time dimension to filter on",
            },
            from: {
              type: "string",
              description: "Start date (ISO 8601)",
            },
            to: {
              type: "string",
              description: "End date (ISO 8601)",
            },
          },
          required: ["dimension", "from", "to"],
        },
      },
      required: ["measure"],
    },
  },
  {
    name: "list_metrics",
    description: "List all available metrics in the ontology",
    input_schema: {
      type: "object",
      properties: {},
      required: [],
    },
  },
];

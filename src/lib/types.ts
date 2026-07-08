export type AgentMode = "naive" | "grounded";

export interface AskRequest {
  question: string;
  mode: AgentMode;
}

export interface NaiveResponse {
  answer: string;
  sql: string;
  confidence: number;
}

export interface GroundedResponse {
  answer: string;
  metric_used: string;
  interpretation_notes: string;
  sql: string;
  alternatives_offered: string[];
}

export type AgentResponse = NaiveResponse | GroundedResponse;

export interface StreamChunk {
  type: "text" | "done" | "error";
  content: string;
  mode: AgentMode;
}

export interface PresetQuestion {
  id: string;
  label: string;
  question: string;
  isHighlight: boolean;
  failureMode: FailureMode;
  naiveAnswer: NaiveResponse;
  groundedAnswer: GroundedResponse;
}

export interface FailureMode {
  id: string;
  title: string;
  description: string;
  whatWentWrong: string;
  whyItMatters: string;
}

export interface OntologyCube {
  name: string;
  sql_table: string;
  joins?: OntologyJoin[];
  dimensions: OntologyDimension[];
  measures?: OntologyMeasure[];
}

export interface OntologyJoin {
  name: string;
  sql: string;
  relationship: "many_to_one" | "one_to_many" | "one_to_one";
}

export interface OntologyDimension {
  name: string;
  sql: string;
  type?: string;
  primary_key?: boolean;
  description?: string;
}

export interface OntologyMeasure {
  name: string;
  type: "count" | "sum" | "number";
  sql?: string;
  filters?: OntologyFilter[];
  description?: string;
}

export interface OntologyFilter {
  sql: string;
}

export interface OntologyView {
  name: string;
  description: string;
  cubes: Array<{
    join_path: string;
    includes: string[];
  }>;
}

export interface OntologyRules {
  refusal_policy: string;
  join_policy: string;
  date_policy: string;
  active_user_policy: string;
}

export interface Ontology {
  version: string;
  name: string;
  description: string;
  cubes: OntologyCube[];
  views: OntologyView[];
  rules: OntologyRules;
}

export interface MetricQuery {
  measure: string;
  dimensions?: string[];
  filters?: Record<string, string>;
  time_range?: {
    dimension: string;
    from: string;
    to: string;
  };
}

export interface MetricResult {
  rows: Record<string, string | number | boolean>[];
  sql: string;
  measure: string;
}

export interface MetricNotFoundError {
  type: "metric_not_found";
  requested: string;
  nearest: string[];
}

export interface CachedAgentResponse {
  displayText: string;
  donePayload: NaiveResponse | GroundedResponse;
}

export interface CacheEntry<T> {
  value: T;
  expires_at: number;
}

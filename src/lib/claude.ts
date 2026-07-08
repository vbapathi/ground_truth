import Anthropic from "@anthropic-ai/sdk";
import type { MessageParam, ContentBlockParam } from "@anthropic-ai/sdk/resources/messages";

import type {
  AgentMode,
  StreamChunk,
  NaiveResponse,
  GroundedResponse,
  MetricQuery,
} from "@/lib/types";
import { query } from "@/lib/db";
import { queryMetric, listMetrics } from "@/lib/semantic-adapter";
import { PRESET_QUESTIONS } from "@/lib/preset-questions";
import {
  NAIVE_SYSTEM_PROMPT,
  getGroundedSystemPrompt,
  NAIVE_TOOLS,
  GROUNDED_TOOLS,
  type ToolDefinition,
} from "@/lib/prompts";

const MODEL = "claude-sonnet-4-6";
const MAX_TOKENS = 2048;
const MAX_TOOL_ROUNDS = 10;
const HARDCODED_CHAR_DELAY_MS = 8;

async function loadOntologyText(): Promise<string> {
  const fs = await import("fs/promises");
  const path = await import("path");
  const ontologyPath = path.join(process.cwd(), "ontology", "northwind.yaml");
  return fs.readFile(ontologyPath, "utf-8");
}

interface ToolUseBlock {
  type: "tool_use";
  id: string;
  name: string;
  input: Record<string, unknown>;
}

interface TextBlock {
  type: "text";
  text: string;
}

type ContentBlock = ToolUseBlock | TextBlock;

async function executeNaiveTool(
  name: string,
  input: Record<string, unknown>
): Promise<string> {
  if (name !== "execute_sql") {
    return JSON.stringify({ error: `Unknown tool: ${name}` });
  }

  const sql = input.sql;
  if (typeof sql !== "string") {
    return JSON.stringify({ error: "Missing or invalid 'sql' parameter" });
  }

  try {
    const rows = await query(sql);
    return JSON.stringify({ rows, row_count: rows.length });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return JSON.stringify({ error: message });
  }
}

async function executeGroundedTool(
  name: string,
  input: Record<string, unknown>
): Promise<string> {
  if (name === "list_metrics") {
    try {
      const metrics = await listMetrics();
      return JSON.stringify(metrics);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      return JSON.stringify({ error: message });
    }
  }

  if (name === "query_metric") {
    const metricInput: MetricQuery = {
      measure: input.measure as string,
      dimensions: (input.dimensions as string[] | undefined) ?? undefined,
      filters: (input.filters as Record<string, string> | undefined) ?? undefined,
      time_range: input.time_range as MetricQuery["time_range"] | undefined,
    };

    try {
      const result = await queryMetric(metricInput);
      return JSON.stringify(result);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      return JSON.stringify({ error: message });
    }
  }

  return JSON.stringify({ error: `Unknown tool: ${name}` });
}

function tryExtractFromJson(text: string): {
  answer: string;
  sql?: string;
  confidence?: number;
  metric_used?: string;
  interpretation_notes?: string;
  alternatives_offered?: string[];
} | null {
  const trimmed = text.trim();

  const jsonMatch = trimmed.match(/^```json\s*\n?([\s\S]*?)\n?```$/);
  const jsonStr = jsonMatch ? jsonMatch[1] : trimmed;

  try {
    const parsed = JSON.parse(jsonStr);
    if (parsed && typeof parsed.answer === "string") {
      return {
        answer: parsed.answer,
        sql: parsed.sql,
        confidence: typeof parsed.confidence === "number"
          ? Math.round(parsed.confidence * (parsed.confidence <= 1 ? 100 : 1))
          : undefined,
        metric_used: parsed.metric_used,
        interpretation_notes: parsed.interpretation_notes,
        alternatives_offered: parsed.alternatives_offered,
      };
    }
  } catch {
    // not JSON
  }
  return null;
}

export async function* askAgent(
  question: string,
  mode: AgentMode
): AsyncGenerator<StreamChunk> {
  let systemPrompt: string;
  let tools: ToolDefinition[];
  let executeTool: (
    name: string,
    input: Record<string, unknown>
  ) => Promise<string>;

  if (mode === "naive") {
    systemPrompt = NAIVE_SYSTEM_PROMPT;
    tools = NAIVE_TOOLS;
    executeTool = executeNaiveTool;
  } else {
    const ontologyText = await loadOntologyText();
    systemPrompt = getGroundedSystemPrompt(ontologyText);
    tools = GROUNDED_TOOLS;
    executeTool = executeGroundedTool;
  }

  const client = new Anthropic();

  const messages: MessageParam[] = [
    { role: "user", content: question },
  ];

  try {
    let rounds = 0;

    while (rounds < MAX_TOOL_ROUNDS) {
      rounds++;

      const response = await client.messages.create({
        model: MODEL,
        max_tokens: MAX_TOKENS,
        system: systemPrompt,
        tools,
        messages,
      });

      const textParts: string[] = [];
      const toolUseBlocks: ToolUseBlock[] = [];

      for (const block of response.content as ContentBlock[]) {
        if (block.type === "text") {
          textParts.push(block.text);
        } else if (block.type === "tool_use") {
          toolUseBlocks.push(block);
        }
      }

      if (toolUseBlocks.length === 0 || response.stop_reason === "end_turn") {
        const rawText = textParts.join("");
        const extracted = tryExtractFromJson(rawText);

        if (extracted) {
          yield { type: "text", content: extracted.answer, mode };
          const donePayload = {
            answer: extracted.answer,
            sql: extracted.sql,
            confidence: extracted.confidence,
            metric_used: extracted.metric_used,
            interpretation_notes: extracted.interpretation_notes,
            alternatives_offered: extracted.alternatives_offered,
          };
          yield { type: "done", content: JSON.stringify(donePayload), mode };
        } else {
          yield { type: "text", content: rawText, mode };
          yield { type: "done", content: rawText, mode };
        }
        return;
      }

      messages.push({
        role: "assistant",
        content: response.content as ContentBlockParam[],
      });

      const toolResults: ContentBlockParam[] = [];
      for (const toolBlock of toolUseBlocks) {
        const result = await executeTool(
          toolBlock.name,
          toolBlock.input as Record<string, unknown>
        );
        toolResults.push({
          type: "tool_result",
          tool_use_id: toolBlock.id,
          content: result,
        } as ContentBlockParam);
      }

      messages.push({
        role: "user",
        content: toolResults,
      });
    }

    yield {
      type: "error",
      content: "Reached maximum tool execution rounds without a final answer.",
      mode,
    };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    yield { type: "error", content: message, mode };
  }
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function* askAgentHardcoded(
  question: string,
  mode: AgentMode
): AsyncGenerator<StreamChunk> {
  const preset = PRESET_QUESTIONS.find(
    (p) =>
      p.question.toLowerCase() === question.toLowerCase() ||
      p.label.toLowerCase() === question.toLowerCase()
  );

  if (!preset) {
    yield {
      type: "error",
      content: `No preset answer found for: "${question}"`,
      mode,
    };
    return;
  }

  const responseObj: NaiveResponse | GroundedResponse =
    mode === "naive" ? preset.naiveAnswer : preset.groundedAnswer;

  const answerText = responseObj.answer;
  const chunkSize = 3;

  for (let i = 0; i < answerText.length; i += chunkSize) {
    const chunk = answerText.slice(i, i + chunkSize);
    yield { type: "text", content: chunk, mode };
    await delay(HARDCODED_CHAR_DELAY_MS);
  }

  yield { type: "done", content: JSON.stringify(responseObj), mode };
}

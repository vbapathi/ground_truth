import { askAgent, askAgentHardcoded } from "@/lib/claude";
import { PRESET_QUESTIONS } from "@/lib/preset-questions";
import { presetCache } from "@/lib/cache";
import type { AgentMode, StreamChunk, NaiveResponse, GroundedResponse } from "@/lib/types";

interface WarmResult {
  question: string;
  mode: AgentMode;
  status: "cached" | "warmed" | "failed";
  error?: string;
}

const MODES: AgentMode[] = ["naive", "grounded"];

/**
 * GET /api/prewarm
 *
 * Pre-warms the cache by running all 5 preset questions through both agents.
 * Skips entries that are already cached. Runs all requests in parallel.
 */
export async function GET(): Promise<Response> {
  const useHardcoded = process.env.USE_HARDCODED_RESPONSES === "true";
  const tasks: Array<Promise<WarmResult>> = [];

  for (const preset of PRESET_QUESTIONS) {
    for (const mode of MODES) {
      const cacheKey = `${mode}:${preset.question}`;

      if (presetCache.has(cacheKey)) {
        // Already cached, push a resolved promise
        tasks.push(
          Promise.resolve({
            question: preset.label,
            mode,
            status: "cached" as const,
          })
        );
        continue;
      }

      tasks.push(warmSingle(preset.question, preset.label, mode, cacheKey, useHardcoded));
    }
  }

  const results = await Promise.all(tasks);

  const summary = {
    total: results.length,
    warmed: results.filter((r) => r.status === "warmed").length,
    cached: results.filter((r) => r.status === "cached").length,
    failed: results.filter((r) => r.status === "failed").length,
    details: results,
  };

  return Response.json(summary);
}

/**
 * Generate and cache the full response for a single question+mode combination.
 */
async function warmSingle(
  question: string,
  label: string,
  mode: AgentMode,
  cacheKey: string,
  useHardcoded: boolean
): Promise<WarmResult> {
  try {
    const generator: AsyncGenerator<StreamChunk> = useHardcoded
      ? askAgentHardcoded(question, mode)
      : askAgent(question, mode);

    const chunks: string[] = [];
    let donePayload: NaiveResponse | GroundedResponse | null = null;

    for await (const chunk of generator) {
      if (chunk.type === "text") {
        chunks.push(chunk.content);
      }
      if (chunk.type === "done" && chunk.content) {
        try {
          donePayload = JSON.parse(chunk.content) as NaiveResponse | GroundedResponse;
        } catch {
          // done chunk with no valid JSON is acceptable
        }
      }
      if (chunk.type === "error") {
        return { question: label, mode, status: "failed", error: chunk.content };
      }
    }

    presetCache.set(cacheKey, {
      displayText: chunks.join(""),
      donePayload: donePayload ?? { answer: chunks.join(""), sql: "", confidence: 0 },
    });

    return { question: label, mode, status: "warmed" };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return { question: label, mode, status: "failed", error: message };
  }
}

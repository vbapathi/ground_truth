import { NextRequest } from "next/server";
import { askAgent, askAgentHardcoded } from "@/lib/claude";
import { PRESET_QUESTIONS } from "@/lib/preset-questions";
import { SUGGESTED_QUESTIONS } from "@/lib/suggested-questions";
import { presetCache } from "@/lib/cache";
import type { AgentMode, StreamChunk, CachedAgentResponse } from "@/lib/types";

const VALID_MODES: AgentMode[] = ["naive", "grounded"];
const MAX_QUESTION_LENGTH = 500;

const ALLOWED_QUESTIONS = new Set([
  ...PRESET_QUESTIONS.map((pq) => pq.question.toLowerCase()),
  ...PRESET_QUESTIONS.map((pq) => pq.label.toLowerCase()),
  ...SUGGESTED_QUESTIONS.map((q) => q.toLowerCase()),
]);

/**
 * POST /api/ask
 *
 * Accepts { question: string, mode: "naive" | "grounded" } and returns a
 * Server-Sent Events stream of StreamChunk objects. Checks the preset cache
 * first, then falls back to hardcoded responses or live Claude depending on
 * the USE_HARDCODED_RESPONSES env var.
 */
export async function POST(req: NextRequest): Promise<Response> {
  let body: { question?: unknown; mode?: unknown };

  try {
    body = await req.json();
  } catch {
    return Response.json(
      { error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const { question, mode } = body;

  if (typeof question !== "string" || question.trim().length === 0) {
    return Response.json(
      { error: "Missing or empty 'question' field" },
      { status: 400 }
    );
  }

  if (typeof mode !== "string" || !VALID_MODES.includes(mode as AgentMode)) {
    return Response.json(
      { error: "Invalid 'mode'. Must be 'naive' or 'grounded'." },
      { status: 400 }
    );
  }

  const trimmedQuestion = question.trim();

  if (trimmedQuestion.length > MAX_QUESTION_LENGTH) {
    return Response.json(
      { error: `Question exceeds ${MAX_QUESTION_LENGTH} characters` },
      { status: 400 }
    );
  }

  if (!ALLOWED_QUESTIONS.has(trimmedQuestion.toLowerCase())) {
    return Response.json(
      { error: "Only pre-selected questions are allowed in this demo." },
      { status: 403 }
    );
  }

  const validMode = mode as AgentMode;
  const cacheKey = `${validMode}:${trimmedQuestion}`;

  // Check the preset cache for a previously warmed response
  const cached = presetCache.get(cacheKey);
  if (cached) {
    return buildSseResponse(streamFromCachedResponse(cached, validMode));
  }

  const useHardcoded = process.env.USE_HARDCODED_RESPONSES === "true";
  const isPreset = findPresetMatch(trimmedQuestion);

  if (useHardcoded && isPreset) {
    return buildSseResponse(askAgentHardcoded(trimmedQuestion, validMode));
  }

  return buildSseResponse(askAgent(trimmedQuestion, validMode));
}

/**
 * Look up a question in the preset list by exact match (case-insensitive).
 */
function findPresetMatch(question: string): boolean {
  const normalized = question.toLowerCase();
  return PRESET_QUESTIONS.some(
    (pq) =>
      pq.question.toLowerCase() === normalized ||
      pq.label.toLowerCase() === normalized
  );
}

/**
 * Yield a cached response with its structured done payload.
 */
async function* streamFromCachedResponse(
  cached: CachedAgentResponse,
  mode: AgentMode
): AsyncGenerator<StreamChunk> {
  yield { type: "text", content: cached.displayText, mode };
  yield { type: "done", content: JSON.stringify(cached.donePayload), mode };
}

/**
 * Wrap an async generator of StreamChunks into a Server-Sent Events Response.
 */
function buildSseResponse(
  generator: AsyncGenerator<StreamChunk>
): Response {
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      try {
        for await (const chunk of generator) {
          const data = `data: ${JSON.stringify(chunk)}\n\n`;
          controller.enqueue(encoder.encode(data));
        }
        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Something went wrong";
        const errorChunk: StreamChunk = {
          type: "error",
          content: message,
          mode: "naive",
        };
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify(errorChunk)}\n\n`)
        );
        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
    },
  });
}

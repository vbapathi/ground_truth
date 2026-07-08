"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import type {
  AgentMode,
  StreamChunk,
  NaiveResponse,
  GroundedResponse,
} from "@/lib/types";

/**
 * Parse an SSE line. Returns the parsed StreamChunk or null if the line
 * is a keep-alive, [DONE] sentinel, or unparseable.
 */
function parseSseLine(line: string): StreamChunk | null {
  if (!line.startsWith("data: ")) return null;
  const payload = line.slice(6).trim();
  if (payload === "[DONE]") return null;

  try {
    return JSON.parse(payload) as StreamChunk;
  } catch {
    return null;
  }
}

/**
 * Connect to the /api/ask SSE endpoint and yield StreamChunks.
 */
async function* streamFromApi(
  question: string,
  mode: AgentMode,
  signal: AbortSignal
): AsyncGenerator<StreamChunk> {
  const res = await fetch("/api/ask", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question, mode }),
    signal,
  });

  if (!res.ok || !res.body) {
    yield {
      type: "error",
      content: `Request failed (${res.status})`,
      mode,
    };
    return;
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    // Keep the last (possibly incomplete) line in the buffer
    buffer = lines.pop() ?? "";

    for (const line of lines) {
      const trimmed = line.trim();
      if (trimmed.length === 0) continue;
      const chunk = parseSseLine(trimmed);
      if (chunk) yield chunk;
    }
  }

  // Process any remaining data in the buffer
  if (buffer.trim().length > 0) {
    const chunk = parseSseLine(buffer.trim());
    if (chunk) yield chunk;
  }
}

// ─── Hook ──────────────────────────────────────────────────────────────────────

export interface AgentStreamState {
  naiveAnswer: string;
  groundedAnswer: string;
  naiveComplete: NaiveResponse | null;
  groundedComplete: GroundedResponse | null;
  isNaiveStreaming: boolean;
  isGroundedStreaming: boolean;
  askQuestion: (question: string) => void;
  reset: () => void;
}

export function useAgentStream(): AgentStreamState {
  const [naiveAnswer, setNaiveAnswer] = useState("");
  const [groundedAnswer, setGroundedAnswer] = useState("");
  const [naiveComplete, setNaiveComplete] = useState<NaiveResponse | null>(null);
  const [groundedComplete, setGroundedComplete] =
    useState<GroundedResponse | null>(null);
  const [isNaiveStreaming, setIsNaiveStreaming] = useState(false);
  const [isGroundedStreaming, setIsGroundedStreaming] = useState(false);

  const abortRef = useRef<AbortController | null>(null);

  const reset = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    setNaiveAnswer("");
    setGroundedAnswer("");
    setNaiveComplete(null);
    setGroundedComplete(null);
    setIsNaiveStreaming(false);
    setIsGroundedStreaming(false);
  }, []);

  const consumeStream = useCallback(
    async (question: string, mode: AgentMode, signal: AbortSignal) => {
      const setAnswer =
        mode === "naive" ? setNaiveAnswer : setGroundedAnswer;
      const setStreaming =
        mode === "naive" ? setIsNaiveStreaming : setIsGroundedStreaming;
      const setComplete =
        mode === "naive"
          ? (setNaiveComplete as (v: NaiveResponse | GroundedResponse | null) => void)
          : (setGroundedComplete as (v: NaiveResponse | GroundedResponse | null) => void);

      setStreaming(true);
      setAnswer("");

      try {
        for await (const chunk of streamFromApi(question, mode, signal)) {
          if (signal.aborted) break;

          switch (chunk.type) {
            case "text":
              setAnswer((prev) => prev + chunk.content);
              break;
            case "done":
              if (chunk.content) {
                try {
                  const parsed = JSON.parse(chunk.content) as
                    | NaiveResponse
                    | GroundedResponse;
                  setComplete(parsed);
                } catch {
                  // done chunk with no JSON body is fine
                }
              }
              break;
            case "error":
              setAnswer(chunk.content || "An error occurred.");
              break;
          }
        }
      } catch (err: unknown) {
        if (err instanceof DOMException && err.name === "AbortError") {
          // Intentional abort, ignore
        } else {
          const message =
            err instanceof Error ? err.message : "Stream failed";
          setAnswer(message);
        }
      } finally {
        setStreaming(false);
      }
    },
    []
  );

  const askQuestion = useCallback(
    (question: string) => {
      // Abort any in-flight request
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      // Reset state for new question
      setNaiveAnswer("");
      setGroundedAnswer("");
      setNaiveComplete(null);
      setGroundedComplete(null);

      // Fire both streams in parallel
      consumeStream(question, "naive", controller.signal);
      consumeStream(question, "grounded", controller.signal);
    },
    [consumeStream]
  );

  // Clean up on unmount
  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  return {
    naiveAnswer,
    groundedAnswer,
    naiveComplete,
    groundedComplete,
    isNaiveStreaming,
    isGroundedStreaming,
    askQuestion,
    reset,
  };
}

// ─── StreamingText Component ───────────────────────────────────────────────────

interface StreamingTextProps {
  text: string;
  speed?: number;
  onComplete?: () => void;
}

export function StreamingText({
  text,
  speed = 25,
  onComplete,
}: StreamingTextProps) {
  const [displayed, setDisplayed] = useState("");
  const indexRef = useRef(0);
  const onCompleteRef = useRef(onComplete);

  // Keep callback ref fresh without re-triggering effect
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    // Reset when text changes
    indexRef.current = 0;
    setDisplayed("");

    if (text.length === 0) return;

    const timer = setInterval(() => {
      indexRef.current += 1;
      const nextIndex = indexRef.current;

      if (nextIndex >= text.length) {
        setDisplayed(text);
        clearInterval(timer);
        onCompleteRef.current?.();
      } else {
        setDisplayed(text.slice(0, nextIndex));
      }
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed]);

  return <span>{displayed}</span>;
}

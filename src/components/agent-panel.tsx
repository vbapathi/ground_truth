"use client";

import { motion } from "framer-motion";
import { IconRobot, IconShield } from "@tabler/icons-react";
import clsx from "clsx";
import { SqlReveal } from "@/components/sql-reveal";
import { MarkdownRenderer } from "@/components/markdown-renderer";
import type { AgentMode } from "@/lib/types";

interface AgentPanelProps {
  mode: AgentMode;
  answer: string;
  isStreaming: boolean;
  sql?: string;
  metricUsed?: string;
  interpretationNotes?: string;
  confidence?: number;
  alternativesOffered?: string[];
}

const THEME = {
  naive: {
    Icon: IconRobot,
    badge: "Raw Schema Agent",
    label: "Tables + columns only",
    badgeClasses: "bg-naive-bg text-naive-accent border-naive-border",
    panelClasses: "border-naive-border bg-naive-bg/40",
    cursorColor: "#C0471A",
  },
  grounded: {
    Icon: IconShield,
    badge: "Governed Ontology Agent",
    label: "Metrics + relationships + policies",
    badgeClasses: "bg-grounded-bg text-grounded-accent border-grounded-border",
    panelClasses: "border-grounded-border bg-grounded-bg/40",
    cursorColor: "#0F7B5F",
  },
} as const;

function stripJsonWrapper(text: string): string {
  const trimmed = text.trim();
  const jsonMatch = trimmed.match(/^```json\s*\n?([\s\S]*?)\n?```$/);
  if (jsonMatch) {
    try {
      const parsed = JSON.parse(jsonMatch[1]);
      if (parsed.answer) return parsed.answer;
    } catch {
      // not valid JSON
    }
  }

  try {
    const parsed = JSON.parse(trimmed);
    if (parsed.answer) return parsed.answer;
  } catch {
    // not JSON
  }

  return text;
}

function ConfidenceBar({ confidence }: { confidence: number }) {
  const barColor =
    confidence > 90
      ? "bg-green-600"
      : confidence > 80
        ? "bg-yellow-500"
        : "bg-red-500";

  const textColor =
    confidence > 90
      ? "text-green-700"
      : confidence > 80
        ? "text-yellow-600"
        : "text-red-600";

  return (
    <div className="flex items-center gap-2">
      <span className={clsx("text-sm font-semibold", textColor)}>
        Self-reported confidence: {confidence}%
      </span>
      <div className="h-2 w-28 overflow-hidden rounded-full bg-surface-border">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(confidence, 100)}%` }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className={clsx("h-full rounded-full", barColor)}
        />
      </div>
    </div>
  );
}

export function AgentPanel({
  mode,
  answer,
  isStreaming,
  sql,
  metricUsed,
  interpretationNotes,
  confidence,
  alternativesOffered,
}: AgentPanelProps) {
  const theme = THEME[mode];
  const { Icon } = theme;
  const displayText = stripJsonWrapper(answer);
  const hasAnswer = displayText.length > 0;
  const showFooter = !isStreaming && hasAnswer;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={clsx(
        "relative flex flex-col rounded-card border bg-surface p-5 shadow-sm",
        theme.panelClasses
      )}
    >
      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .animate-blink {
          animation: blink 1s step-end infinite;
        }
      `}</style>

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <span
          className={clsx(
            "inline-flex items-center gap-2 rounded-pill border px-3.5 py-1.5 text-sm font-semibold",
            theme.badgeClasses
          )}
        >
          <Icon size={16} />
          {theme.badge}
        </span>
        <span className="text-sm text-text-muted">{theme.label}</span>
      </div>

      {/* Body — scrollable */}
      <div className="min-h-[120px] max-h-[500px] flex-1 overflow-y-auto pr-1" aria-live="polite">
        {hasAnswer ? (
          <MarkdownRenderer
            content={displayText}
            mode={mode}
            isStreaming={isStreaming}
            cursorColor={theme.cursorColor}
          />
        ) : (
          <div className="flex h-[120px] items-center justify-center">
            <span className="animate-pulse text-body text-text-muted">
              Waiting for question...
            </span>
          </div>
        )}
      </div>

      {/* Footer */}
      {showFooter && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="mt-4 space-y-3 border-t border-surface-border pt-4"
        >
          {mode === "grounded" && metricUsed && (
            <div className="flex items-center gap-2">
              <span className="inline-block rounded-control border border-grounded-border bg-grounded-bg px-3 py-1.5 font-mono text-sm text-grounded-accent">
                Metric: {metricUsed}
              </span>
            </div>
          )}

          {mode === "grounded" && interpretationNotes && (
            <p className="text-sm text-text-secondary leading-relaxed">
              {interpretationNotes}
            </p>
          )}

          {mode === "grounded" &&
            alternativesOffered &&
            alternativesOffered.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm text-text-muted mr-1">
                  Alternatives:
                </span>
                {alternativesOffered.map((alt) => (
                  <span
                    key={alt}
                    className="rounded-pill border border-grounded-border bg-grounded-bg/60 px-3 py-1 text-sm text-grounded-accent"
                  >
                    {alt}
                  </span>
                ))}
              </div>
            )}

          {mode === "naive" && confidence !== undefined && (
            <ConfidenceBar confidence={confidence} />
          )}
        </motion.div>
      )}

      {showFooter && sql && <SqlReveal sql={sql} mode={mode} />}
    </motion.div>
  );
}

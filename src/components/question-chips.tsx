"use client";

import { motion } from "framer-motion";
import { IconAlertTriangle } from "@tabler/icons-react";
import clsx from "clsx";
import { PRESET_QUESTIONS } from "@/lib/preset-questions";

interface QuestionChipsProps {
  onSelect: (question: string) => void;
  activeQuestion: string | null;
  cachedQuestions: Set<string>;
}

export function QuestionChips({
  onSelect,
  activeQuestion,
  cachedQuestions,
}: QuestionChipsProps) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 px-6 py-4 md:flex-wrap overflow-x-auto snap-x snap-mandatory md:snap-none md:overflow-x-visible">
      {PRESET_QUESTIONS.map((preset, index) => {
        const isActive = activeQuestion === preset.question;
        const isCached = cachedQuestions.has(preset.question);

        return (
          <motion.button
            key={preset.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.4,
              delay: index * 0.05,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
            onClick={() => onSelect(preset.question)}
            className={clsx(
              "relative flex shrink-0 snap-start items-center gap-2 rounded-pill border px-4 py-2 text-body transition-all duration-200",
              isActive
                ? "border-grounded-strong bg-grounded-bg ring-2 ring-grounded-strong text-grounded-accent font-medium"
                : "border-surface-border bg-surface text-text-secondary shadow-sm hover:bg-elevated hover:shadow hover:scale-[1.02]"
            )}
          >
            {preset.isHighlight && (
              <IconAlertTriangle size={14} className="text-amber-500" />
            )}

            <span>{preset.label}</span>

            {isCached && (
              <span className="ml-1 h-1.5 w-1.5 shrink-0 rounded-full bg-grounded-strong" />
            )}
          </motion.button>
        );
      })}
    </div>
  );
}

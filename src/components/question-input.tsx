"use client";

import { useState, useCallback, type KeyboardEvent, type FormEvent } from "react";
import { IconSend } from "@tabler/icons-react";
import clsx from "clsx";

interface QuestionInputProps {
  onSubmit: (question: string) => void;
  disabled: boolean;
}

export function QuestionInput({ onSubmit, disabled }: QuestionInputProps) {
  const [value, setValue] = useState("");

  const handleSubmit = useCallback(
    (e?: FormEvent) => {
      e?.preventDefault();
      const trimmed = value.trim();
      if (!trimmed || disabled) return;
      onSubmit(trimmed);
      setValue("");
    },
    [value, disabled, onSubmit]
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSubmit();
      }
    },
    [handleSubmit]
  );

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto flex max-w-4xl items-center gap-3 px-6 py-4"
    >
      <div className="relative flex flex-1 items-center">
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          placeholder="Ask something else — the agents will answer live"
          className={clsx(
            "w-full rounded-control border border-surface-border bg-surface px-4 py-3 pr-12 text-body text-text-primary placeholder:text-text-muted shadow-sm",
            "outline-none transition-all duration-200",
            "focus:border-grounded-strong focus:ring-1 focus:ring-grounded-strong focus:shadow",
            disabled && "cursor-not-allowed opacity-50"
          )}
        />

        <button
          type="submit"
          disabled={disabled || !value.trim()}
          className={clsx(
            "absolute right-3 flex items-center justify-center rounded-control p-1 transition-colors duration-200",
            disabled || !value.trim()
              ? "cursor-not-allowed text-text-subtle"
              : "text-text-muted hover:text-grounded-strong"
          )}
        >
          <IconSend size={18} />
        </button>
      </div>
    </form>
  );
}

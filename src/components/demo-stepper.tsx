"use client";

import clsx from "clsx";
import { IconShieldCheck, IconAlertTriangle } from "@tabler/icons-react";
import type { DemoStep } from "@/lib/demo-data-models";

interface DemoStepperProps {
  steps: DemoStep[];
  activeStepId: string | null;
  completedStepIds?: string[];
  onSelect: (step: DemoStep) => void;
}

export function DemoStepper({
  steps,
  activeStepId,
  completedStepIds = [],
  onSelect,
}: DemoStepperProps) {
  return (
    <div
      className="flex gap-3 overflow-x-auto pb-2 md:grid md:grid-cols-5 md:overflow-visible"
      aria-label="Guided demo steps"
      role="list"
    >
      {steps.map((step) => {
        const active = step.id === activeStepId;
        const complete = completedStepIds.includes(step.id);
        const finale = step.theme === "finale";

        return (
          <button
            key={step.id}
            type="button"
            role="listitem"
            onClick={() => onSelect(step)}
            className={clsx(
              "min-w-[210px] rounded-card border bg-surface p-4 text-left transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-grounded-strong md:min-w-0",
              active
                ? "border-grounded-strong bg-grounded-bg shadow-md"
                : "border-surface-border hover:-translate-y-0.5 hover:bg-elevated hover:shadow",
              finale && !active && "border-amber-300 bg-amber-50 dark:bg-amber-950/20"
            )}
            aria-pressed={active}
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <span
                className={clsx(
                  "grid h-7 w-7 place-items-center rounded-full text-xs font-bold",
                  active ? "bg-grounded-strong text-white" : "bg-text-primary text-canvas"
                )}
              >
                {step.number}
              </span>
              {finale ? (
                <IconAlertTriangle size={16} className="text-amber-600" aria-hidden="true" />
              ) : complete ? (
                <IconShieldCheck size={16} className="text-grounded-strong" aria-hidden="true" />
              ) : null}
            </div>
            <h3 className="text-sm font-semibold text-text-primary leading-snug">&ldquo;{step.label}&rdquo;</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-text-muted">{step.lesson}</p>
          </button>
        );
      })}
    </div>
  );
}

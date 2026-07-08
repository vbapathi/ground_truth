"use client";

import { useState } from "react";
import clsx from "clsx";
import { SqlReveal } from "@/components/sql-reveal";
import type { ProofItem } from "@/lib/demo-data-models";

interface ProofLedgerProps {
  items: ProofItem[];
  sql?: string;
  title?: string;
}

export function ProofLedger({
  items,
  sql,
  title = "Why the governed answer is defensible",
}: ProofLedgerProps) {
  const [expanded, setExpanded] = useState(true);

  if (items.length === 0 && !sql) return null;

  return (
    <section className="rounded-card border border-grounded-border bg-surface shadow-sm">
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="flex w-full items-center justify-between gap-4 rounded-t-card bg-grounded-bg px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-grounded-strong"
        aria-expanded={expanded}
      >
        <h3 className="text-h2 text-grounded-accent">{title}</h3>
        <span className="text-caption uppercase tracking-widest text-grounded-accent">
          {expanded ? "Hide" : "Show"} assumptions
        </span>
      </button>

      {expanded && (
        <div className="p-5">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {items.map((item, i) => (
              <div
                key={`${item.label}-${i}`}
                className={clsx(
                  "rounded-control border bg-elevated p-4",
                  item.tone === "good" && "border-grounded-border bg-grounded-bg/50",
                  item.tone === "warning" && "border-amber-300 bg-amber-50 dark:bg-amber-950/20",
                  item.tone === "danger" && "border-red-300 bg-red-50 dark:bg-red-950/20",
                  (!item.tone || item.tone === "neutral") && "border-surface-border"
                )}
              >
                <p className="text-caption uppercase tracking-widest text-text-muted">{item.label}</p>
                <p className="mt-2 text-base font-medium leading-relaxed text-text-primary">{item.value}</p>
              </div>
            ))}
          </div>

          {sql ? (
            <div className="mt-4">
              <SqlReveal sql={sql} />
            </div>
          ) : null}
        </div>
      )}
    </section>
  );
}

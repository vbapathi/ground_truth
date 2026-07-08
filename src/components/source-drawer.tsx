"use client";

import { useState } from "react";

export interface SourceReference {
  id: string;
  pattern: string;
  reference: string;
  url: string;
  whyItMatters: string;
}

interface SourceDrawerProps {
  sources: SourceReference[];
}

export function SourceDrawer({ sources }: SourceDrawerProps) {
  const [open, setOpen] = useState(false);

  return (
    <section className="rounded-card border border-surface-border bg-surface p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-caption uppercase tracking-widest text-text-muted">Sources</p>
          <h3 className="mt-1 text-h2 text-text-primary">References and design patterns</h3>
          <p className="mt-2 text-body text-text-secondary">
            Synthetic demo data is used for the live comparison. External sources are provided for semantic-layer and ontology design patterns.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="shrink-0 rounded-pill border border-surface-border px-4 py-2 text-base font-medium text-text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-grounded-strong"
          aria-expanded={open}
        >
          {open ? "Hide sources" : "Show sources"}
        </button>
      </div>

      {open && (
        <div className="mt-5 grid gap-3">
          {sources.map((source) => (
            <article key={source.id} className="rounded-control border border-surface-border bg-elevated p-4">
              <p className="text-base font-semibold text-text-primary">{source.pattern}</p>
              <p className="mt-1 text-base text-text-secondary">{source.reference}</p>
              <p className="mt-2 text-base leading-relaxed text-text-muted">{source.whyItMatters}</p>
              <a
                href={source.url}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex text-base font-medium text-grounded-accent underline-offset-4 hover:underline"
              >
                Open reference
              </a>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

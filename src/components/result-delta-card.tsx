import clsx from "clsx";
import type { DemoImpact } from "@/lib/demo-data-models";

interface ResultDeltaCardProps {
  impact: DemoImpact | null;
  visible: boolean;
}

export function ResultDeltaCard({ impact, visible }: ResultDeltaCardProps) {
  if (!visible || !impact) return null;

  return (
    <section
      className={clsx(
        "rounded-card border p-5 shadow-sm",
        impact.severity === "showstopper"
          ? "border-amber-300 bg-amber-50 dark:bg-amber-950/20"
          : "border-surface-border bg-surface"
      )}
      aria-label="Business impact summary"
    >
      <p className="text-caption uppercase tracking-widest text-text-muted">Business impact</p>
      <div className="mt-2 grid gap-3 md:grid-cols-[minmax(180px,0.35fr)_1fr] md:items-center">
        <h3 className="text-4xl font-semibold tracking-[-0.05em] text-naive-accent md:text-5xl">
          {impact.headline}
        </h3>
        <p className="text-body text-text-secondary">{impact.detail}</p>
      </div>
    </section>
  );
}

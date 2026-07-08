"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { IconChartBar } from "@tabler/icons-react";

export function BenchmarkStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <div
      ref={ref}
      className="w-full border-t border-surface-border bg-benchmark-bg"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="mx-auto flex max-w-4xl items-center justify-center gap-2 px-6 py-4 text-center"
      >
        <IconChartBar
          size={14}
          className="shrink-0 text-benchmark-accent"
        />
        <p className="text-caption text-benchmark-accent">
          dbt Labs 2026 Benchmark: Claude Sonnet 4.6 accuracy — 90.0% without
          semantic layer → 98.2% with semantic layer. Bayer/JAMIA: 70
          percentage point improvement in clinical QA.
        </p>
      </motion.div>
    </div>
  );
}

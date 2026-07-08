"use client";

import { motion } from "framer-motion";

const PROOF_CHIPS = [
  "Metric definitions",
  "Fiscal calendar",
  "Approved joins",
  "Policy guardrails",
  "Auditable assumptions",
];

export function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center px-6 pt-20 pb-12 overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 30%, rgba(15, 123, 95, 0.06) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-4xl text-center">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-hero text-text-primary"
        >
          AI doesn&rsquo;t fail loud.
        </motion.h1>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            delay: 0.15,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className="text-hero text-text-muted mt-1"
        >
          It fails quiet.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-body text-text-secondary mt-8 max-w-2xl mx-auto"
        >
          Enterprise AI can produce confident answers from incomplete meaning. This demo shows how a formal ontology and semantic layer turn plausible answers into governed decisions.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#live-demo"
            className="inline-flex items-center rounded-pill bg-grounded-strong px-6 py-2.5 text-sm font-medium text-white shadow-sm transition-transform hover:-translate-y-0.5 hover:shadow-md"
          >
            Run the 90-second demo
          </a>
          <a
            href="#how-it-works"
            className="inline-flex items-center rounded-pill border border-surface-border px-6 py-2.5 text-sm font-medium text-text-secondary transition-transform hover:-translate-y-0.5 hover:shadow"
          >
            See how ontology prevents it
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
        >
          {PROOF_CHIPS.map((chip) => (
            <span
              key={chip}
              className="rounded-pill border border-grounded-border bg-grounded-bg/60 px-3 py-1 text-caption text-grounded-accent"
            >
              {chip}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion, AnimatePresence } from "framer-motion";
import { IconAlertCircle } from "@tabler/icons-react";
import type { DemoMetadata } from "@/lib/demo-data-models";

interface ExecutiveFailurePanelProps {
  metadata: DemoMetadata | null;
  visible: boolean;
}

export function ExecutiveFailurePanel({
  metadata,
  visible,
}: ExecutiveFailurePanelProps) {
  if (!visible || !metadata) return null;

  const sections = [
    { label: "Business risk", content: metadata.businessRisk },
    { label: "Root cause", content: metadata.rootCause },
    { label: "Ontology control", content: metadata.ontologyControl },
    { label: "Ask your client", content: metadata.clientPrompt },
  ];

  return (
    <AnimatePresence>
      {visible && (
        <motion.section
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="overflow-hidden"
          aria-label="Executive failure analysis"
        >
          <div className="rounded-card border border-pedagogy-border bg-pedagogy-bg p-6 shadow-sm">
            <div className="flex items-start gap-3">
              <IconAlertCircle size={20} className="mt-0.5 shrink-0 text-pedagogy-accent" />
              <h3 className="text-h2 text-pedagogy-accent">What happened and why it matters</h3>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {sections.map((section) => (
                <div key={section.label} className="rounded-control border border-pedagogy-border/50 bg-surface p-4">
                  <p className="text-caption uppercase tracking-widest text-pedagogy-accent/60">
                    {section.label}
                  </p>
                  <p className="mt-2 text-body text-text-secondary">{section.content}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}

"use client";

import { motion, AnimatePresence } from "framer-motion";
import { IconAlertCircle, IconX } from "@tabler/icons-react";
import { useState, useEffect } from "react";
import type { FailureMode } from "@/lib/types";

interface FailureModePanelProps {
  failureMode: FailureMode | null;
  visible: boolean;
}

export function FailureModePanel({
  failureMode,
  visible,
}: FailureModePanelProps) {
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    setDismissed(false);
  }, [failureMode?.id]);

  const shouldShow = visible && !dismissed && failureMode !== null;

  return (
    <AnimatePresence>
      {shouldShow && failureMode && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="overflow-hidden"
        >
          <div className="relative rounded-card border border-pedagogy-border bg-pedagogy-bg p-6 shadow-sm">
            <button
              onClick={() => setDismissed(true)}
              className="absolute top-4 right-4 rounded-control p-1 text-text-muted transition-colors duration-200 hover:text-text-secondary hover:bg-pedagogy-border/30"
              aria-label="Dismiss"
            >
              <IconX size={16} />
            </button>

            <div className="flex items-start gap-3 pr-8">
              <div className="mt-0.5 shrink-0">
                <IconAlertCircle size={20} className="text-pedagogy-accent" />
              </div>
              <h3 className="text-h2 text-pedagogy-accent">
                {failureMode.title}
              </h3>
            </div>

            <div className="mt-5 space-y-5 pl-8">
              <div>
                <p className="text-caption uppercase tracking-widest text-pedagogy-accent/60">
                  What went wrong
                </p>
                <div className="mt-1.5 h-px bg-pedagogy-border/50" />
                <p className="mt-3 text-body text-text-secondary">
                  {failureMode.whatWentWrong}
                </p>
              </div>

              <div>
                <p className="text-caption uppercase tracking-widest text-pedagogy-accent/60">
                  Why it matters
                </p>
                <div className="mt-1.5 h-px bg-pedagogy-border/50" />
                <p className="mt-3 text-body text-text-secondary">
                  {failureMode.whyItMatters}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

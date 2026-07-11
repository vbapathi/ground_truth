"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NavTabs } from "@/components/nav-tabs";
import type { TabId } from "@/components/nav-tabs";
import { RealWorldAgents } from "@/components/real-world-agents";
import { DemoStepper } from "@/components/demo-stepper";
import { AgentPanel } from "@/components/agent-panel";
import { ResultDeltaCard } from "@/components/result-delta-card";
import { ProofLedger } from "@/components/proof-ledger";
import { ExecutiveFailurePanel } from "@/components/executive-failure-panel";
import { BusinessContext, ExplorerMode } from "@/components/explorer-mode";
import { SourceDrawer } from "@/components/source-drawer";
import type { SourceReference } from "@/components/source-drawer";
import { HowItWorks } from "@/components/how-it-works";
import { OntologyGuide } from "@/components/ontology-guide";
import { useAgentStream } from "@/components/answer-stream";
import { PRESET_QUESTIONS } from "@/lib/preset-questions";
import { DEMO_METADATA } from "@/lib/demo-data-models";
import type { DemoStep } from "@/lib/demo-data-models";
import type { PresetQuestion, NaiveResponse, GroundedResponse } from "@/lib/types";

const DEMO_STEPS = Object.values(DEMO_METADATA).map((m) => m.step);

const SOURCES: SourceReference[] = [
  {
    id: "dbt-semantic",
    pattern: "Semantic layer governance",
    reference: "dbt Labs - The Semantic Layer",
    url: "https://www.getdbt.com/product/semantic-layer",
    whyItMatters: "Industry standard for metric definitions as code. The ontology in this demo follows the same pattern.",
  },
  {
    id: "cube-dev",
    pattern: "Metric store architecture",
    reference: "Cube.dev - Headless BI",
    url: "https://cube.dev",
    whyItMatters: "Cube provides the adapter pattern used here: YAML definitions compiled to SQL at query time.",
  },
  {
    id: "ontology-ai",
    pattern: "Enterprise ontology for AI",
    reference: "Knowledge graphs and ontologies for enterprise AI governance",
    url: "https://arxiv.org/abs/2302.11241",
    whyItMatters: "Formal ontologies prevent entity ambiguity. The same principle governs active patient definitions in this demo.",
  },
];

function findPreset(question: string): PresetQuestion | undefined {
  return PRESET_QUESTIONS.find(
    (p) => p.question === question || p.label === question
  );
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabId>("problem");
  const [activeStepId, setActiveStepId] = useState<string | null>(null);
  const [completedStepIds, setCompletedStepIds] = useState<string[]>([]);
  const [activeQuestion, setActiveQuestion] = useState<string | null>(null);
  const [currentMetadataKey, setCurrentMetadataKey] = useState<string | null>(null);
  const [showResults, setShowResults] = useState(false);
  const [isExplorerQuestion, setIsExplorerQuestion] = useState(false);

  const agentPanelRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);

  const {
    naiveAnswer,
    groundedAnswer,
    naiveComplete,
    groundedComplete,
    isNaiveStreaming,
    isGroundedStreaming,
    askQuestion,
    reset,
  } = useAgentStream();

  useEffect(() => {
    fetch("/api/prewarm").catch(() => {});
  }, []);

  useEffect(() => {
    if (!isNaiveStreaming && !isGroundedStreaming && activeQuestion && currentMetadataKey) {
      const timer = setTimeout(() => {
        setShowResults(true);
        if (activeStepId && !completedStepIds.includes(activeStepId)) {
          setCompletedStepIds((prev) => [...prev, activeStepId]);
        }
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [isNaiveStreaming, isGroundedStreaming, activeQuestion, currentMetadataKey, activeStepId, completedStepIds]);

  const handleTabChange = useCallback((tab: TabId) => {
    setActiveTab(tab);
    topRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const scrollToResults = useCallback(() => {
    setTimeout(() => {
      agentPanelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  }, []);

  const handleStepSelect = useCallback(
    (step: DemoStep) => {
      reset();
      setShowResults(false);
      setIsExplorerQuestion(false);
      setActiveStepId(step.id);
      setActiveQuestion(step.question);
      setCurrentMetadataKey(step.id);
      askQuestion(step.question);
      scrollToResults();
    },
    [askQuestion, reset, scrollToResults]
  );

  const handleFreeText = useCallback(
    (question: string) => {
      reset();
      setShowResults(false);
      setIsExplorerQuestion(true);
      setActiveStepId(null);
      setActiveQuestion(question);

      const preset = findPreset(question);
      setCurrentMetadataKey(preset?.id ?? null);
      askQuestion(question);
      scrollToResults();
    },
    [askQuestion, reset, scrollToResults]
  );

  const isStreaming = isNaiveStreaming || isGroundedStreaming;
  const metadata = currentMetadataKey ? DEMO_METADATA[currentMetadataKey] ?? null : null;

  const naiveSql = (naiveComplete as NaiveResponse | null)?.sql;
  const naiveConfidence = (naiveComplete as NaiveResponse | null)?.confidence;
  const groundedData = groundedComplete as GroundedResponse | null;

  return (
    <main className="min-h-screen">
      <div ref={topRef} />
      <NavTabs activeTab={activeTab} onTabChange={handleTabChange} />

      {/* ─── Tab: The Problem ─── */}
      {activeTab === "problem" && (
        <RealWorldAgents onStartDemo={() => handleTabChange("demo")} />
      )}

      {/* ─── Tab: Live Demo ─── */}
      {activeTab === "demo" && (
        <div className="pb-16">
          {/* Hero heading */}
          <section className="relative flex flex-col items-center justify-center px-6 pt-16 pb-6 overflow-hidden">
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
                transition={{ duration: 1, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="text-hero text-text-muted mt-1"
              >
                It fails quiet.
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-body text-text-secondary mt-6 max-w-2xl mx-auto"
              >
                Enterprise AI can produce confident answers from incomplete meaning.
                This demo shows how a formal ontology turns plausible answers into governed decisions.
              </motion.p>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.9 }}
                className="mt-6 flex flex-wrap items-center justify-center gap-2"
              >
                {["Metric definitions", "Fiscal calendar", "Approved joins", "Policy guardrails", "Auditable assumptions"].map((chip) => (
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

          <BusinessContext />

          <section className="mx-auto max-w-7xl px-6 pt-12">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="mb-6 text-center"
            >
              <p className="text-caption uppercase tracking-widest text-grounded-accent mb-2">
                Live demo
              </p>
              <h2 className="text-h1 text-text-primary">Ask the AI what your business needs to know</h2>
              <p className="mt-2 text-body text-text-secondary max-w-2xl mx-auto">
                Five questions a business analyst or executive would ask. Two agents answer live.
                Same model, same data. Only one has the ontology.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <DemoStepper
                steps={DEMO_STEPS}
                activeStepId={activeStepId}
                completedStepIds={completedStepIds}
                onSelect={handleStepSelect}
              />
            </motion.div>

            {/* Current question echo */}
            <AnimatePresence>
              {activeQuestion && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="mt-6 text-center"
                >
                  <p className="inline-block rounded-pill border border-surface-border bg-elevated px-5 py-2 text-body text-text-primary font-medium">
                    {isExplorerQuestion ? "Explorer question" : "Guided step"}: &ldquo;{activeQuestion}&rdquo;
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Result Delta Card */}
            <AnimatePresence>
              {showResults && metadata && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="mt-8"
                >
                  <ResultDeltaCard impact={metadata.impact} visible={showResults} />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Agent label row */}
            <div ref={agentPanelRef}>
              <AnimatePresence>
                {activeQuestion && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="mt-8 mb-4 grid gap-6 md:grid-cols-2"
                  >
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-naive-strong" />
                      <span className="text-sm uppercase tracking-widest text-naive-accent font-semibold">
                        Raw Schema Agent
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-grounded-strong" />
                      <span className="text-sm uppercase tracking-widest text-grounded-accent font-semibold">
                        Governed Ontology Agent
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Split-screen agent panels */}
            <div className="grid gap-6 md:grid-cols-2">
              <AgentPanel
                mode="naive"
                answer={naiveAnswer}
                isStreaming={isNaiveStreaming}
                sql={naiveSql}
                confidence={naiveConfidence}
              />
              <AgentPanel
                mode="grounded"
                answer={groundedAnswer}
                isStreaming={isGroundedStreaming}
                sql={groundedData?.sql}
                metricUsed={groundedData?.metric_used}
                interpretationNotes={groundedData?.interpretation_notes}
                alternativesOffered={groundedData?.alternatives_offered}
              />
            </div>

            {/* Proof Ledger */}
            <AnimatePresence>
              {showResults && metadata && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  className="mt-6"
                >
                  <ProofLedger
                    items={metadata.proofItems}
                    sql={groundedData?.sql}
                    title="Why the governed answer is defensible"
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Executive Failure Panel */}
            <div className="mt-6">
              <ExecutiveFailurePanel
                metadata={metadata}
                visible={showResults}
              />
            </div>
          </section>

          {/* Explorer Mode — custom questions */}
          <ExplorerMode onAsk={handleFreeText} isStreaming={isStreaming} />
        </div>
      )}

      {/* ─── Tab: How It Works ─── */}
      {activeTab === "how-it-works" && <HowItWorks />}

      {/* ─── Tab: Build Guide ─── */}
      {activeTab === "build-guide" && <OntologyGuide />}

      {/* ─── Tab: Sources ─── */}
      {activeTab === "sources" && (
        <div className="pb-16">
          <section className="mx-auto max-w-7xl px-6 pt-12">
            <SourceDrawer sources={SOURCES} />
          </section>
        </div>
      )}

      {/* Footer — always visible */}
      <footer className="border-t border-surface-border px-6 py-10 mt-16">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm text-text-secondary">
            Built by Vishnu Bapathi, Lead AI Engineer at BCG
          </p>
          <p className="mt-2 text-sm text-text-muted">
            Powered by Claude Sonnet 4.6 and the NorthWind Health Systems ontology.
            248 lines of YAML. That&rsquo;s the difference.
          </p>
        </div>
      </footer>
    </main>
  );
}

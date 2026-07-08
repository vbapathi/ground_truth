"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import clsx from "clsx";
import {
  IconBriefcase,
  IconHeartbeat,
  IconCurrencyDollar,
  IconShieldCheck,
} from "@tabler/icons-react";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface PatternCard {
  icon: React.ElementType;
  title: string;
  stats: string;
  description: string;
  tags: string[];
}

interface PlaybookStep {
  number: number;
  title: string;
  description: string;
}

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const PATTERN_CARDS: PatternCard[] = [
  {
    icon: IconHeartbeat,
    title: "Cross-therapy patient journey",
    stats: "16 entities \u00b7 82 governed metrics \u00b7 4 data sources",
    description:
      "Multi-state health provider struggling with inconsistent patient definitions across therapy lines. Built a unified patient ontology that resolved 23 metric conflicts and reduced quarterly reporting time from 6 weeks to 3 days.",
    tags: ["Healthcare", "Patient 360", "Semantic Layer"],
  },
  {
    icon: IconCurrencyDollar,
    title: "Multi-geography pricing engine",
    stats: "36 curated views \u00b7 12 regions \u00b7 SOX-compliant",
    description:
      "Global manufacturer with 12 regional pricing models producing contradictory margin reports. Ontology-first approach unified pricing logic into a single semantic layer. Finance team now trusts AI-generated margin analysis for board reporting.",
    tags: ["Manufacturing", "Pricing", "Compliance"],
  },
  {
    icon: IconShieldCheck,
    title: "Agentic data contracts",
    stats: "3 agent roles \u00b7 14 contract types \u00b7 Zero hallucination incidents",
    description:
      "Producer, consumer, and governance agents operating under typed data contracts. Every metric request validated against the ontology before execution. Refusal rate on undefined metrics: 100%. False confidence rate: 0%.",
    tags: ["Governance", "Agentic AI", "Data Contracts"],
  },
];

const PLAYBOOK_STEPS: PlaybookStep[] = [
  {
    number: 1,
    title: "Start with the demo",
    description:
      "Open Tab 1. Ask the prospect: 'What does revenue mean in your company?' Then click question 1. Let the gap speak for itself.",
  },
  {
    number: 2,
    title: "Name their pain",
    description:
      "Every enterprise has metrics that mean different things to different teams. Ask: 'How many definitions of active customer do you have?' The answer is always more than one.",
  },
  {
    number: 3,
    title: "Show the architecture",
    description:
      "Tab 2 has the 2026 benchmarks. dbt Labs measured 98.2% accuracy with a semantic layer vs 90.0% without. Same model. This isn't opinion. It's measurement.",
  },
  {
    number: 4,
    title: "Propose the engagement",
    description:
      "Week 1: Map 10 critical metrics into a Cube.dev ontology. Week 2: Build two agents (one naive, one grounded). Week 3: Run them against real questions with stakeholders in the room. The demo sells itself.",
  },
];

/* ------------------------------------------------------------------ */
/*  Animation                                                          */
/* ------------------------------------------------------------------ */

const FADE_IN = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
} as const;

const EASE: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];

function useSectionInView() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  return { ref, isInView };
}

/* ------------------------------------------------------------------ */
/*  Subcomponents                                                      */
/* ------------------------------------------------------------------ */

function CalloutBanner() {
  const { ref, isInView } = useSectionInView();

  return (
    <motion.div
      ref={ref}
      variants={FADE_IN}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ duration: 0.6, ease: EASE }}
      className="flex items-start gap-3 rounded-card bg-surface border-l-[3px] border-grounded-strong px-5 py-4"
    >
      <IconBriefcase size={20} className="mt-0.5 shrink-0 text-grounded-accent" />
      <p className="text-body text-text-secondary">
        For BCG Managing Directors and Partners. Use this demo in proposals and
        client workshops.
      </p>
    </motion.div>
  );
}

function HeroCard() {
  const { ref, isInView } = useSectionInView();

  return (
    <motion.div
      ref={ref}
      variants={FADE_IN}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
      className="relative overflow-hidden rounded-card border border-surface-border bg-surface px-8 py-10 sm:px-12 sm:py-14"
    >
      {/* Subtle gradient overlay */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-40"
        style={{
          background:
            "linear-gradient(to bottom, rgba(238, 251, 245, 0.8) 0%, transparent 100%)",
        }}
      />

      <div className="relative z-10 max-w-2xl">
        <h1 className="text-h1 text-text-primary">
          Ontology is the new competitive moat.
        </h1>
        <p className="mt-4 text-body text-text-secondary">
          Every serious enterprise AI architecture in 2026 puts a semantic layer
          between the LLM and the raw data. The companies that build this layer
          first own the interface to their data.
        </p>
      </div>
    </motion.div>
  );
}

function PatternCardItem({
  card,
  index,
}: {
  card: PatternCard;
  index: number;
}) {
  const { ref, isInView } = useSectionInView();
  const Icon = card.icon;

  return (
    <motion.div
      ref={ref}
      variants={FADE_IN}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ duration: 0.6, ease: EASE, delay: index * 0.12 }}
      className="group flex flex-col rounded-card border border-surface-border bg-surface p-6 transition-colors duration-200 hover:border-grounded-border"
    >
      <Icon size={24} className="text-grounded-accent" />

      <h3 className="mt-4 text-h2 text-text-primary">{card.title}</h3>

      <p className="mt-2 font-mono text-caption text-grounded-accent">
        {card.stats}
      </p>

      <p className="mt-3 text-body text-text-secondary">{card.description}</p>

      <div className="mt-auto flex flex-wrap gap-2 pt-5">
        {card.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-control bg-elevated px-2.5 py-1 text-caption text-text-muted"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

function PatternGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {PATTERN_CARDS.map((card, i) => (
        <PatternCardItem key={card.title} card={card} index={i} />
      ))}
    </div>
  );
}

function PlaybookSection() {
  const { ref, isInView } = useSectionInView();

  return (
    <motion.div
      ref={ref}
      variants={FADE_IN}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ duration: 0.7, ease: EASE }}
    >
      <h2 className="text-h1 text-text-primary">
        How to use this in a client conversation
      </h2>

      <div className="mt-8 flex flex-col gap-6">
        {PLAYBOOK_STEPS.map((step, i) => (
          <PlaybookStepItem key={step.number} step={step} index={i} />
        ))}
      </div>
    </motion.div>
  );
}

function PlaybookStepItem({
  step,
  index,
}: {
  step: PlaybookStep;
  index: number;
}) {
  const { ref, isInView } = useSectionInView();

  return (
    <motion.div
      ref={ref}
      variants={FADE_IN}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ duration: 0.5, ease: EASE, delay: index * 0.08 }}
      className="flex items-start gap-4"
    >
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-grounded-bg text-caption font-medium text-grounded-accent">
        {step.number}
      </div>
      <div>
        <h3 className="text-h2 text-text-primary">{step.title}</h3>
        <p className="mt-1.5 text-body text-text-secondary">
          {step.description}
        </p>
      </div>
    </motion.div>
  );
}

function ContactCTA() {
  const { ref, isInView } = useSectionInView();

  return (
    <motion.div
      ref={ref}
      variants={FADE_IN}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ duration: 0.7, ease: EASE }}
      className="flex flex-col items-center rounded-card border border-grounded-border bg-grounded-bg px-8 py-12 text-center"
    >
      <h2 className="text-h2 text-grounded-accent">
        Walk through this on a live client engagement
      </h2>
      <p className="mt-3 text-body text-text-secondary">
        30-minute session. Your data, your metrics, your ontology.
      </p>
      <a
        href="mailto:vishnu.bapathi@bcg.com?subject=Groundtruth%20Demo%20Walkthrough"
        className={clsx(
          "mt-6 inline-block rounded-control bg-grounded-strong px-6 py-2.5",
          "text-body font-medium text-white",
          "transition-opacity duration-200 hover:opacity-90"
        )}
      >
        Book time with Vishnu
      </a>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function ForMDPsPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 pt-24 pb-20">
      <div className="flex flex-col gap-12">
        <CalloutBanner />
        <HeroCard />
        <PatternGrid />
        <PlaybookSection />
        <ContactCTA />
      </div>
    </main>
  );
}

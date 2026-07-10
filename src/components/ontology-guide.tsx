"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  IconBook,
  IconBuildingBank,
  IconChevronDown,
  IconClockHour4,
  IconCode,
  IconDatabase,
  IconGraph,
  IconLayersSubtract,
  IconSchema,
  IconShieldCheck,
  IconTool,
} from "@tabler/icons-react";
import clsx from "clsx";

const EASE: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];

function FadeIn({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── Section 1: The Spectrum ─── */

const TIERS = [
  {
    level: 1,
    name: "Vocabulary",
    description: "Agreed list of terms and definitions",
    example: '"Net revenue" defined in a wiki',
    status: "human-readable",
  },
  {
    level: 2,
    name: "Taxonomy",
    description: "Hierarchical classification of concepts",
    example: "Product → Category → SKU",
    status: "human-readable",
  },
  {
    level: 3,
    name: "Data Model",
    description: "How data is structured for storage",
    example: "Tables, columns, foreign keys",
    status: "human-readable",
  },
  {
    level: 4,
    name: "Domain Model",
    description: "Conceptual model of how the business works",
    example: "Patient enrolls in subscription; subscription belongs to tier",
    status: "machine-needed",
  },
  {
    level: 5,
    name: "Ontology",
    description: "Formal, machine-readable encoding of a domain model",
    example: "YAML/RDF with entities, relationships, rules, permissions",
    status: "machine-needed",
  },
  {
    level: 6,
    name: "Knowledge Graph",
    description: "Instantiation of an ontology with actual data",
    example: "Live graph of patients, subscriptions, providers",
    status: "machine-needed",
  },
];

function SpectrumSection() {
  return (
    <div className="rounded-card border border-surface-border bg-surface p-6 shadow-sm">
      <div className="flex items-start gap-3 mb-5">
        <IconLayersSubtract size={24} className="mt-0.5 shrink-0 text-grounded-accent" />
        <div>
          <h3 className="text-h2 text-text-primary">The spectrum: glossary to knowledge graph</h3>
          <p className="mt-1 text-body text-text-secondary">
            Most enterprises are stuck at levels 1-3. Levels 1-3 are designed for human interpretation.
            Agentic AI requires levels 4-6.
          </p>
        </div>
      </div>

      <div className="grid gap-2">
        {TIERS.map((tier) => (
          <div
            key={tier.level}
            className={clsx(
              "flex items-start gap-4 rounded-control border p-4 transition-colors",
              tier.status === "machine-needed"
                ? "border-grounded-border bg-grounded-bg/20"
                : "border-surface-border bg-elevated/30"
            )}
          >
            <span
              className={clsx(
                "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold",
                tier.status === "machine-needed"
                  ? "bg-grounded-accent text-white"
                  : "bg-surface-border text-text-muted"
              )}
            >
              {tier.level}
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <p className={clsx(
                  "text-base font-semibold",
                  tier.status === "machine-needed" ? "text-grounded-accent" : "text-text-primary"
                )}>
                  {tier.name}
                </p>
                {tier.level === 4 && (
                  <span className="rounded-pill bg-grounded-accent/10 px-2 py-0.5 text-xs font-medium text-grounded-accent">
                    AI starts here
                  </span>
                )}
              </div>
              <p className="text-sm text-text-secondary mt-0.5">{tier.description}</p>
              <p className="text-sm text-text-muted mt-0.5 italic">{tier.example}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Section 2: Five Properties ─── */

const FIVE_PROPERTIES = [
  {
    title: "A conceptual model of your business",
    description: "Captures formal definitions and rules in a form that humans can read and machines can reason over.",
  },
  {
    title: "A map, not a dictionary",
    description: "Goes beyond defining terms to mapping how concepts connect. Agents need the map, not the dictionary.",
  },
  {
    title: "Meaning built in",
    description: "The meaning of the data and the data itself live together. If definitions live in Confluence and data lives in Snowflake, definitions will decay.",
  },
  {
    title: "Executable, not just descriptive",
    description: "Can be reasoned over: detecting contradictions, enforcing business rules, drawing conclusions. This separates an ontology from a data catalog.",
  },
  {
    title: "Single source of meaning",
    description: "One shared understanding of how your business works, inherited by every system and every agent.",
  },
];

function FivePropertiesSection() {
  return (
    <div className="rounded-card border border-surface-border bg-surface p-6 shadow-sm">
      <div className="flex items-start gap-3 mb-5">
        <IconShieldCheck size={24} className="mt-0.5 shrink-0 text-grounded-accent" />
        <div>
          <h3 className="text-h2 text-text-primary">Five properties of a real ontology</h3>
          <p className="mt-1 text-body text-text-secondary">
            If it doesn&rsquo;t have all five, it&rsquo;s a data catalog, not an ontology.
          </p>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {FIVE_PROPERTIES.map((prop, i) => (
          <div key={i} className="rounded-control border border-surface-border bg-elevated/30 p-4">
            <p className="text-sm font-semibold text-grounded-accent mb-1">Property {i + 1}</p>
            <p className="text-base font-semibold text-text-primary mb-1">{prop.title}</p>
            <p className="text-sm text-text-secondary">{prop.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Section 3: Semantic Layer vs Ontology ─── */

function ComparisonSection() {
  return (
    <div className="rounded-card border border-surface-border bg-surface p-6 shadow-sm">
      <div className="flex items-start gap-3 mb-5">
        <IconGraph size={24} className="mt-0.5 shrink-0 text-grounded-accent" />
        <div>
          <h3 className="text-h2 text-text-primary">Semantic layer vs. ontology</h3>
          <p className="mt-1 text-body text-text-secondary">
            If your AI agent is answering questions, a semantic layer is usually enough.
            If your agent is taking actions, you need an ontology.
          </p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-surface-border">
              <th className="text-left py-3 px-3 text-text-muted font-semibold">Dimension</th>
              <th className="text-left py-3 px-3 text-text-muted font-semibold">Semantic layer</th>
              <th className="text-left py-3 px-3 text-text-muted font-semibold">Ontology</th>
            </tr>
          </thead>
          <tbody className="text-text-secondary">
            <tr className="border-b border-surface-border/50">
              <td className="py-2.5 px-3 font-medium text-text-primary">Purpose</td>
              <td className="py-2.5 px-3">Governed analytical queries</td>
              <td className="py-2.5 px-3">Governed decision-making &amp; action</td>
            </tr>
            <tr className="border-b border-surface-border/50">
              <td className="py-2.5 px-3 font-medium text-text-primary">Read / Write</td>
              <td className="py-2.5 px-3">Read</td>
              <td className="py-2.5 px-3">Read and write</td>
            </tr>
            <tr className="border-b border-surface-border/50">
              <td className="py-2.5 px-3 font-medium text-text-primary">Models</td>
              <td className="py-2.5 px-3">Metrics, dimensions, joins</td>
              <td className="py-2.5 px-3">Objects, properties, relationships, actions, permissions</td>
            </tr>
            <tr className="border-b border-surface-border/50">
              <td className="py-2.5 px-3 font-medium text-text-primary">Best-in-class</td>
              <td className="py-2.5 px-3">dbt Semantic Layer, Cube.dev</td>
              <td className="py-2.5 px-3">Palantir Foundry, Atlan Enterprise Data Graph</td>
            </tr>
            <tr className="border-b border-surface-border/50">
              <td className="py-2.5 px-3 font-medium text-text-primary">Time to build</td>
              <td className="py-2.5 px-3">Weeks</td>
              <td className="py-2.5 px-3">Months to years</td>
            </tr>
            <tr>
              <td className="py-2.5 px-3 font-medium text-text-primary">Right for</td>
              <td className="py-2.5 px-3">Analytics, dashboards, conversational BI</td>
              <td className="py-2.5 px-3">Autonomous agents, operational workflows, regulated environments</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ─── Section 4: How to Build One ─── */

const BUILD_APPROACHES = [
  {
    tier: "Starter",
    name: "YAML definitions + API",
    timeframe: "1-2 weeks",
    icon: IconCode,
    description: "Version-controlled YAML files defining metrics, rules, and relationships. Deployed as a queryable API. This is what powers the Groundtruth demo.",
    tools: ["Custom YAML", "FastAPI or Next.js API routes", "Git for versioning"],
    bestFor: "Single-warehouse analytics, POCs, demos, small teams",
    example: `cubes:
  - name: transactions
    measures:
      - name: net_revenue
        type: sum
        sql: amount_usd
        filters:
          - sql: "status = 'succeeded'"
          - sql: "patient_id NOT IN (SELECT ...)"`,
  },
  {
    tier: "Production",
    name: "Semantic layer platform",
    timeframe: "4-8 weeks",
    icon: IconDatabase,
    description: "YAML-defined metrics compiled to SQL at query time. Ships with MCP servers so AI agents can discover and query metrics programmatically.",
    tools: ["dbt Semantic Layer", "Cube.dev (has MCP server)", "MetricFlow"],
    bestFor: "Analytics + agentic Q&A, multi-team organizations, existing data warehouse",
    example: null,
  },
  {
    tier: "Enterprise",
    name: "Full ontology + knowledge graph",
    timeframe: "3-12 months",
    icon: IconGraph,
    description: "Typed knowledge graph encoding entities, relationships, permissions, and actions. Supports bidirectional read/write. Required for autonomous agents in regulated environments.",
    tools: ["Palantir Foundry", "Atlan Enterprise Data Graph", "Neo4j + custom OWL/RDF", "Amazon Neptune"],
    bestFor: "Autonomous agents, operational workflows, regulated industries, cross-system interoperability",
    example: null,
  },
];

function BuildApproachesSection() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <div className="rounded-card border border-surface-border bg-surface p-6 shadow-sm">
      <div className="flex items-start gap-3 mb-5">
        <IconTool size={24} className="mt-0.5 shrink-0 text-grounded-accent" />
        <div>
          <h3 className="text-h2 text-text-primary">Three ways to build one</h3>
          <p className="mt-1 text-body text-text-secondary">
            Start simple, extend when needed. The open-source stack achieves 80% of the value
            at 5% of the cost of enterprise tooling.
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {BUILD_APPROACHES.map((approach, i) => {
          const Icon = approach.icon;
          const isExpanded = expandedIndex === i;

          return (
            <div
              key={approach.tier}
              className={clsx(
                "rounded-control border p-5 transition-all cursor-pointer",
                i === 0
                  ? "border-grounded-border bg-grounded-bg/20"
                  : "border-surface-border bg-elevated/30",
                isExpanded && "ring-1 ring-grounded-accent/30"
              )}
              onClick={() => setExpandedIndex(isExpanded ? null : i)}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Icon size={20} className={i === 0 ? "text-grounded-accent" : "text-text-muted"} />
                  <span className={clsx(
                    "text-xs font-bold uppercase tracking-widest",
                    i === 0 ? "text-grounded-accent" : "text-text-muted"
                  )}>
                    {approach.tier}
                  </span>
                </div>
                <span className="text-xs text-text-muted">{approach.timeframe}</span>
              </div>

              <p className="text-base font-semibold text-text-primary mb-2">{approach.name}</p>
              <p className="text-sm text-text-secondary mb-3">{approach.description}</p>

              <p className="text-xs font-semibold uppercase tracking-widest text-text-muted mb-1.5">Tools</p>
              <ul className="space-y-1 mb-3">
                {approach.tools.map((tool) => (
                  <li key={tool} className="flex items-start gap-1.5 text-sm text-text-secondary">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-text-muted" />
                    {tool}
                  </li>
                ))}
              </ul>

              <p className="text-xs text-text-muted italic">{approach.bestFor}</p>

              {approach.example && (
                <>
                  <button
                    type="button"
                    className="mt-3 flex items-center gap-1 text-xs text-grounded-accent"
                    onClick={(e) => { e.stopPropagation(); setExpandedIndex(isExpanded ? null : i); }}
                  >
                    <span>{isExpanded ? "Hide" : "Show"} example</span>
                    <motion.span animate={{ rotate: isExpanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
                      <IconChevronDown size={12} />
                    </motion.span>
                  </button>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <pre className="mt-2 rounded-lg bg-elevated border border-surface-border p-3 text-xs font-mono text-text-secondary leading-relaxed whitespace-pre overflow-x-auto">
                        {approach.example}
                      </pre>
                    </motion.div>
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─── Section 5: The Evidence ─── */

const BENCHMARKS = [
  { study: "dbt Labs (Claude Sonnet 4.6)", domain: "Business analytics", without: "90.0%", with: "98.2%", delta: "+8.2pp" },
  { study: "dbt Labs (GPT-5.3 Codex)", domain: "Business analytics", without: "84.1%", with: "100.0%", delta: "+15.9pp" },
  { study: "Ali et al. (JBI 2026)", domain: "Clinical QA", without: "37%", with: "98%", delta: "+61pp" },
  { study: "Bayer / JAMIA Open", domain: "Pharmacovigilance", without: "~28%", with: "~98%", delta: "+70pp" },
  { study: "Amayuelas et al. (arXiv)", domain: "Multi-hop reasoning", without: "CoT baseline", with: "+26.5%", delta: "+26.5pp" },
];

function EvidenceSection() {
  return (
    <div className="rounded-card border border-surface-border bg-surface p-6 shadow-sm">
      <div className="flex items-start gap-3 mb-5">
        <IconBuildingBank size={24} className="mt-0.5 shrink-0 text-grounded-accent" />
        <div>
          <h3 className="text-h2 text-text-primary">The 2026 benchmarks</h3>
          <p className="mt-1 text-body text-text-secondary">
            Same models. Only difference is whether a semantic layer sits between the model and the data.
            The direction never varies.
          </p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-surface-border">
              <th className="text-left py-3 px-3 text-text-muted font-semibold">Study</th>
              <th className="text-left py-3 px-3 text-text-muted font-semibold">Domain</th>
              <th className="text-left py-3 px-3 text-naive-accent font-semibold">Without</th>
              <th className="text-left py-3 px-3 text-grounded-accent font-semibold">With</th>
              <th className="text-left py-3 px-3 text-text-muted font-semibold">Delta</th>
            </tr>
          </thead>
          <tbody className="text-text-secondary">
            {BENCHMARKS.map((b, i) => (
              <tr key={i} className="border-b border-surface-border/50">
                <td className="py-2.5 px-3 font-medium text-text-primary">{b.study}</td>
                <td className="py-2.5 px-3">{b.domain}</td>
                <td className="py-2.5 px-3 text-naive-accent">{b.without}</td>
                <td className="py-2.5 px-3 text-grounded-accent font-semibold">{b.with}</td>
                <td className="py-2.5 px-3 font-semibold text-grounded-accent">{b.delta}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-sm text-text-muted italic">
        &ldquo;With text-to-SQL, failure looks like a plausible but incorrect answer.&rdquo; &mdash; dbt Labs, April 2026
      </p>
    </div>
  );
}

/* ─── Section 6: 90-Day Sprint ─── */

const SPRINT_PHASES = [
  {
    weeks: "Weeks 1-2",
    title: "Entity audit",
    output: "Conflict matrix",
    tasks: [
      "Catalog top 20 data entities agents will consume",
      "Document every definition across source systems",
      "Map where same field means different things",
      "Prioritize by agent exposure and business risk",
    ],
  },
  {
    weeks: "Weeks 3-4",
    title: "Definitions as code",
    output: "Queryable API v0.1",
    tasks: [
      "Take 5 highest-conflict entities from audit",
      "Write formal YAML definitions (Git-versioned)",
      "Deploy as REST API",
      "Wire one agent to query API instead of raw table",
    ],
  },
  {
    weeks: "Weeks 5-8",
    title: "Knowledge graph MVP",
    output: "Graph with 20 entities",
    tasks: [
      "Model relationships between 20 critical entities",
      "Encode ownership, derivation, temporal dependencies",
      "Cross-system field mappings in the graph",
      "Wire semantic API to resolve through the graph",
    ],
  },
  {
    weeks: "Weeks 9-12",
    title: "Context codification",
    output: "Context registry + gateway",
    tasks: [
      "4 workshops with domain experts (1/week, 1/domain)",
      "Each workshop: 10-15 machine-readable context rules",
      "Load into context registry, wire into gateway",
      "End state: working semantic API with confidence scores",
    ],
  },
];

function SprintSection() {
  return (
    <div className="rounded-card border border-surface-border bg-surface p-6 shadow-sm">
      <div className="flex items-start gap-3 mb-5">
        <IconClockHour4 size={24} className="mt-0.5 shrink-0 text-grounded-accent" />
        <div>
          <h3 className="text-h2 text-text-primary">The 90-day sprint</h3>
          <p className="mt-1 text-body text-text-secondary">
            Practical methodology for delivering a working semantic API covering 20 entities
            across 5 domains. Enough to de-risk the first agentic workflows.
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {SPRINT_PHASES.map((phase, i) => (
          <div key={i} className="rounded-control border border-surface-border bg-elevated/30 p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-widest text-grounded-accent">
                {phase.weeks}
              </span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-grounded-accent text-xs font-bold text-white">
                {i + 1}
              </span>
            </div>
            <p className="text-base font-semibold text-text-primary mb-1">{phase.title}</p>
            <p className="text-xs text-text-muted mb-3">Output: {phase.output}</p>
            <ul className="space-y-1.5">
              {phase.tasks.map((task, j) => (
                <li key={j} className="flex items-start gap-1.5 text-xs text-text-secondary">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-grounded-accent" />
                  {task}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Section 7: Architecture Stack ─── */

const ARCH_LAYERS = [
  {
    layer: "L1",
    name: "Semantic definitions as code",
    principle: "Stored in Git, not a wiki. Schema-on-read for agents.",
    tools: "dbt Semantic Layer | Cube.dev | Custom YAML + FastAPI",
  },
  {
    layer: "L2",
    name: "Knowledge graph",
    principle: "Focused graph for 20-50 critical entities. Agents query at runtime.",
    tools: "Neo4j Aura | Amazon Neptune | Apache Jena (open-source)",
  },
  {
    layer: "L3",
    name: "Context registry",
    principle: "Can't automate this layer. Requires expert co-design workshops.",
    tools: "Custom structured store | Rules engine (Drools)",
  },
  {
    layer: "L4",
    name: "Semantic API gateway",
    principle: "Agents access data only through the gateway. No bypass.",
    tools: "Kong / Apigee + semantic middleware | GraphQL federation",
  },
];

function ArchStackSection() {
  return (
    <div className="rounded-card border border-surface-border bg-surface p-6 shadow-sm">
      <div className="flex items-start gap-3 mb-5">
        <IconSchema size={24} className="mt-0.5 shrink-0 text-grounded-accent" />
        <div>
          <h3 className="text-h2 text-text-primary">The four-layer architecture</h3>
          <p className="mt-1 text-body text-text-secondary">
            What sits between your AI agents and your raw data. Each layer adds governance depth.
          </p>
        </div>
      </div>

      <div className="grid gap-3">
        {ARCH_LAYERS.map((layer) => (
          <div key={layer.layer} className="flex items-start gap-4 rounded-control border border-surface-border bg-elevated/30 p-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-grounded-accent text-xs font-bold text-white">
              {layer.layer}
            </span>
            <div className="min-w-0">
              <p className="text-base font-semibold text-text-primary">{layer.name}</p>
              <p className="text-sm text-text-secondary mt-0.5">{layer.principle}</p>
              <p className="text-xs text-text-muted mt-1">{layer.tools}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Section 8: Quick Reference ─── */

function QuickReferenceSection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="rounded-card border border-surface-border bg-surface p-6 shadow-sm">
      <div className="flex items-start gap-3 mb-5">
        <IconBook size={24} className="mt-0.5 shrink-0 text-grounded-accent" />
        <div>
          <h3 className="text-h2 text-text-primary">Who is already doing this</h3>
          <p className="mt-1 text-body text-text-secondary">
            The ontology pattern is settled architecture, not emerging. Cite these in any conversation.
          </p>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {[
          { name: "Palantir Foundry", pattern: "The archetype. 20-year head start. Shipped Ontology MCP in May 2026.", category: "All patterns" },
          { name: "Netflix UDA", pattern: "Unified Data Architecture. RDF as conceptual layer, decentralized governance.", category: "Interoperability" },
          { name: "Amazon", pattern: "Product graph. Arguably the most successful commercial ontology ever built.", category: "Catalog & Search" },
          { name: "Epic / FHIR", pattern: "Universal healthcare ontology. Every major EHR vendor supports it.", category: "Interoperability" },
          { name: "Siemens", pattern: "Industrial digital twins. Physical asset ontology at manufacturing scale.", category: "Digital Twin" },
          { name: "Mastercard", pattern: "Fraud detection and compliance at global scale in regulated real-time.", category: "Intelligence Analytics" },
        ].map((ref) => (
          <div key={ref.name} className="rounded-control border border-surface-border bg-elevated/30 p-4">
            <p className="text-base font-semibold text-text-primary">{ref.name}</p>
            <p className="text-sm text-text-secondary mt-1">{ref.pattern}</p>
            <p className="text-xs text-text-muted mt-2 italic">{ref.category}</p>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="mt-4 flex items-center gap-1.5 text-sm text-grounded-accent"
      >
        <span>{expanded ? "Hide" : "Show"} common objections &amp; responses</span>
        <motion.span animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <IconChevronDown size={14} />
        </motion.span>
      </button>

      {expanded && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {[
              {
                objection: '"We don\'t need an ontology, we have dashboards."',
                response: "Dashboards enforce definitions for humans. AI agents don't look at your Power BI dashboard. They look at your database. If definitions aren't in the database, they're not in the AI's world.",
              },
              {
                objection: '"This is expensive. Palantir costs a fortune."',
                response: "dbt Semantic Layer, Cube.dev, and Neo4j are open source. Construction cost has dropped ~80% in 3 years. The question isn't 'buy Palantir?' It's 'implement the pattern?'",
              },
              {
                objection: '"Our data is too messy for this."',
                response: "Start with one use case, not the whole business. Model the ontology for that case. Ship. Extend. Ontology work compounds. Waiting until data is perfect is waiting forever.",
              },
              {
                objection: '"Isn\'t RAG solving this?"',
                response: "RAG solves retrieval of unstructured documents. It doesn't solve semantic definition of structured metrics. RAG and semantic layer are complementary, not substitutes.",
              },
            ].map((item, i) => (
              <div key={i} className="rounded-control border border-surface-border bg-elevated/30 p-4">
                <p className="text-sm font-semibold text-naive-accent mb-1">{item.objection}</p>
                <p className="text-sm text-text-secondary">{item.response}</p>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}

/* ─── Main Export ─── */

export function OntologyGuide() {
  return (
    <section id="build-guide" className="mx-auto max-w-7xl px-6 py-16">
      <FadeIn>
        <div className="text-center mb-10">
          <p className="text-caption uppercase tracking-widest text-grounded-accent mb-2">
            Build guide
          </p>
          <h2 className="text-h1 text-text-primary">
            What is an ontology &amp; how to build one
          </h2>
          <p className="mt-3 text-body text-text-secondary max-w-3xl mx-auto">
            You saw the demo. Two agents, same model, same data. The difference is a governed
            vocabulary of your business. Here&rsquo;s what that means, how to create one, and what
            tools exist in 2026.
          </p>
        </div>
      </FadeIn>

      <div className="space-y-6">
        <FadeIn delay={0.05}>
          <SpectrumSection />
        </FadeIn>

        <FadeIn delay={0.1}>
          <FivePropertiesSection />
        </FadeIn>

        <FadeIn delay={0.15}>
          <ComparisonSection />
        </FadeIn>

        <FadeIn delay={0.2}>
          <EvidenceSection />
        </FadeIn>

        <FadeIn delay={0.25}>
          <BuildApproachesSection />
        </FadeIn>

        <FadeIn delay={0.3}>
          <ArchStackSection />
        </FadeIn>

        <FadeIn delay={0.35}>
          <QuickReferenceSection />
        </FadeIn>
      </div>
    </section>
  );
}

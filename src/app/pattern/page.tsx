"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import { IconArrowUpRight } from "@tabler/icons-react";
import clsx from "clsx";

/* ------------------------------------------------------------------ */
/*  Animated section wrapper                                          */
/* ------------------------------------------------------------------ */

function FadeSection({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={clsx("py-24", className)}
    >
      {children}
    </motion.section>
  );
}

/* ------------------------------------------------------------------ */
/*  Reusable typographic components                                   */
/* ------------------------------------------------------------------ */

function SectionHeader({ children }: { children: ReactNode }) {
  return (
    <h2 className="border-l-2 border-grounded-strong pl-4 text-h1 text-text-primary">
      {children}
    </h2>
  );
}

function Paragraph({ children }: { children: ReactNode }) {
  return (
    <p className="py-4 text-body leading-relaxed text-text-secondary">
      {children}
    </p>
  );
}

function PullQuote({ children }: { children: ReactNode }) {
  return (
    <blockquote className="my-8 border-l-2 border-pedagogy-accent pl-6 text-body italic leading-relaxed text-text-primary">
      {children}
    </blockquote>
  );
}

/* ------------------------------------------------------------------ */
/*  Benchmark table                                                   */
/* ------------------------------------------------------------------ */

interface BenchmarkRow {
  benchmark: string;
  without: string;
  grounded: string;
  improvement: string;
}

const BENCHMARKS: BenchmarkRow[] = [
  {
    benchmark: "dbt Labs (Claude Sonnet 4.6)",
    without: "90.0%",
    grounded: "98.2%",
    improvement: "+8.2pp",
  },
  {
    benchmark: "dbt Labs (GPT-4o Codex)",
    without: "84.1%",
    grounded: "100.0%",
    improvement: "+15.9pp",
  },
  {
    benchmark: "Bayer / JAMIA (Clinical QA)",
    without: "\u2014",
    grounded: "+70pp",
    improvement: "70pp",
  },
  {
    benchmark: "Ali et al. JBI 2026",
    without: "37% (ChatGPT-4)",
    grounded: "98% (ontology)",
    improvement: "+61pp",
  },
];

function BenchmarkTable() {
  return (
    <div className="my-8 overflow-hidden rounded-card border border-surface-border bg-surface">
      <table className="w-full text-left text-body">
        <thead>
          <tr className="border-b border-surface-border text-caption uppercase tracking-widest text-text-muted">
            <th className="px-5 py-4 font-normal">Benchmark</th>
            <th className="px-5 py-4 font-normal">Without grounding</th>
            <th className="px-5 py-4 font-normal">With grounding</th>
            <th className="px-5 py-4 font-normal">Improvement</th>
          </tr>
        </thead>
        <tbody>
          {BENCHMARKS.map((row) => (
            <tr
              key={row.benchmark}
              className="border-b border-surface-border/50 last:border-b-0"
            >
              <td className="px-5 py-4 text-text-primary">{row.benchmark}</td>
              <td className="px-5 py-4 text-text-muted">{row.without}</td>
              <td className="px-5 py-4 text-text-secondary">{row.grounded}</td>
              <td className="px-5 py-4 font-medium text-grounded-accent">
                {row.improvement}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  CTA link cards                                                    */
/* ------------------------------------------------------------------ */

interface CtaLink {
  title: string;
  description: string;
  href: string;
}

const CTA_LINKS: CtaLink[] = [
  {
    title: "Read the full analysis",
    description:
      "Extended benchmarks, architecture diagrams, and implementation patterns.",
    href: "https://medium.com/@vishnubapathi",
  },
  {
    title: "Agentic Data Contracts",
    description:
      "Why data contracts are the missing piece for production AI agents.",
    href: "https://medium.com/@vishnubapathi/agentic-data-contracts",
  },
];

/* ------------------------------------------------------------------ */
/*  Page                                                              */
/* ------------------------------------------------------------------ */

export default function PatternPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 pb-32 pt-12">
        {/* -------------------------------------------------------- */}
        {/*  Hero                                                     */}
        {/* -------------------------------------------------------- */}
        <FadeSection className="pt-8">
          <h1 className="text-hero text-text-primary">The pattern</h1>
          <p className="mt-4 text-body leading-relaxed text-text-muted">
            Why ontology grounding is the highest-leverage improvement you can
            make to an enterprise AI system. Backed by 2026 benchmarks.
          </p>
        </FadeSection>

        {/* -------------------------------------------------------- */}
        {/*  1. The failure mode nobody talks about                    */}
        {/* -------------------------------------------------------- */}
        <FadeSection>
          <SectionHeader>The failure mode nobody talks about</SectionHeader>

          <Paragraph>
            95% of enterprise AI pilots fail to reach production. The industry
            talks about this number a lot but rarely examines what failure
            actually looks like. It is almost never a crash, an error screen, or
            a model that refuses to answer. The system responds. It responds
            confidently. And the answer is wrong.
          </Paragraph>

          <Paragraph>
            These quiet failures compound. A financial model that
            misinterprets &quot;net revenue&quot; as &quot;gross revenue&quot;
            will produce reports that look right, pass QA, and land on a
            CFO&apos;s desk. Nobody catches it for weeks. By the time someone
            does, the trust is gone, and the pilot gets shelved. The model
            didn&apos;t hallucinate in the traditional sense. It just
            didn&apos;t know what the words meant in your business.
          </Paragraph>

          <Paragraph>
            This is the failure mode that kills AI adoption. Not capability
            gaps. Not latency. Not cost. Semantic drift, where the model&apos;s
            interpretation of a term diverges from your organization&apos;s
            definition, and nobody notices until the damage is done.
          </Paragraph>

          <PullQuote>
            &quot;The model didn&apos;t get the number wrong. It got the
            definition of &apos;revenue&apos; wrong. The math was perfect. The
            semantics were fiction.&quot;
          </PullQuote>
        </FadeSection>

        {/* -------------------------------------------------------- */}
        {/*  2. Why models are converging                              */}
        {/* -------------------------------------------------------- */}
        <FadeSection>
          <SectionHeader>Why models are converging</SectionHeader>

          <Paragraph>
            Frontier models from Anthropic, OpenAI, and Google now sit within a
            few percentage points of each other on general reasoning benchmarks.
            The gap that existed in 2023 and 2024 has closed. Switching from
            one frontier model to another no longer delivers a meaningful
            accuracy improvement on most enterprise tasks.
          </Paragraph>

          <Paragraph>
            Model choice is no longer the moat. The differentiation has shifted
            to the grounding layer, the structured context you give the model
            before it reasons. Same model, different grounding, dramatically
            different outcomes. The benchmarks in this article make that case
            clearly.
          </Paragraph>
        </FadeSection>

        {/* -------------------------------------------------------- */}
        {/*  3. The grounding gap                                      */}
        {/* -------------------------------------------------------- */}
        <FadeSection>
          <SectionHeader>The grounding gap</SectionHeader>

          <Paragraph>
            A semantic layer is a translation layer between raw database tables
            and the people (or AI agents) asking questions. It defines metrics
            once. &quot;Revenue&quot; means one thing, calculated one way,
            regardless of who asks or which tool queries it. dbt&apos;s
            Semantic Layer, Cube.dev, and similar tools solve this problem for
            structured data.
          </Paragraph>

          <Paragraph>
            An ontology goes further. It encodes the relationships between
            things. A patient has a subscription. That subscription belongs to a
            plan tier. That tier maps to a region. That region follows a fiscal
            calendar. The ontology captures this graph of typed relationships
            so the model can traverse it rather than guess at it.
          </Paragraph>

          <Paragraph>
            Without grounding, the model improvises. It infers relationships
            from column names, guesses at join paths, and invents metric
            definitions based on training data from the open web. It does this
            confidently, plausibly, and incorrectly. With grounding, the model
            operates inside constraints that reflect your actual business logic.
            The difference is not incremental. It is structural.
          </Paragraph>
        </FadeSection>

        {/* -------------------------------------------------------- */}
        {/*  4. What the 2026 benchmarks show                          */}
        {/* -------------------------------------------------------- */}
        <FadeSection>
          <SectionHeader>What the 2026 benchmarks show</SectionHeader>

          <Paragraph>
            Four independent benchmarks published in 2026 all converge on the
            same finding. Grounding transforms model accuracy from
            directionally useful to production-grade. The Ali et al. study is
            particularly striking: hallucination rates dropped from 63% to 1.7%
            when the same model was given an ontology.
          </Paragraph>

          <BenchmarkTable />

          <p className="mt-2 text-body font-medium leading-relaxed text-text-primary">
            The pattern is consistent across every benchmark. Same model,
            different grounding, dramatically different accuracy.
          </p>
        </FadeSection>

        {/* -------------------------------------------------------- */}
        {/*  5. The Palantir precedent                                 */}
        {/* -------------------------------------------------------- */}
        <FadeSection>
          <SectionHeader>The Palantir precedent</SectionHeader>

          <Paragraph>
            Palantir saw this coming two decades ago. Their Foundry Ontology is
            a bidirectional, typed, live knowledge graph that sits between raw
            data and every application built on the platform. In 2026, Palantir
            shipped Ontology MCP (OMCP), exposing ontology objects as MCP tools
            that any agent can call. The ontology became the API surface for AI.
          </Paragraph>

          <Paragraph>
            The broader industry is converging on the same architecture.
            Anthropic, OpenAI, Google, and Databricks are all building around
            the pattern of a foundational data engine plus an ontology layer.
            Open-source alternatives exist at every price point: dbt Semantic
            Layer for metrics, Cube.dev for multi-tenant analytics, Atlan&apos;s
            Enterprise Data Graph for cataloging and lineage. The tooling is
            mature. The pattern is proven. What remains is adoption.
          </Paragraph>
        </FadeSection>

        {/* -------------------------------------------------------- */}
        {/*  6. What comes next                                        */}
        {/* -------------------------------------------------------- */}
        <FadeSection>
          <SectionHeader>What comes next</SectionHeader>

          <Paragraph>
            Neurosymbolic architectures are the natural next step. LLMs
            reasoning inside typed ontology constraints, with formal validators
            that catch semantic violations before they reach the user. The model
            generates, the ontology constrains, the validator verifies. This
            three-layer pattern is already appearing in clinical AI systems
            where accuracy is non-negotiable.
          </Paragraph>

          <Paragraph>
            On the supply side, LLMs are starting to build ontologies
            themselves. Research from LLMs4OL and OntoTune demonstrates that
            large language models can extract typed ontologies from unstructured
            sources, taxonomies, relationship hierarchies, and constraint rules,
            all generated from raw text. This collapses the cost of ontology
            creation from months of manual knowledge engineering to hours of
            supervised generation.
          </Paragraph>

          <Paragraph>
            The endgame is Ontology-as-a-Service. The ontology becomes the
            product surface, the LLM becomes the interface, and MCP becomes the
            standard connector between them. Model Context Protocol is already
            the de facto standard for tool integration across Anthropic,
            Palantir, and a growing number of enterprise platforms. The question
            is no longer whether this architecture wins. It is how fast
            organizations adopt it.
          </Paragraph>
        </FadeSection>

        {/* -------------------------------------------------------- */}
        {/*  Bottom CTA                                                */}
        {/* -------------------------------------------------------- */}
        <FadeSection className="py-16">
          <div className="flex flex-col gap-4 sm:flex-row">
            {CTA_LINKS.map((link) => (
              <a
                key={link.title}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-1 items-start gap-3 rounded-card border border-surface-border bg-surface p-5 transition-colors duration-200 hover:bg-elevated"
              >
                <div className="flex-1">
                  <p className="text-body font-medium text-text-primary">
                    {link.title}
                  </p>
                  <p className="mt-1 text-caption text-text-muted">
                    {link.description}
                  </p>
                </div>
                <IconArrowUpRight
                  size={16}
                  className="mt-0.5 shrink-0 text-text-subtle transition-colors duration-200 group-hover:text-grounded-accent"
                />
              </a>
            ))}
          </div>
        </FadeSection>
      </main>
  );
}

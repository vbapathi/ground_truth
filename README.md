# Groundtruth

**AI doesn't fail loud. It fails quiet.**

A side-by-side demo comparing two AI agents: one with raw database access, one grounded in a semantic ontology. Same model (Claude Sonnet 4.6), same data (NorthWind Health Systems, 271K rows), same question. Only one has the business vocabulary.

## What this demonstrates

Enterprise AI fails quietly. A chatbot gives a confident answer about quarterly revenue. The number is plausible. The number is wrong. Nobody notices for six weeks. Groundtruth makes this failure mode visceral in 90 seconds.

The demo runs 5 choreographed questions, each designed to expose a specific failure mode:
1. **Revenue this quarter** — definitional ambiguity + test data pollution
2. **Active patients** — entity ambiguity (3 definitions of "active")
3. **Q1 vs Q2** — fiscal vs calendar quarter confusion
4. **Churn by region** — fabricated join logic across tables
5. **Revenue from cancelled accounts** — the showstopper: the grounded agent refuses to answer a nonsensical question

## Architecture

```
Browser → POST /api/ask { question, mode }
           ├─ naive:    raw DDL → Claude → execute_sql tool → Postgres → response
           └─ grounded: ontology YAML → Claude → query_metric tool → semantic adapter → SQL → Postgres → response
```

Both agents use the same Claude Sonnet 4.6 model. The naive agent receives raw DDL (CREATE TABLE statements) and can execute arbitrary SQL via the `execute_sql` tool. The grounded agent receives the full ontology YAML injected into its system prompt and can only query through the semantic adapter via `query_metric` and `list_metrics` tools.

Responses stream to the browser via Server-Sent Events (SSE). Both agents run in parallel for each question.

## Ontology and Semantic Layer

The semantic layer is a 248-line YAML file (`ontology/northwind.yaml`) that encodes all business logic in one place.

### What the ontology defines

| Layer | What it controls | Example |
|-------|-----------------|---------|
| **Cubes** (5) | Table mappings, dimensions, measures, filters | `transactions.net_revenue` excludes refunds, test accounts, failed charges, legacy plans |
| **Views** (1) | Pre-joined cross-cube queries | `revenue_by_fiscal_quarter` joining transactions, subscriptions, patients, regions |
| **Rules** (4) | Behavioral policies for the agent | Refusal policy, join policy, date policy, active user policy |

### Cube structure

Each cube maps to a Postgres table and defines:
- **Dimensions**: columns available for grouping/filtering (with optional SQL transforms)
- **Measures**: aggregations with type (count, sum, number) and measure-level filters
- **Joins**: approved foreign key relationships with cardinality

### Business rules encoded

| Rule | What it prevents |
|------|-----------------|
| `refusal_policy` | Agent refuses undefined metrics instead of inventing them. Suggests 2-3 nearest alternatives. |
| `join_policy` | Agent only uses joins defined in cube relationships. Cannot invent join logic across tables. |
| `date_policy` | Fiscal calendar = August start (FQ1=Aug-Oct, FQ2=Nov-Jan, FQ3=Feb-Apr, FQ4=May-Jul). Overrides default calendar. |
| `active_user_policy` | When "active" is ambiguous, agent surfaces all 3 approved definitions and asks which one. |

### How the semantic adapter works

`src/lib/semantic-adapter.ts` is a lightweight Cube.dev stand-in:

1. **Receives** a `MetricQuery` from Claude (measure name, optional dimensions, filters, time range)
2. **Resolves** the cube and measure from the YAML ontology
3. **Compiles** the measure definition into SQL: resolves template variables (`{CUBE}` -> table name), applies measure-level filters, adds user filters and time range
4. **Executes** against Postgres via the connection pool
5. **Returns** rows + generated SQL back to Claude

If a requested metric doesn't exist, it uses fuzzy matching (Fuse.js) to suggest the 3 nearest valid metrics.

### Ontology loading

`src/lib/ontology.ts` reads `ontology/northwind.yaml` at runtime via `fs.readFileSync`, parses with the `yaml` library, validates required fields, and caches in memory. The raw YAML text is also cached and injected verbatim into the grounded agent's system prompt.

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | Next.js 14 (App Router), TypeScript, React 18 | Server-rendered pages, API routes |
| **Styling** | Tailwind CSS, CSS custom properties, Framer Motion | Theme system (light/dark), animations |
| **LLM** | Claude Sonnet 4.6 via `@anthropic-ai/sdk` | Both agents, tool use with multi-turn loops |
| **Semantic layer** | YAML ontology + custom adapter | Cube.dev-compatible metric definitions compiled to SQL |
| **Database** | PostgreSQL 16 (local Docker or Neon) | 6 tables, 271K rows of synthetic NorthWind Health data |
| **Data generation** | Python (Faker, NumPy, Pandas) | Deterministic synthetic data with deliberate quality issues |
| **Icons** | Tabler Icons React | UI iconography |
| **Search** | Fuse.js | Fuzzy metric name matching for error suggestions |
| **Streaming** | Server-Sent Events (SSE) | Real-time response streaming from both agents |

### Key dependencies

```
@anthropic-ai/sdk   — Claude API client with tool use support
pg                  — PostgreSQL driver with connection pooling
yaml                — YAML parser for ontology files
fuse.js             — Fuzzy search for metric suggestions
framer-motion       — UI animations and transitions
react-markdown      — Markdown rendering in agent response panels
remark-gfm          — GitHub-flavored markdown (tables, strikethrough)
clsx                — Conditional CSS class merging
```

## Quick start

```bash
# 1. Clone and install
git clone https://github.com/YOUR_USERNAME/groundtruth.git
cd groundtruth
npm install

# 2. Start local Postgres (Docker or Homebrew)
docker compose up -d

# 3. Generate and load data
pip3 install faker numpy pandas psycopg2-binary
python3 scripts/generate_data.py
python3 scripts/load_db.py

# 4. Configure environment
cp .env.local.example .env.local
# Edit .env.local:
#   DATABASE_URL=postgresql://postgres:postgres@localhost:5432/groundtruth
#   ANTHROPIC_API_KEY=sk-ant-...

# 5. Run
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deployment (Railway)

Railway is the recommended platform. Netlify is not suitable because SSE streaming requires long-lived connections and the in-memory cache needs a persistent process.

### Prerequisites

- PostgreSQL database with the 6 tables loaded (271K rows)
- Anthropic API key

### Deploy

```bash
# Option A: Railway CLI
railway login
railway init
railway up

# Option B: Connect GitHub repo in Railway dashboard
# Railway auto-detects Dockerfile and builds from it
```

### Environment variables

Set these in Railway dashboard or via CLI:

| Variable | Required | Example |
|----------|----------|---------|
| `DATABASE_URL` | Yes | `postgresql://user:pass@host:5432/groundtruth` |
| `ANTHROPIC_API_KEY` | Yes | `sk-ant-...` |
| `USE_HARDCODED_RESPONSES` | No | `true` (use preset answers, skip live Claude calls) |
| `NEXT_PUBLIC_EXPO_MODE` | No | `true` (lock to preset questions only) |
| `NEXT_PUBLIC_ALLOW_FREE_TEXT` | No | `false` (hide free-text input) |
| `ALLOW_LIVE_FALLBACK` | No | `false` (block non-preset questions from hitting Claude) |

### Database setup on Railway

```bash
# Add PostgreSQL plugin in Railway dashboard, then:
python3 scripts/load_db.py --database-url "$DATABASE_URL"
```

Or use Neon for serverless Postgres:
1. Create a Neon project at neon.tech
2. Copy the connection string
3. Run `python3 scripts/load_db.py --database-url "your-neon-url"`

### Expo Mode (recommended for live demo)

For the AI Expo, set these environment variables to run a deterministic, zero-latency demo:

```
USE_HARDCODED_RESPONSES=true
NEXT_PUBLIC_EXPO_MODE=true
NEXT_PUBLIC_ALLOW_FREE_TEXT=false
ALLOW_LIVE_FALLBACK=false
```

This bypasses live Claude calls entirely and uses pre-written responses with simulated streaming. The demo works without internet connectivity or API credits.

### Verify deployment

1. `GET /api/health` — returns `{ status: "ok", db: true }`
2. `GET /api/prewarm` — warms cache for all 10 preset+mode combinations
3. Open the app and run all 5 demo steps

## Key files

| File | Purpose |
|------|---------|
| `ontology/northwind.yaml` | The semantic layer (248 lines, 5 cubes, 4 rules) |
| `src/lib/semantic-adapter.ts` | Compiles ontology metric queries to SQL |
| `src/lib/ontology.ts` | Loads and caches the YAML ontology |
| `src/lib/prompts.ts` | System prompts for both agents (naive DDL vs grounded ontology) |
| `src/lib/claude.ts` | Anthropic SDK wrapper with tool execution loop |
| `src/lib/demo-data-models.ts` | Demo metadata: steps, impacts, proof items, failure analysis |
| `src/lib/preset-questions.ts` | 5 choreographed Q&A pairs with expected outputs |
| `src/lib/db.ts` | PostgreSQL pool with SQL read-only guard |
| `src/lib/cache.ts` | LRU cache with TTL for structured preset responses |
| `scripts/generate_data.py` | Deterministic synthetic data generator (seed=42) |
| `scripts/load_db.py` | CSV-to-Postgres loader with schema creation |
| `Dockerfile` | Multi-stage production build for Railway |

## 2026 benchmarks cited

| Source | Without grounding | With grounding |
|--------|------------------|----------------|
| dbt Labs (Claude Sonnet 4.6) | 90.0% | 98.2% |
| dbt Labs (GPT-5.3 Codex) | 84.1% | 100.0% |
| Bayer/JAMIA (Clinical QA) | baseline | +70pp |
| Ali et al. JBI 2026 | 37% | 98% (hallucination 63% -> 1.7%) |

## Built by

Vishnu Bapathi, Lead AI Engineer at BCG. [LinkedIn](https://linkedin.com/in/vishnubapathi)

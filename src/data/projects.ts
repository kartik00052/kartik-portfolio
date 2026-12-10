export type ProjectArt = "unearth" | "daginquest" | "phronesis" | "weftline";

export type Project = {
  slug: string;
  number: string;
  title: string;
  year: string;
  category: string;
  tagline: string;
  description: string;
  blurb?: string;
  problem?: string;
  solution?: string;
  architecture?: string[];
  implementation?: string;
  challenges?: string[];
  results?: string[];
  technologies: string[];
  github: string;
  demo?: string;
  docs?: string;
  art: ProjectArt;
  featured?: boolean;
};

export const PROJECTS: Project[] = [
  {
    slug: "unearth",
    number: "01",
    title: "Unearth",
    year: "2026",
    category: "AI INFRA - FULL-STACK",
    tagline: "Turns undocumented databases into typed tools for AI agents. In development.",
    description:
      "Semantic discovery/governance platform that profiles undocumented databases, infers business meaning with evidence, generates controlled AI-agent tools, and monitors drift that can break correctness.",
    blurb:
      "Semantic discovery and governance platform that profiles undocumented databases, infers business meaning with evidence, generates controlled AI-agent tools, and monitors drift that can break correctness.",
    problem:
      "Legacy data sources are hard for agents to use safely: schemas are unclear, semantics are undocumented, and free-form database access makes behavior difficult to trust or govern.",
    solution:
      "Unearth is designed as a pipeline from connect or upload to profiling, meaning inference, human review, contract compilation, policy enforcement, evaluation, drift detection, and re-validation.",
    architecture: [
      "Connect or upload: database connectors and CSV or Excel ingestion into a controlled workflow",
      "Profile and infer: profiling, rules, a PyTorch classifier, and an LLM gateway with human review",
      "Compile and serve: versioned semantic contracts compiled into typed tools for an MCP runtime",
      "Govern and monitor: policy enforcement, evaluation, drift detection, and re-validation",
    ],
    implementation:
      "Planned as a modular monolith with separate api, worker, mcp_runtime, ml, and frontend processes. The backend design uses FastAPI with SQLAlchemy 2 sync sessions, Pydantic v2, Alembic, PostgreSQL, Redis plus ARQ, MinIO, and DuckDB; the frontend design uses React, TypeScript, Vite, TanStack Query, Tailwind, shadcn/ui, and React Flow.",
    challenges: [
      "Inferring meaning from ambiguous schemas while keeping human review in the approval loop.",
      "Compiling a semantic contract into typed tools instead of allowing free-form agent SQL.",
      "Enforcing policy, masking, and auditability when customer-derived data flows through inference and tool execution.",
    ],
    results: [
      "Designed to produce versioned, tested, permissioned semantic contracts for agent tool use.",
      "Scoped to keep source database access read-only and to avoid free-form SQL by agents.",
      "Designed around modular boundaries so runtime and worker concerns can be separated later.",
    ],
    technologies: ["FastAPI", "React", "PyTorch", "LangGraph", "PostgreSQL", "DuckDB", "OpenFGA"],
    github: "https://github.com/kartik00052/Unearth",
    art: "unearth",
    featured: true,
  },
  {
    slug: "daginquest",
    number: "02",
    title: "DagInquest",
    year: "2026",
    category: "AI - DEVOPS AUTOMATION",
    tagline: "Investigates failed Airflow runs with a local LLM. In development.",
    description:
      "Self-hosted Airflow incident agent that gathers failure evidence, produces citation-verified local-LLM RCA, and executes only human-approved, allow-listed fixes with recovery verification via Telegram/dashboard.",
    blurb:
      "Self-hosted Airflow incident agent that gathers failure evidence, produces citation-verified local-LLM RCA, and executes only human-approved, allow-listed fixes with recovery verification via Telegram/dashboard.",
    problem:
      "Airflow failures are noisy and slow to triage: logs are long, repeated alerts hide the real signal, and automated fixes are risky without evidence and human control.",
    solution:
      "DagInquest is designed as an investigate-then-approve loop: collect evidence, redact secrets, classify and analyze with a local model, gate actions by policy, and execute only approved allow-listed fixes.",
    architecture: [
      "Ingest and dedupe: failure webhook, fingerprinting, and cooldown-based incident grouping",
      "Investigate: LangGraph flow for evidence gathering, regex pre-classification, LLM RCA, and citation checks",
      "Approve and act: Telegram or dashboard approval, allow-listed executor, and recovery verification",
      "Record: PostgreSQL-backed incidents, evidence, analyses, actions, approvals, and append-only audit log",
    ],
    implementation:
      "Designed around Python 3.12, FastAPI, LangGraph, Ollama, PostgreSQL 16, psycopg 3, python-telegram-bot, and a React 18 plus TypeScript dashboard. The design keeps model inference local and avoids paid APIs.",
    challenges: [
      "Checking LLM citations against stored logs so invented evidence lowers confidence.",
      "Preventing duplicate or unsafe remediation with fingerprint dedupe, policy gates, and atomic approval updates.",
      "Handling missing logs, stale task state, and executor failures with explicit fallback paths.",
    ],
    results: [
      "Designed to require human approval before every write action.",
      "Designed to run only allow-listed Airflow actions and verify task recovery after execution.",
      "Planned evaluation scope includes a 25-30 case failure-injection benchmark across model choices.",
    ],
    technologies: ["Python", "FastAPI", "LangGraph", "Ollama", "PostgreSQL", "React"],
    github: "https://github.com/kartik00052/datainquest",
    art: "daginquest",
    featured: true,
  },
  {
    slug: "phronesisml",
    number: "03",
    title: "PhronesisML",
    year: "2026",
    category: "ML ENGINEERING · SDK",
    tagline: "An open-source AutoML SDK for end-to-end ML workflows.",
    description:
      "Open-source AutoML SDK for end-to-end ML workflows: ETL, validation, EDA, feature engineering, training, explainability, and reporting.",
    blurb:
      "Open-source AutoML SDK for end-to-end ML workflows, from ETL and validation through training, explainability, and reporting.",
    problem:
      "AutoML tools can be opaque black boxes, and notebook experiments can become throwaway artifacts that are hard to follow or reuse.",
    solution:
      "PhronesisML is an open-source AutoML SDK that models the end-to-end ML workflow as discrete stages: ETL, validation, EDA, feature engineering, training, explainability, and reporting.",
    architecture: [
      "ETL — loading and cleaning data before modeling",
      "Validation — schema and data checks before later stages",
      "EDA — exploratory data analysis and reporting",
      "Feature engineering — transforming and preparing inputs",
      "Training — fitting models on the prepared data",
      "Explainability — interpreting model behavior",
      "Reporting — producing the final workflow report",
    ],
    implementation:
      "A Python SDK that exposes the full ML workflow — ETL, validation, EDA, feature engineering, training, explainability, and reporting — as a single end-to-end pipeline.",
    challenges: [
      "Covering the full ML lifecycle as one coherent SDK.",
      "Keeping each stage discrete while still composing into an end-to-end workflow.",
    ],
    results: [
      "Open-source AutoML SDK spanning ETL, validation, EDA, feature engineering, training, explainability, and reporting.",
    ],
    technologies: ["Python"],
    github: "https://github.com/kartik00052/Phronesisml",
    docs: "https://kartik00052.github.io/Phronesisml/",
    art: "phronesis",
    featured: true,
  },
  {
    slug: "weftline",
    number: "04",
    title: "Weftline",
    year: "2026",
    category: "BACKEND - DISTRIBUTED SYSTEMS",
    tagline: "A durable job and workflow execution engine. In development.",
    description:
      "Durable job/workflow execution engine focused on reliable async processing: atomic job claiming, retries/leases/fencing, DAG workflows, saga compensation, tenant-fair scheduling, and outbox-based event publishing.",
    blurb:
      "Durable job and workflow execution engine focused on reliable async processing, with atomic job claiming, retries/leases/fencing, DAG workflows, saga compensation, tenant-fair scheduling, and outbox-based event publishing.",
    problem:
      "Background jobs and multi-step workflows fail in messy ways: workers crash, retries duplicate work, and workflow state can drift when execution and coordination are split across ad hoc systems.",
    solution:
      "Weftline is designed as a modular monolith with explicit state machines, database-backed claiming, leases, fencing tokens, idempotency rules, and an outbox for workflow events.",
    architecture: [
      "Core model: jobs, job attempts, workflows, workflow steps, dependencies, dead letters, and outbox events",
      "Execution: PostgreSQL-backed claiming with SKIP LOCKED, leases, fencing tokens, and recovery scans",
      "Workflow engine: dependency-aware step activation, structured JSON conditions, and compensation planning",
      "Delivery boundary: transactional outbox with a Kafka relay planned for a late phase",
    ],
    implementation:
      "Designed for Java 21, Spring Boot, Maven, and PostgreSQL with a single-module codebase and ArchUnit-enforced package boundaries. The plan uses JDBC for critical job-state transitions, JPA for read models and workflow mapping, and Testcontainers for real PostgreSQL concurrency tests.",
    challenges: [
      "Making job claiming, retries, and recovery safe under concurrency and worker crashes.",
      "Defining idempotency, fencing, and database-time lease rules so stale workers cannot overwrite newer state.",
      "Advancing workflows after job completion without losing transitions when a process dies mid-flight.",
    ],
    results: [
      "Designed for at-least-once execution with idempotent handlers, not exactly-once claims.",
      "Scoped as a 9-phase, phase-gated build from foundations through hardening and selective splitting.",
      "Designed to keep Kafka as a late integration after the core execution engine is stable.",
    ],
    technologies: ["Java 21", "Spring Boot", "PostgreSQL", "Kafka", "Maven", "Testcontainers"],
    github: "https://github.com/kartik00052/weftline",
    art: "weftline",
    featured: true,
  },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return PROJECTS.filter((p) => p.featured);
}

export function getNextProject(slug: string): Project | undefined {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) return undefined;
  return PROJECTS[(index + 1) % PROJECTS.length];
}

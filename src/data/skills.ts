export type SkillCategory = {
  id: string;
  label: string;
  blurb: string;
  skills: { name: string; detail: string }[];
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "ai-ml",
    label: "AI / ML",
    blurb: "LLM application engineering, retrieval, and agent orchestration.",
    skills: [
      { name: "LLMs", detail: "Prompt engineering, structured output, and evaluation" },
      { name: "RAG", detail: "Retrieval pipelines, chunking, fusion & reranking" },
      { name: "Embeddings", detail: "Dense and sparse representations" },
      { name: "Vector Databases", detail: "FAISS and similarity search workflows" },
      { name: "Agents", detail: "Tool use, stateful flows, and human-in-the-loop actions" },
      { name: "LangChain", detail: "Chains, retrievers, and document loaders" },
      { name: "LangGraph", detail: "Stateful graph orchestration for agent workflows" },
      { name: "Hugging Face", detail: "Model hub, transformers, and tokenizers" },
      { name: "PyTorch", detail: "Classifier and model experimentation in Unearth" },
      { name: "MCP", detail: "Typed tool runtime design for agent access (Unearth)" },
      { name: "Ollama", detail: "Local LLM runtime used in DagInquest design" },
    ],
  },
  {
    id: "backend",
    label: "BACKEND",
    blurb: "Production-grade services that expose ML and system workflows cleanly.",
    skills: [
      { name: "Python", detail: "Primary language across AI and backend projects" },
      { name: "FastAPI", detail: "Typed APIs, async services, and dashboards" },
      { name: "Java 21", detail: "Weftline execution engine language" },
      { name: "Spring Boot", detail: "Weftline service framework" },
      { name: "PostgreSQL", detail: "Metadata store and source-of-truth state" },
      { name: "Redis", detail: "Caching, queues, and session state" },
      { name: "REST APIs", detail: "Contract-first API design" },
      { name: "SQLAlchemy", detail: "Sync ORM/session design in Unearth" },
      { name: "Maven", detail: "Build and dependency management for Weftline" },
    ],
  },
  {
    id: "data",
    label: "DATA",
    blurb: "From messy raw data to clean, validated datasets.",
    skills: [
      { name: "Pandas", detail: "Tabular analysis and manipulation" },
      { name: "NumPy", detail: "Numerical computation" },
      { name: "Polars", detail: "Fast dataframe processing" },
      { name: "SQL", detail: "Data querying and modeling" },
      { name: "DuckDB", detail: "Local CSV/Excel profiling and analysis in Unearth" },
    ],
  },
  {
    id: "infrastructure",
    label: "INFRASTRUCTURE",
    blurb: "Ship it, run it, watch it - reliably.",
    skills: [
      { name: "Docker", detail: "Containerized services and local stacks" },
      { name: "Kubernetes", detail: "Orchestration concepts for scale" },
      { name: "Vercel", detail: "Frontend deployment and previews" },
      { name: "CI/CD", detail: "Automated test and release pipelines" },
      { name: "Testcontainers", detail: "Real PostgreSQL concurrency tests in Weftline design" },
      { name: "Kafka", detail: "Late-phase event transport planned for Weftline" },
      { name: "OpenFGA", detail: "Authorization model planned in Unearth" },
      { name: "Airflow", detail: "Failure-investigation target in DagInquest" },
    ],
  },
  {
    id: "developer-tools",
    label: "DEVELOPER TOOLS",
    blurb: "The daily toolkit.",
    skills: [
      { name: "Git", detail: "Version control workflows" },
      { name: "GitHub", detail: "Open-source collaboration" },
      { name: "Linux", detail: "Primary working environment" },
      { name: "VS Code", detail: "Editor and terminal" },
      { name: "TypeScript", detail: "Typed frontend and API contracts" },
      { name: "React", detail: "Dashboard and product UI development" },
      { name: "Telegram Bots", detail: "Approval workflow channel in DagInquest design" },
    ],
  },
];

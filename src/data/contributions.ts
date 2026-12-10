export type Contribution = {
  repo: string;
  number: number;
  url: string;
  title: string;
  summary: string;
};

export const CONTRIBUTIONS: Contribution[] = [
  {
    repo: "openvinotoolkit/physicalai",
    number: 334,
    url: "https://github.com/openvinotoolkit/physicalai/pull/334",
    title: "openvinotoolkit/physicalai#334",
    summary:
      "RealSense discovery perf fix: reused a thread-safe, process-lifetime rs.context() instead of recreating it per call (kept device list fresh), cutting 2nd-call discovery from 0.1528s → 0.0037s; added regression tests.",
  },
  {
    repo: "openvinotoolkit/physicalai",
    number: 413,
    url: "https://github.com/openvinotoolkit/physicalai/pull/413",
    title: "openvinotoolkit/physicalai#413",
    summary:
      "Fuzzing/security hardening: added 3 Atheris harnesses for remote inference codec/protocol/image decode paths, wired them into CI fuzz workflow, and validated with long runs (825k/548k/721k execs, no crashes).",
  },
  {
    repo: "JAT010/medcompare",
    number: 1,
    url: "https://github.com/JAT010/medcompare/pull/1",
    title: "JAT010/medcompare#1",
    summary:
      "Full-stack consistency audit feature: built a deterministic DB-vs-website audit engine with provenance-preserving tri-state findings (known/unknown/unsupported), FastAPI endpoints, React audit/demo panel, and passing verification (278 backend + 42 frontend tests).",
  },
];

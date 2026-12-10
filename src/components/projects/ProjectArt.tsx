import type { ProjectArt as ArtKey } from "@/data/projects";

const LINE = "#23231e";
const MUTED = "#8e8c84";
const ACCENT = "#c8ff2e";

function Node({
  x,
  y,
  label,
  active,
}: {
  x: number;
  y: number;
  label: string;
  active?: boolean;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width="112"
        height="44"
        rx="4"
        fill={active ? "rgba(200,255,46,0.08)" : "none"}
        stroke={active ? ACCENT : LINE}
      />
      <text
        x={x + 56}
        y={y + 27}
        textAnchor="middle"
        fontSize="11"
        fontFamily="monospace"
        letterSpacing="1"
        fill={active ? ACCENT : MUTED}
      >
        {label}
      </text>
    </g>
  );
}

function Arrow({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return (
    <g stroke={LINE}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      <line x1={x2 - 6} y1={y2 - 5} x2={x2} y2={y2} />
      <line x1={x2 - 6} y1={y2 + 5} x2={x2} y2={y2} />
    </g>
  );
}

const ART: Record<ArtKey, () => React.ReactElement> = {
  unearth: () => (
    <svg viewBox="0 0 800 500" fill="none" role="img" aria-label="Unearth semantic contract pipeline">
      <Node x={40} y={118} label="DB / CSV" />
      <Node x={190} y={118} label="PROFILE" />
      <Node x={340} y={118} label="INFER" />
      <Node x={490} y={118} label="REVIEW" active />
      <Node x={640} y={118} label="CONTRACT" />
      <Node x={340} y={300} label="TOOLS" />
      <Node x={640} y={300} label="POLICY" />
      <Arrow x1={152} y1={140} x2={190} y2={140} />
      <Arrow x1={302} y1={140} x2={340} y2={140} />
      <Arrow x1={452} y1={140} x2={490} y2={140} />
      <Arrow x1={602} y1={140} x2={640} y2={140} />
      <Arrow x1={696} y1={162} x2={696} y2={300} />
      <Arrow x1={640} y1={322} x2={452} y2={322} />
      <g stroke={ACCENT} strokeDasharray="4 4">
        <path d="M 640 332 C 560 390 430 390 396 344" />
        <line x1={396} y1={344} x2={404} y2={334} />
        <line x1={396} y1={344} x2={408} y2={344} />
      </g>
      <text x={488} y={392} fontSize="10" fontFamily="monospace" fill={MUTED}>
        DRIFT -&gt; RE-VALIDATE
      </text>
      <text x={40} y={455} fontSize="10" fontFamily="monospace" letterSpacing="1" fill={MUTED}>
        SEMANTIC CONTRACT FOR AI AGENTS
      </text>
    </svg>
  ),
  weftline: () => (
    <svg viewBox="0 0 800 500" fill="none" role="img" aria-label="Weftline durable job and workflow engine">
      <Node x={40} y={96} label="SUBMIT" />
      <Node x={200} y={96} label="POSTGRES" active />
      <Node x={360} y={96} label="WORKER" />
      <Node x={520} y={96} label="RETRY/FENCE" />
      <Node x={640} y={96} label="COMPLETE" />
      <Node x={200} y={300} label="OUTBOX" />
      <Node x={360} y={300} label="KAFKA (LATER)" />
      <Arrow x1={152} y1={118} x2={200} y2={118} />
      <Arrow x1={312} y1={118} x2={360} y2={118} />
      <Arrow x1={472} y1={118} x2={520} y2={118} />
      <Arrow x1={576} y1={118} x2={640} y2={118} />
      <Arrow x1={256} y1={140} x2={256} y2={300} />
      <Arrow x1={312} y1={322} x2={360} y2={322} />
      <g stroke={ACCENT} strokeDasharray="4 4">
        <path d="M 576 140 C 560 220 430 230 416 140" />
        <line x1={416} y1={140} x2={410} y2={150} />
        <line x1={416} y1={140} x2={422} y2={150} />
      </g>
      <text x={456} y={238} fontSize="10" fontFamily="monospace" fill={MUTED}>
        LEASE EXPIRED -&gt; RECLAIM
      </text>
      <text x={40} y={455} fontSize="10" fontFamily="monospace" letterSpacing="1" fill={MUTED}>
        DURABLE JOB AND WORKFLOW EXECUTION
      </text>
    </svg>
  ),
  daginquest: () => (
    <svg viewBox="0 0 800 500" fill="none" role="img" aria-label="DagInquest incident investigation flow">
      <Node x={40} y={118} label="AIRFLOW FAIL" />
      <Node x={190} y={118} label="DEDUPE" />
      <Node x={340} y={118} label="LANGGRAPH" active />
      <Node x={490} y={118} label="OLLAMA RCA" />
      <Node x={640} y={118} label="APPROVE" active />
      <Node x={340} y={300} label="ALLOW-LIST FIX" />
      <Node x={640} y={300} label="VERIFY" />
      <Arrow x1={152} y1={140} x2={190} y2={140} />
      <Arrow x1={302} y1={140} x2={340} y2={140} />
      <Arrow x1={452} y1={140} x2={490} y2={140} />
      <Arrow x1={602} y1={140} x2={640} y2={140} />
      <Arrow x1={696} y1={162} x2={696} y2={300} />
      <Arrow x1={640} y1={322} x2={452} y2={322} />
      <g stroke={LINE}>
        <line x1={696} y1={344} x2={696} y2={392} />
        <line x1={696} y1={392} x2={96} y2={392} />
        <line x1={96} y1={392} x2={96} y2={162} />
        <line x1={96} y1={162} x2={100} y2={172} />
        <line x1={96} y1={162} x2={92} y2={172} />
      </g>
      <text x={150} y={382} fontSize="10" fontFamily="monospace" fill={MUTED}>
        VERIFIED STATE / NEXT INCIDENT
      </text>
      <text x={640} y={210} fontSize="10" fontFamily="monospace" fill={MUTED}>
        TELEGRAM / DASHBOARD
      </text>
      <text x={40} y={455} fontSize="10" fontFamily="monospace" letterSpacing="1" fill={MUTED}>
        EVIDENCE-BASED AIRFLOW INCIDENT RESPONSE
      </text>
    </svg>
  ),
  phronesis: () => (
    <svg viewBox="0 0 800 500" fill="none" role="img" aria-label="PhronesisML pipeline">
      {[
        ["ETL", 60, false],
        ["EDA", 114, false],
        ["FEATURES", 168, false],
        ["ENGINE", 222, true],
        ["TRAIN", 276, false],
        ["EXPLAIN", 330, true],
        ["REPORT", 384, false],
      ].map(([label, y, active], i) => (
        <g key={String(label)}>
          <rect
            x={240}
            y={Number(y)}
            width="200"
            height="44"
            rx="4"
            fill={active ? "rgba(200,255,46,0.08)" : "none"}
            stroke={active ? ACCENT : LINE}
          />
          <text
            x={340}
            y={Number(y) + 27}
            textAnchor="middle"
            fontSize="11"
            fontFamily="monospace"
            letterSpacing="1"
            fill={active ? ACCENT : MUTED}
          >
            {String(label)}
          </text>
          <text
            x={460}
            y={Number(y) + 27}
            fontSize="9"
            fontFamily="monospace"
            fill={MUTED}
          >
            {i < 6 ? "│" : ""}
          </text>
        </g>
      ))}
      <g stroke={LINE}>
        {[104, 158, 212, 266, 320, 374].map((y) => (
          <line key={y} x1={340} y1={y} x2={340} y2={y + 10} />
        ))}
      </g>
      <text x={240} y={40} fontSize="10" fontFamily="monospace" letterSpacing="1" fill={MUTED}>
        WORKFLOW STATE
      </text>
      <text x={240} y={470} fontSize="10" fontFamily="monospace" letterSpacing="1" fill={MUTED}>
        END-TO-END ML WORKFLOW
      </text>
    </svg>
  ),
};

export default function ProjectArt({ art, className }: { art: ArtKey; className?: string }) {
  const Comp = ART[art];
  return (
    <div className={className}>
      <Comp />
    </div>
  );
}


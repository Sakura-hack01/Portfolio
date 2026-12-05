export interface TechnicalPillar {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  accent: 'cerulean' | 'emerald' | 'indigo' | 'cyan';
  items: {
    name: string;
    detail: string;
  }[];
}

export interface TimelineEntry {
  id: string;
  date: string;
  title: string;
  organization: string;
  locationOrTrack: string;
  badge: string;
  description: string;
}

export const TECHNICAL_PILLARS: TechnicalPillar[] = [
  {
    id: 'scientific-ml',
    code: '01 // SCIENTIFIC ML & THEORY',
    title: 'Scientific ML & Theory',
    subtitle: 'Continuous-time neural dynamics, Bayesian discovery & evidence fusion',
    accent: 'cerulean',
    items: [
      { name: 'PyTorch & Autograd', detail: 'Custom adjoint solvers & differentiable physics' },
      { name: 'Graph Neural ODEs', detail: 'RK4 & adaptive DOPRI5 integration on manifolds' },
      { name: 'Flow Matching (OT-CFM)', detail: 'Optimal Transport generative vector fields' },
      { name: 'Performative Prediction', detail: 'Stateful feedback & causal zero-order lookahead' },
      { name: 'BoTorch / GPyTorch', detail: 'Gaussian-process Expected Improvement active learning' },
      { name: 'XGBoost & SHAP', detail: 'Optuna-tuned surrogates with attribution auditing' },
      { name: 'Dempster-Shafer Fusion', detail: 'Belief/plausibility masses with conflict resolution' },
    ],
  },
  {
    id: 'systems-edge',
    code: '02 // SYSTEMS & EDGE INFERENCE',
    title: 'Systems & Edge Inference',
    subtitle: 'Deterministic sub-millisecond execution & verification pipelines',
    accent: 'emerald',
    items: [
      { name: 'C / C++ (C++23)', detail: 'Zero-allocation real-time numerical & edge kernels' },
      { name: 'ONNX Runtime', detail: 'Graph compilation & cross-language model deployment' },
      { name: 'Ring-Buffer Kernels', detail: 'Lock-free sliding-window inference (0.045 ms step)' },
      { name: 'PyTest', detail: 'Contract, schema & regression test suites' },
      { name: 'Git / GitHub Actions CI', detail: 'Automated build, lint & telemetry verification' },
    ],
  },
  {
    id: 'data-cloud',
    code: '03 // DATA & CLOUD INFRASTRUCTURE',
    title: 'Data & Cloud Infrastructure',
    subtitle: 'Medallion lakehouses, distributed ETL & analytical schemas',
    accent: 'indigo',
    items: [
      { name: 'Databricks & PySpark', detail: 'Distributed multi-schema pipeline orchestration' },
      { name: 'Medallion Lakehouse', detail: 'Bronze / Silver / Gold lineage with SHA-256 checks' },
      { name: 'Star Schema Modeling', detail: 'High-throughput fact & dimension analytical tables' },
      { name: 'AWS Cloud Stack', detail: 'S3, Glue, Athena, EMR, Redshift & Lambda' },
      { name: 'Redis & Kafka', detail: 'Bayesian predictive pre-warming & 200+ TPS event streams' },
      { name: 'SQL & MongoDB', detail: 'Relational governance stores & document microservices' },
    ],
  },
  {
    id: 'fullstack-vision',
    code: '04 // FULL-STACK, VISION & SIMULATION',
    title: 'Full-Stack, Vision & Simulation',
    subtitle: 'Interactive digital twins, spectral perception & web runtimes',
    accent: 'cyan',
    items: [
      { name: 'Python (FastAPI, Flask)', detail: 'ML serving APIs & active-learning orchestrators' },
      { name: 'JavaScript (React, Node.js)', detail: 'Interactive research UIs & Express backends' },
      { name: 'HTML5 Canvas', detail: '60-FPS dynamical trajectory & physics rendering' },
      { name: 'Multi-Spectral RGB / LWIR', detail: '20-MP EO + 8–14 µm thermal cross-modal fusion' },
      { name: 'Prandtl-Glauert Aerodynamics', detail: 'Mach 0.50 compressible flight regime modeling' },
    ],
  },
];

export const ENGAGEMENT_TIMELINE: TimelineEntry[] = [
  {
    id: 'hpair-2026',
    date: 'AUG 2026',
    title: 'Delegate — Harvard College Project for Asian and International Relations (HPAIR)',
    organization: 'Harvard HPAIR Asia Conference',
    locationOrTrack: 'Hanoi, Vietnam',
    badge: 'GLOBAL CONFERENCE',
    description:
      'Represented student analytical and technological initiatives in cross-cultural policy, governance, and innovation sessions with international delegates.',
  },
  {
    id: 'gssoc-2026',
    date: 'MAY 2026',
    title: 'Project Contributor — GirlScript Summer of Code (GSSoC 2026)',
    organization: 'GirlScript Foundation',
    locationOrTrack: 'Open-Source Engineering',
    badge: 'OPEN SOURCE',
    description:
      'Shipped production pull requests, systematic debugging fixes, and peer code reviews across distributed open-source repositories.',
  },
  {
    id: 'oracle-ai-2026',
    date: 'APR 2026',
    title: 'Oracle Certified AI Associate — Cloud Workflow Integration',
    organization: 'Oracle University',
    locationOrTrack: 'Enterprise Cloud & AI',
    badge: 'CERTIFICATION',
    description:
      'Validated enterprise cloud workflow orchestration, foundation model integration, and scalable data pipeline design.',
  },
  {
    id: 'hackfest-2025',
    date: 'SEP 2025',
    title: 'HackFest (4th Rank)',
    organization: 'HackFest Engineering Sprint',
    locationOrTrack: 'Civic Resilience Track',
    badge: '4TH RANK',
    description:
      'Co-built a rapid-response flood-relief family reunification platform engineered for resilient matching under constrained connectivity.',
  },
  {
    id: 'sih-2023',
    date: '2023',
    title: 'Smart India Hackathon (SIH 2023 — 20th Rank, Campus Round)',
    organization: 'Ministry of Education Innovation Cell',
    locationOrTrack: 'Campus Round',
    badge: 'TOP 20 CAMPUS',
    description:
      'Designed tourism and hospitality recovery software addressing regional demand routing and service coordination.',
  },
];

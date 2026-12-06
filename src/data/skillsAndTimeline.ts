import type { RoleTrackId } from './profile';

export interface SkillBadge {
  name: string;
  detail: string;
}

export interface TechnicalPillar {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  accent: 'cerulean' | 'emerald' | 'indigo' | 'cyan';
  roles: Exclude<RoleTrackId, 'all'>[];
  items: SkillBadge[];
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

export const LANGUAGE_STRIP: SkillBadge[] = [
  { name: 'Python', detail: 'SciML, FastAPI, PySpark' },
  { name: 'C++23', detail: 'Sub-ms edge kernels' },
  { name: 'C', detail: 'Low-level systems' },
  { name: 'TypeScript', detail: 'Type-safe frontends' },
  { name: 'JavaScript', detail: 'React & Node services' },
  { name: 'SQL', detail: 'Star Schema queries' },
  { name: 'Java', detail: 'Core JVM tooling' },
];

export const TECHNICAL_PILLARS: TechnicalPillar[] = [
  {
    id: 'scientific-ml',
    code: '01 // RESEARCH, AI & ML ENGINEERING',
    title: 'Scientific ML & AI Engineering',
    subtitle: 'Continuous-time neural dynamics, Bayesian discovery & NLP inference',
    accent: 'cerulean',
    roles: ['research', 'ai-ml'],
    items: [
      { name: 'PyTorch', detail: 'Custom adjoint ODE solvers & ensembles' },
      { name: 'Graph Neural ODEs', detail: 'RK4 & adaptive DOPRI5 integration' },
      { name: 'OT-CFM', detail: 'Optimal Transport flow matching' },
      { name: 'Performative Prediction', detail: 'Stateful feedback & causal lookahead' },
      { name: 'BoTorch / GPyTorch', detail: 'Gaussian-process Bayesian optimization' },
      { name: 'XGBoost', detail: 'Optuna-tuned tabular surrogates' },
      { name: 'SHAP', detail: 'Local & global feature attribution' },
      { name: 'BERT', detail: 'Semantic embeddings & cosine scoring' },
      { name: 'Gemini AI', detail: 'Conversational mentorship & copilots' },
      { name: 'Dempster-Shafer Fusion', detail: 'Multi-modal conflict mass modeling' },
    ],
  },
  {
    id: 'systems-devops',
    code: '02 // SYSTEMS, DEVOPS & CLOUD INFRASTRUCTURE',
    title: 'Systems, DevOps & Cloud',
    subtitle: 'Deterministic C++23 kernels, containerized CI/CD & AWS orchestration',
    accent: 'emerald',
    roles: ['devops-cloud', 'ai-ml', 'research'],
    items: [
      { name: 'C++23', detail: 'Zero-allocation ring-buffer runtimes' },
      { name: 'ONNX', detail: 'Cross-runtime model serialization' },
      { name: 'Docker', detail: 'Multi-service containerized builds' },
      { name: 'AWS', detail: 'S3, Glue, Athena, EMR, Redshift, Lambda' },
      { name: 'GitHub Actions', detail: 'Automated test, build & Pages CI/CD' },
      { name: 'Prometheus', detail: 'Time-series latency & system scraping' },
      { name: 'Grafana', detail: 'Live operational & MLOps dashboards' },
      { name: 'Linux', detail: 'Headless automation & kernel tuning' },
      { name: 'PyTest', detail: 'API contract & pipeline verification' },
      { name: 'Git', detail: 'Branch workflows & peer code review' },
    ],
  },
  {
    id: 'data-analytics',
    code: '03 // DATA SCIENCE, LAKEHOUSE & ANALYTICS',
    title: 'Data Science & Lakehouse Engineering',
    subtitle: 'Medallion schemas, real-time Kafka streams & predictive caching',
    accent: 'indigo',
    roles: ['data', 'devops-cloud'],
    items: [
      { name: 'Databricks', detail: 'Bronze / Silver / Gold lakehouse pipelines' },
      { name: 'PySpark', detail: 'Distributed multi-schema ETL jobs' },
      { name: 'Star Schema', detail: 'Analytical fact & dimension modeling' },
      { name: 'Kafka', detail: 'LZ4 200+ TPS streaming event ingestion' },
      { name: 'Redis', detail: 'Predictive GP pre-warming & feature store' },
      { name: 'Flink', detail: 'Sliding-window velocity & Z-score jobs' },
      { name: 'Evidently AI', detail: 'Automated concept & data drift audits' },
      { name: 'SQL', detail: 'Governance queries & disparity checks' },
      { name: 'MongoDB', detail: 'Document persistence & indexing' },
      { name: 'Random Forest', detail: 'Calibrated role & anomaly classifiers' },
    ],
  },
  {
    id: 'fullstack-vision',
    code: '04 // FULL-STACK, APIs & SIMULATION',
    title: 'Full-Stack, APIs & Simulation',
    subtitle: 'Production web apps, WebSockets/SSE, digital twins & aerodynamics',
    accent: 'cyan',
    roles: ['fullstack', 'ai-ml', 'research'],
    items: [
      { name: 'React', detail: 'Interactive dashboards & state architecture' },
      { name: 'FastAPI', detail: 'Async Python ML & WebSocket / SSE APIs' },
      { name: 'Node.js', detail: 'Middleware & microservice orchestration' },
      { name: 'Express', detail: 'REST endpoints & JWT / OTP auth' },
      { name: 'Flask', detail: 'Closed-loop active-learning serving' },
      { name: 'HTML5 Canvas', detail: '60-FPS dynamical trajectory rendering' },
      { name: 'GeoJSON', detail: '780+ district GIS mapping layers' },
      { name: 'gRPC', detail: 'Low-latency binary inference transport' },
      { name: 'Prandtl-Glauert Aero', detail: 'Mach 0.50 compressible flight solver' },
      { name: 'HMAC-SHA256', detail: 'Cryptographic edge telemetry signing' },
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

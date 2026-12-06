export type RoleTrackId =
  | 'all'
  | 'research'
  | 'ai-ml'
  | 'fullstack'
  | 'devops-cloud'
  | 'data';

export interface RoleTrack {
  id: RoleTrackId;
  label: string;
  shortLabel: string;
  focusLine: string;
}

export interface TelemetryStat {
  value: string;
  label: string;
  detail: string;
}

export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

export const ROLE_TRACKS: RoleTrack[] = [
  {
    id: 'all',
    label: 'All Tracks',
    shortLabel: 'Overview',
    focusLine:
      'Continuous-time scientific ML, sub-millisecond C++23 kernels, full-stack systems, cloud lakehouses, and DevOps.',
  },
  {
    id: 'research',
    label: 'Research & SciML',
    shortLabel: 'Research',
    focusLine:
      'Graph Neural ODEs, Optimal Transport Flow Matching, performative dynamics, Bayesian optimization, and physics-informed autonomy.',
  },
  {
    id: 'ai-ml',
    label: 'AI / ML Engineer',
    shortLabel: 'AI / ML',
    focusLine:
      'PyTorch training pipelines, ONNX / C++23 low-latency inference, BERT semantic models, Gaussian processes, and MLOps.',
  },
  {
    id: 'fullstack',
    label: 'Full-Stack Engineer',
    shortLabel: 'Full-Stack',
    focusLine:
      'TypeScript, React 18, FastAPI, Node.js, Express, MongoDB, WebSockets/SSE streaming UIs, and HTML5 Canvas engines.',
  },
  {
    id: 'devops-cloud',
    label: 'DevOps & Cloud',
    shortLabel: 'DevOps / Cloud',
    focusLine:
      'Docker containers, GitHub Actions CI/CD, AWS (S3, Glue, EMR, Redshift, Lambda), Kafka, Redis, Prometheus, and Grafana.',
  },
  {
    id: 'data',
    label: 'Data Scientist / Analyst',
    shortLabel: 'Data / Analytics',
    focusLine:
      'Databricks Medallion lakehouses, PySpark Star Schemas, SQL, XGBoost, SHAP attribution, Evidently drift checks, and GIS analytics.',
  },
];

export const PROFILE = {
  name: 'Saket Dixit',
  statusPill: "B.TECH CSE '27@LPU",
  headline:
    'Engineering continuous-time AI, sub-millisecond C++23 inference kernels, and scalable data systems.',
  subheadline:
    'From Graph Neural ODEs and multi-spectral autonomous perception to production full-stack applications, cloud lakehouses, and deterministic edge runtimes.',
  email: 'saketdixit06@gmail.com',
  orcid: '0009-0004-7496-2410',
  orcidUrl: 'https://orcid.org/0009-0004-7496-2410',
  githubUrl: 'https://github.com/Sakura-hack01',
  scholarUrl: 'https://scholar.google.com/scholar?q=Saket+Dixit',
  linkedinUrl: 'https://www.linkedin.com/in/saket-dixit03/',
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Research & Preprints', href: '#research', sectionId: 'research' },
  { label: 'Systems & Projects', href: '#projects', sectionId: 'projects' },
  { label: 'Architecture & Stack', href: '#architecture', sectionId: 'architecture' },
  { label: 'Global Engagement', href: '#engagement', sectionId: 'engagement' },
];

export const HERO_TELEMETRY: TelemetryStat[] = [
  {
    value: '0.045 ms',
    label: 'C++23 Ring-Buffer Inference',
    detail: 'Mean sliding-window step across 68 cortical regions',
  },
  {
    value: '74.9%',
    label: 'Missing-Data MSE Reduction',
    detail: '0.235 GRU baseline reduced to 0.059 under 40% sparsity',
  },
  {
    value: '< 0.20 ms',
    label: 'p99 UAV Edge Anomaly Fusion',
    detail: 'Deterministic cross-modal Dempster-Shafer kernel',
  },
  {
    value: '460k+',
    label: 'Crystal Structures Screened',
    detail: 'OQMD corpus explored via Bayesian active learning',
  },
];

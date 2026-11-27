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

export const PROFILE = {
  monogram: 'SD // RESEARCH & SYSTEMS',
  name: 'Saket Dixit',
  statusPill: "B.TECH CSE '27 • LOVELY PROFESSIONAL UNIVERSITY • RESEARCH & SYSTEMS ENGINEERING",
  headline:
    'Engineering continuous-time AI, sub-millisecond C++23 inference kernels, and scalable data systems.',
  subheadline:
    'Bridging scientific machine learning—from Graph Neural ODEs and Optimal Transport Flow Matching to multi-spectral autonomous perception—with production lakehouse architectures and deterministic edge runtimes.',
  email: 'saketdixit06@gmail.com',
  phone: '+91 8601044086',
  orcid: '0009-0004-7496-2410',
  orcidUrl: 'https://orcid.org/0009-0004-7496-2410',
  githubUrl: 'https://github.com/Sakura-hack01',
  scholarUrl: 'https://scholar.google.com/scholar?q=Saket+Dixit',
  linkedinUrl: 'https://www.linkedin.com/in/saket-dixit',
  availability: 'Available for Research & Systems Engineering Roles • Phagwara / Remote',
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
    detail: 'Mean sliding-window step latency across 68 cortical ROIs',
  },
  {
    value: '74.9%',
    label: 'Missing-Data MSE Reduction',
    detail: '0.235 GRU baseline reduced to 0.059 under 40% sparsity',
  },
  {
    value: '< 0.20 ms',
    label: 'p99 UAV Edge Anomaly Fusion',
    detail: 'Deterministic cross-modal Dempster-Shafer inference kernel',
  },
  {
    value: '460k+',
    label: 'Crystal Structures Screened',
    detail: 'CFID-OQMD dataset explored via Bayesian Optimization',
  },
];

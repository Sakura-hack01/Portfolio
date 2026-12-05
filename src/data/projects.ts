export type ProjectCategory =
  | 'All Work'
  | 'Scientific ML & AI'
  | 'Systems & Edge C++'
  | 'Data Engineering & Full-Stack';

export type InteractiveMode =
  | 'connectome'
  | 'aegis'
  | 'performative'
  | 'pragatigati'
  | 'materials'
  | 'vigil'
  | 'careermind'
  | 'opticache';

export interface ArchitectureStage {
  stage: string;
  component: string;
  spec: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
  context: string;
}

export interface ProjectAction {
  label: string;
  kind: 'github' | 'live' | 'lab';
  url?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  period: string;
  domain: string;
  categories: Exclude<ProjectCategory, 'All Work'>[];
  telemetryTag: string;
  description: string;
  stack: string[];
  actions: ProjectAction[];
  interactiveMode: InteractiveMode;
  architectureStages: ArchitectureStage[];
  metrics: ProjectMetric[];
  equations: string[];
}

export interface PreprintData {
  badge: string;
  title: string;
  author: string;
  affiliation: string;
  abstractSummary: string;
  fullAbstract: string[];
  keyContributions: string[];
  equations: {
    label: string;
    formula: string;
    description: string;
  }[];
  telemetry: {
    label: string;
    value: string;
  }[];
  repoUrl: string;
  liveUrl: string;
  bibtex: string;
}

export const PREPRINT_AEGIS: PreprintData = {
  badge: 'PREPRINT • NOV 2026',
  title:
    'AEGIS: Subsonic Compressible Aerodynamics, Folded Catadioptric Millimeter Imaging, and Cross-Modal Dempster-Shafer Autonomy for Autonomous Aerial Surveillance',
  author: 'Saket Dixit',
  affiliation: "B.Tech CSE '27, Lovely Professional University • Systems & Autonomous Perception",
  abstractSummary:
    'Integrates Mach 0.50 blended-wing-body aerodynamics, two-axis direct-drive gimbal stabilization (151.17°/s, 0.020 px blur suppression), and dual-branch cross-modal RGB + 8–14 µm LWIR Dempster-Shafer belief fusion inside a deterministic C++23 onboard edge kernel.',
  fullAbstract: [
    'Autonomous aerial intelligence platforms operating in high-subsonic regimes face coupled challenges across compressible aerodynamics, diffraction-limited long-range optics, cross-spectral occlusion, and hard real-time onboard compute budgets. AEGIS-0.5M introduces a unified physics-to-inference architecture bridging aerodynamic plant modeling, folded catadioptric optics, and deterministic C++23 edge execution.',
    'The airframe models a 1.80-m blended-wing-body (BWB) platform driven by a 220-N micro-turbine achieving Mach 0.50 dash authority with 16.5% reserve thrust margin under Prandtl-Glauert compressibility scaling. To preserve target spatial resolution at stand-off slant ranges, a dual-aperture optical payload pairs a 16-mm wide contextual imager with a 220-mm folded Maksutov-Cassegrain telescope stabilized by a two-axis direct-drive gimbal rated at 151.17°/s peak slew, limiting residual motion smear to 0.020 px.',
    'Onboard perception fuses 20-MP electro-optical RGB frames with 8–14 µm long-wave infrared (LWIR) radiometry via cross-modal attention and Dempster-Shafer belief mass assignment, explicitly modeling inter-sensor conflict under atmospheric clutter, smoke, and thermal crossover. Quantized execution inside a lock-free C++23 kernel delivers deterministic sub-200 µs p99 fusion latency alongside HMAC-SHA256 telemetry signing for tamper-evident mission logs.',
  ],
  keyContributions: [
    'Coupled Prandtl-Glauert compressible BWB aerodynamic solver (Mach 0.50, 220-N micro-turbine, 16.5% reserve dash thrust).',
    'Dual-FOV 16-mm wide + 220-mm folded Maksutov-Cassegrain catadioptric optics with 151.17°/s direct-drive gimbal holding 0.020 px blur.',
    'Cross-modal RGB + 8–14 µm LWIR Dempster-Shafer evidence fusion accounting for conflict mass K under thermal/smoke occlusion.',
    'Zero-allocation C++23 inference kernel achieving < 0.20 ms p99 anomaly fusion with cryptographic HMAC-SHA256 alert attestation.',
  ],
  equations: [
    {
      label: 'Prandtl-Glauert Compressibility Scaling',
      formula: 'C_L(M_∞) = C_L0 / √(1 - M_∞²),   β(0.50) = 0.8660',
      description: 'Corrects blended-wing-body lift slope across subsonic cruise to Mach 0.50 dash.',
    },
    {
      label: 'Dempster-Shafer Orthogonal Sum',
      formula: 'm₁⊕₂(A) = (1 - K)⁻¹ · Σ_{B∩C=A} m₁(B)m₂(C),   K = Σ_{B∩C=∅} m₁(B)m₂(C)',
      description: 'Combines RGB and 8–14 µm LWIR belief masses while isolating cross-modal conflict K.',
    },
    {
      label: 'Gimbal Blur Suppression Constraint',
      formula: 'δ_px = (f_eff · ω_res · t_exp) / p_pitch ≤ 0.020 px',
      description: 'Residual smear across the 220-mm Maksutov-Cassegrain focal plane during 151.17°/s slew.',
    },
  ],
  telemetry: [
    { label: 'Cruise / Dash Regime', value: 'Mach 0.50' },
    { label: 'Reserve Dash Thrust', value: '16.5% (220 N)' },
    { label: 'Gimbal Slew / Blur', value: '151.17°/s • 0.020 px' },
    { label: 'p99 Edge Fusion', value: '< 0.20 ms (C++23)' },
  ],
  repoUrl: 'https://github.com/Sakura-hack01/AEGIS',
  liveUrl: 'https://sakura-hack01.github.io/AEGIS/',
  bibtex: `@article{dixit2026aegis,
  title={AEGIS: Subsonic Compressible Aerodynamics, Folded Catadioptric Millimeter Imaging, and Cross-Modal Dempster-Shafer Autonomy for Autonomous Aerial Surveillance},
  author={Dixit, Saket},
  year={2026},
  month={nov},
  note={Preprint, Lovely Professional University}
}`,
};

export const FILTER_CATEGORIES: ProjectCategory[] = [
  'All Work',
  'Scientific ML & AI',
  'Systems & Edge C++',
  'Data Engineering & Full-Stack',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'neural-flow-connectome',
    title: 'Neural-Flow Connectome',
    shortTitle: 'Neural-Flow Connectome',
    period: 'Sep 2026 – Nov 2026',
    domain: 'Scientific ML & Computational Neuroscience',
    categories: ['Scientific ML & AI', 'Systems & Edge C++'],
    telemetryTag: '0.045 MS STEP • 74.9% MSE DROP',
    description:
      'Models continuous-time brain-state trajectories across 68 Desikan-Killiany cortical regions using custom PyTorch RK4 and adaptive DOPRI5 Graph Neural ODE solvers over symmetric normalized Laplacians coupling DMN, Somatomotor, Visual, and FPN subnetworks. Under 40% observation missingness, continuous dynamics reduce reconstruction MSE by 74.9% from 0.235 (GRU) to 0.059. Generative Optimal Transport Conditional Flow Matching (OT-CFM) yields calibrated 95% Bayesian uncertainty intervals across irregular horizons. Exported via ONNX into a zero-allocation C++23 ring-buffer runtime averaging 45 µs per step alongside a 60-FPS Canvas simulator.',
    stack: ['PyTorch', 'Graph Neural ODEs', 'OT-CFM', 'C++23', 'ONNX', 'HTML5 Canvas'],
    actions: [
      {
        label: 'Live Simulator',
        kind: 'live',
        url: 'https://sakura-hack01.github.io/Neuro-Flow/',
      },
      {
        label: 'GitHub',
        kind: 'github',
        url: 'https://github.com/Sakura-hack01/Neuro-Flow',
      },
      {
        label: 'Inspect Lab',
        kind: 'lab',
      },
    ],
    interactiveMode: 'connectome',
    architectureStages: [
      {
        stage: '01 • Parcellation',
        component: '68-ROI Desikan-Killiany Graph',
        spec: 'Symmetric normalized Laplacian L_sym across DMN, SM, Visual & FPN',
      },
      {
        stage: '02 • Continuous Dynamics',
        component: 'PyTorch RK4 / DOPRI5 + OT-CFM',
        spec: 'Adjoint gradients & Optimal Transport vector field with 95% CI',
      },
      {
        stage: '03 • Graph Serialization',
        component: 'ONNX Runtime & Static Weight Layout',
        spec: 'Contiguous SIMD-aligned tensors eliminating dynamic heap allocs',
      },
      {
        stage: '04 • Edge Kernel',
        component: 'C++23 Ring-Buffer Core + Canvas UI',
        spec: '45-µs mean inference step • 60-FPS interactive trajectory projection',
      },
    ],
    metrics: [
      { label: '40% Missingness MSE', value: '0.059', context: 'vs. 0.235 GRU baseline (-74.9%)' },
      { label: 'C++23 Step Latency', value: '45 µs', context: '0.045 ms ring-buffer inference' },
      { label: 'Cortical Atlas Nodes', value: '68 ROIs', context: '4 coupled functional subnetworks' },
      { label: 'Uncertainty Calibration', value: '95% CI', context: 'OT-CFM Bayesian trajectory bands' },
    ],
    equations: [
      'dX(t)/dt = f_θ(X(t), L_sym, t),   L_sym = I - D^(-1/2) A D^(-1/2)',
      'u_t(x | x_0, x_1) = x_1 - x_0   (OT-CFM linear displacement interpolation)',
    ],
  },
  {
    id: 'aegis-05m',
    title: 'AEGIS-0.5M: Autonomous Surveillance UAV Digital Twin & Edge Kernel',
    shortTitle: 'AEGIS-0.5M Edge Kernel',
    period: 'Mar 2026 – Jun 2026',
    domain: 'Physics Simulation, Multi-Spectral Vision & Edge Systems',
    categories: ['Systems & Edge C++', 'Scientific ML & AI'],
    telemetryTag: '< 0.20 MS P99 • MACH 0.50',
    description:
      'Couples Mach 0.50 subsonic compressible aerodynamics for a 1.80-m blended-wing-body UAV with dual-aperture optics and deterministic onboard perception. Powered by a 220-N micro-turbine holding 16.5% reserve dash thrust under Prandtl-Glauert scaling, the payload pairs a 16-mm wide imager with a 220-mm folded Maksutov-Cassegrain telescope stabilized by a 151.17°/s direct-drive gimbal capping blur at 0.020 px. Cross-modal attention and Dempster-Shafer belief fusion combine 20-MP RGB with 8–14 µm LWIR frames inside a C++23 kernel (< 0.20 ms p99 latency) signed via HMAC-SHA256, deployed as an interactive GitHub Pages Digital Twin.',
    stack: [
      'C++23',
      'Dempster-Shafer Fusion',
      'Cross-Modal Attention',
      'Prandtl-Glauert Aero',
      'HMAC-SHA256',
    ],
    actions: [
      {
        label: 'Digital Twin',
        kind: 'live',
        url: 'https://sakura-hack01.github.io/AEGIS/',
      },
      {
        label: 'GitHub',
        kind: 'github',
        url: 'https://github.com/Sakura-hack01/AEGIS',
      },
      {
        label: 'Inspect Lab',
        kind: 'lab',
      },
    ],
    interactiveMode: 'aegis',
    architectureStages: [
      {
        stage: '01 • Aerodynamics',
        component: 'Prandtl-Glauert 1.80-m BWB Solver',
        spec: 'Mach 0.50 flight envelope • 220-N turbine • 16.5% reserve thrust',
      },
      {
        stage: '02 • Optics & Gimbal',
        component: '16-mm Wide + 220-mm Maksutov',
        spec: '2-axis direct-drive stabilization @ 151.17°/s • 0.020 px smear cap',
      },
      {
        stage: '03 • Multi-Spectral AI',
        component: 'RGB + 8–14 µm LWIR Attention + D-S',
        spec: 'Explicit belief/plausibility masses & conflict K mitigation',
      },
      {
        stage: '04 • Verified Edge',
        component: 'C++23 Kernel + HMAC-SHA256',
        spec: '< 0.20 ms p99 anomaly fusion & signed alert packets',
      },
    ],
    metrics: [
      { label: 'p99 Anomaly Fusion', value: '< 0.20 ms', context: 'Deterministic C++23 kernel' },
      { label: 'Gimbal Slew / Smear', value: '151.17°/s', context: '0.020 px residual blur cap' },
      { label: 'Aerodynamic Envelope', value: 'Mach 0.50', context: '16.5% reserve dash thrust' },
      { label: 'Spectral Bands', value: 'RGB + LWIR', context: '20-MP EO + 8–14 µm thermal' },
    ],
    equations: [
      'β = √(1 - M_∞²),   C_p,comp = C_p,0 / β   (Mach ≤ 0.50)',
      'Bel(A) = Σ_{B⊆A} m(B),   Pl(A) = Σ_{B∩A≠∅} m(B)',
    ],
  },
  {
    id: 'networked-performative-dynamics',
    title: 'Networked Performative Dynamics: Stateful Feedback & Causal Optimization',
    shortTitle: 'Performative Dynamics',
    period: 'Aug 2026 – Oct 2026',
    domain: 'ML Theory & Causal Inference',
    categories: ['Scientific ML & AI'],
    telemetryTag: '1,000-NODE SBM • CAUSAL LOOKAHEAD',
    description:
      'Extends performative prediction theory to stateful user preference habituation, echo-chamber bifurcations, and multi-platform duopoly competition across 1,000-node Stochastic Block Model and Watts-Strogatz network graphs. Systematically benchmarks Static ERM, Repeated Risk Minimization (L-BFGS RRM), and damped performative gradient updates across shifting non-stationary distribution maps. Introduces Causal Lookahead optimization pairing spectral graph Laplacian clustering with cluster-randomized zero-order gradient estimation to suppress network spillover interference alongside an interactive web lab.',
    stack: [
      'PyTorch',
      'Performative Prediction',
      'Stochastic Block Models',
      'Zero-Order Optimization',
    ],
    actions: [
      {
        label: 'Live Web Lab',
        kind: 'live',
        url: 'https://sakura-hack01.github.io/Network-perdormative-dynamics/',
      },
      {
        label: 'GitHub',
        kind: 'github',
        url: 'https://github.com/Sakura-hack01/Network-perdormative-dynamics',
      },
      {
        label: 'Inspect Lab',
        kind: 'lab',
      },
    ],
    interactiveMode: 'performative',
    architectureStages: [
      {
        stage: '01 • Graph Topology',
        component: '1,000-Node SBM & Watts-Strogatz',
        spec: 'Intra/inter-community contagion & stateful preference habituation',
      },
      {
        stage: '02 • Spectral Partition',
        component: 'Graph Laplacian Cluster Discovery',
        spec: 'Minimizes cross-cluster interference before treatment assignment',
      },
      {
        stage: '03 • Zero-Order Estimator',
        component: 'Cluster-Randomized Perturbation',
        spec: 'Unbiased lookahead gradient estimates under network spillover',
      },
      {
        stage: '04 • Equilibrium Solver',
        component: 'Causal Lookahead vs. RRM / ERM',
        spec: 'Outperforms myopic RRM under strong habituation & duopoly shift',
      },
    ],
    metrics: [
      { label: 'Graph Scale', value: '1,000 Nodes', context: 'SBM & Watts-Strogatz topologies' },
      { label: 'Baselines Benchmarked', value: '4 Solvers', context: 'ERM, L-BFGS RRM, Damped GD, Lookahead' },
      { label: 'Variance Control', value: 'Spectral', context: 'Cluster-randomized exposure design' },
      { label: 'Dynamics Modeled', value: 'Stateful', context: 'Habituation & duopoly competition' },
    ],
    equations: [
      'θ_{t+1} = argmin_θ E_{z ~ D(θ_t, s_t)} [ ℓ(θ; z) ],   s_{t+1} = γ s_t + (1-γ) h(θ_t, A)',
      '∇_PO L(θ) = ∇_1 E[ℓ] + (∂D/∂θ)ᵀ ∇_2 E[ℓ]   (Causal Lookahead gradient)',
    ],
  },
  {
    id: 'pragatigati-lakehouse',
    title: 'PragatiGati: Geospatial Infrastructure & Governance Lakehouse',
    shortTitle: 'PragatiGati Lakehouse',
    period: 'Oct 2026 – Nov 2026',
    domain: 'Cloud Data Engineering & Geospatial Analytics',
    categories: ['Data Engineering & Full-Stack'],
    telemetryTag: '780+ DISTRICTS • MEDALLION GOLD',
    description:
      'Unifies raw JSON, GeoJSON, and CSV civic agency feeds across five Databricks Bronze, Silver, and Gold schemas into a normalized Star Schema enforced by SHA-256 batch checksums, paired with real-time FastAPI WebSocket and SSE telemetry. Analytical Gold tables model monsoon rainfall-delay risk and run disparity heuristics flagging contractor front-loading whenever financial payout outpaces verified physical progress by over 15%. Served via a PyTest-verified Python REST API powering an interactive 780+ district geospatial governance dashboard tracking construction telemetry, drone/weather logs, and regional connectivity.',
    stack: ['Databricks', 'PySpark', 'Star Schema', 'FastAPI', 'GeoJSON', 'PyTest'],
    actions: [
      {
        label: 'Live Map UI',
        kind: 'live',
        url: 'https://sakura-hack01.github.io/Pragati-gati/dashboard/index.html',
      },
      {
        label: 'GitHub',
        kind: 'github',
        url: 'https://github.com/Sakura-hack01/Pragati-gati',
      },
      {
        label: 'Inspect Lab',
        kind: 'lab',
      },
    ],
    interactiveMode: 'pragatigati',
    architectureStages: [
      {
        stage: '01 • Bronze Ingestion',
        component: 'JSON, GeoJSON & CSV Agency Feeds',
        spec: 'Immutable landing zone with SHA-256 batch checksum lineage',
      },
      {
        stage: '02 • Silver Conformance',
        component: 'PySpark Schema & Geo Normalization',
        spec: '5 schemas harmonized • CRS validation & deduplication',
      },
      {
        stage: '03 • Gold Star Schema',
        component: 'Risk & Front-Loading Fact Tables',
        spec: 'Flags >15% payout-to-progress variance & monsoon delay indices',
      },
      {
        stage: '04 • Serving Layer',
        component: 'FastAPI + 780+ District GIS Map',
        spec: 'PyTest contract suite • Sub-second district drill-down queries',
      },
    ],
    metrics: [
      { label: 'District Coverage', value: '780+', context: 'Interactive GeoJSON governance map' },
      { label: 'Disparity Threshold', value: '> 15%', context: 'Payout vs. physical progress anomaly flag' },
      { label: 'Data Integrity', value: 'SHA-256', context: 'Batch checksums across 5 schemas' },
      { label: 'Lakehouse Pattern', value: '3-Tier', context: 'Bronze → Silver → Gold Star Schema' },
    ],
    equations: [
      'Δ_disparity = (Payout_% - Physical_Progress_%) > 0.15  ⇒  Audit Flag',
    ],
  },
  {
    id: 'materials-discovery-oqmd',
    title: 'Materials Discovery Framework: ML Pipeline & Active Learning (OQMD)',
    shortTitle: 'Materials Discovery OQMD',
    period: 'Dec 2025 – May 2026',
    domain: 'AI for Science & Bayesian Optimization',
    categories: ['Scientific ML & AI'],
    telemetryTag: '460K+ CRYSTALS • BOTORCH EI',
    description:
      'Explores the 460k+ entry CFID-OQMD crystal structure corpus to accelerate thermodynamic stability and electronic band-gap discovery without exhaustive density functional theory simulations. Combines Optuna-tuned XGBoost regressors and SHAP local attribution with five-model PyTorch UncertaintyNet heteroscedastic deep ensembles and Gaussian-process Bayesian Optimization (BoTorch and GPyTorch Expected Improvement). Deployed inside a closed-loop Flask active-learning pipeline and live GitHub Pages web platform featuring local sensitivity attribution, surrogate uncertainty bounds, and prioritized stoichiometry screening.',
    stack: ['XGBoost', 'BoTorch', 'GPyTorch', 'Optuna', 'SHAP', 'PyTorch', 'Flask'],
    actions: [
      {
        label: 'Live Platform',
        kind: 'live',
        url: 'https://sakura-hack01.github.io/Materials-Discovery/',
      },
      {
        label: 'GitHub',
        kind: 'github',
        url: 'https://github.com/Sakura-hack01/Materials-Discovery',
      },
      {
        label: 'Inspect Lab',
        kind: 'lab',
      },
    ],
    interactiveMode: 'materials',
    architectureStages: [
      {
        stage: '01 • Corpus Curation',
        component: '460k+ CFID-OQMD Descriptors',
        spec: 'Structural, chemical & radial charge-density embeddings',
      },
      {
        stage: '02 • Surrogate Ensemble',
        component: 'Optuna XGBoost + UncertaintyNet 5×',
        spec: 'Heteroscedastic epistemic/aleatoric uncertainty + SHAP attribution',
      },
      {
        stage: '03 • Acquisition Policy',
        component: 'BoTorch / GPyTorch Expected Improvement',
        spec: 'Balances exploitation of low formation energy & unexplored lattices',
      },
      {
        stage: '04 • Closed-Loop UI',
        component: 'Flask + Live GitHub Pages Portal',
        spec: 'Prioritizes candidate stoichiometries to slash DFT simulation cycles',
      },
    ],
    metrics: [
      { label: 'Dataset Scale', value: '460k+', context: 'CFID-OQMD inorganic crystal entries' },
      { label: 'Acquisition Function', value: 'GP-EI', context: 'BoTorch / GPyTorch Bayesian Optimization' },
      { label: 'Interpretability', value: 'SHAP', context: 'Per-atom & structural feature attributions' },
      { label: 'Uncertainty Model', value: 'UncertaintyNet', context: '5× PyTorch deep ensemble variance' },
    ],
    equations: [
      'EI(x) = E[ max(f_min - f(x), 0) ] = (f_min - μ(x))Φ(Z) + σ(x)φ(Z)',
    ],
  },
  {
    id: 'vigil-ai',
    title: 'Vigil AI: Real-Time Fraud & Anomaly MLOps Engine',
    shortTitle: 'Vigil AI',
    period: 'Dec 2025 – Apr 2026',
    domain: 'Real-Time Streaming & MLOps Observability',
    categories: ['Systems & Edge C++', 'Data Engineering & Full-Stack'],
    telemetryTag: '200+ TPS KAFKA • CUSUM DRIFT',
    description:
      'Production-grade streaming anomaly detection engine built to identify financial fraud, concept drift, and throughput bottlenecks in real time. Ingests high-velocity event streams at 200+ TPS over LZ4-compressed Kafka topics into a Flink-style sliding-window processor computing behavioral Z-scores, 1h/24h velocity ratios, geo-anomaly scores, and CUSUM drift statistics backed by a Redis feature store. Low-latency ensemble ML inference runs through C++/Python FastAPI and gRPC services, wired to Evidently AI drift auditing, Prometheus metrics, and Grafana dashboards inside a Docker deployment.',
    stack: ['C++', 'Kafka', 'FastAPI', 'gRPC', 'Redis', 'Evidently AI', 'Docker'],
    actions: [
      {
        label: 'GitHub',
        kind: 'github',
        url: 'https://github.com/Sakura-hack01/Vigil-AI',
      },
      {
        label: 'Inspect Lab',
        kind: 'lab',
      },
    ],
    interactiveMode: 'vigil',
    architectureStages: [
      {
        stage: '01 • Stream Ingest',
        component: 'Kafka (LZ4) Transaction Producer',
        spec: '200+ TPS multi-pattern event simulation with concept drift',
      },
      {
        stage: '02 • Stateful Features',
        component: 'Flink-Style Processor + Redis',
        spec: '1h/24h velocity, geo anomaly, Z-score & CUSUM drift checks',
      },
      {
        stage: '03 • Ensemble Serving',
        component: 'C++ / FastAPI + gRPC Inference',
        spec: 'Low-latency ensemble risk scoring across sliding feature windows',
      },
      {
        stage: '04 • MLOps Telemetry',
        component: 'Evidently AI + Prometheus + Grafana',
        spec: 'Automated data/concept drift alerts inside Dockerized runtime',
      },
    ],
    metrics: [
      { label: 'Stream Throughput', value: '200+ TPS', context: 'LZ4-compressed Kafka topics' },
      { label: 'Drift Detector', value: 'CUSUM', context: 'Evidently AI automated auditing' },
      { label: 'Inference Transport', value: 'gRPC / REST', context: 'C++ & FastAPI hybrid runtime' },
      { label: 'Feature Cache', value: 'Redis', context: 'Real-time 1h / 24h velocity store' },
    ],
    equations: [
      'S_t = max(0, S_{t-1} + (x_t - μ_0 - k))   (CUSUM online drift detector)',
    ],
  },
  {
    id: 'career-mind',
    title: 'Career Mind: Full-Stack AI Career Architect & Skill-Gap Platform',
    shortTitle: 'Career Mind',
    period: 'Jan 2026 – Jun 2026',
    domain: 'Full-Stack NLP & Competency Intelligence',
    categories: ['Data Engineering & Full-Stack'],
    telemetryTag: 'BERT + GEMINI AI • MERN + FASTAPI',
    description:
      'Full-stack AI career guidance and competency intelligence platform pairing a hybrid FastAPI ML service with a MERN microservice architecture. Combines BERT semantic resume-to-job-description scoring and a Random Forest career-track classifier with Google Gemini AI for 24/7 interactive mentorship, automated portfolio synthesis, and role-aligned resume generation. A Node.js, Express, and MongoDB backend handles JWT plus email-OTP authentication and persistent roadmap state, powering a responsive React 18 skill-gap dashboard visualizing competency deltas and milestone timelines across target engineering tracks.',
    stack: ['React 18', 'FastAPI', 'BERT', 'Random Forest', 'Node.js', 'MongoDB', 'Gemini AI'],
    actions: [
      {
        label: 'Live App',
        kind: 'live',
        url: 'https://carrer-mind.vercel.app',
      },
      {
        label: 'GitHub',
        kind: 'github',
        url: 'https://github.com/Sakura-hack01/CarrerMind',
      },
      {
        label: 'Inspect Lab',
        kind: 'lab',
      },
    ],
    interactiveMode: 'careermind',
    architectureStages: [
      {
        stage: '01 • Client Workspace',
        component: 'React 18 Skill-Gap & Roadmap UI',
        spec: 'Interactive competency breakdown, resume & portfolio builder',
      },
      {
        stage: '02 • Auth & State API',
        component: 'Node.js / Express + MongoDB',
        spec: 'JWT + email OTP verification, profile & milestone persistence',
      },
      {
        stage: '03 • Semantic Scorer',
        component: 'FastAPI BERT + Random Forest',
        spec: 'Dense cosine JD alignment & multi-feature career-track classifier',
      },
      {
        stage: '04 • Mentor Copilot',
        component: 'Google Gemini AI Orchestrator',
        spec: '24/7 context-aware interview prep & custom learning trajectories',
      },
    ],
    metrics: [
      { label: 'Semantic Matching', value: 'BERT', context: 'Dense resume-to-JD cosine scoring' },
      { label: 'Track Classifier', value: 'Random Forest', context: 'Calibrated engineering role mapping' },
      { label: 'AI Mentorship', value: 'Gemini AI', context: '24/7 roadmap & interview copilot' },
      { label: 'Application Stack', value: 'MERN + Py', context: 'React 18, Express, MongoDB & FastAPI' },
    ],
    equations: [
      'sim(r, j) = (E_BERT(r) · E_BERT(j)) / (||E_BERT(r)|| · ||E_BERT(j)||)',
    ],
  },
  {
    id: 'opti-cache',
    title: 'Opti-Cache: Predictive Bayesian Redis Prefetching Engine',
    shortTitle: 'Opti-Cache',
    period: 'Feb 2026 – May 2026',
    domain: 'ML-Driven Systems & Predictive Caching',
    categories: ['Systems & Edge C++', 'Scientific ML & AI', 'Data Engineering & Full-Stack'],
    telemetryTag: '-40% CACHE MISSES • GP-BO PREFETCH',
    description:
      'Intelligent predictive caching middleware engineered to eliminate cold-read latency spikes by pre-warming Redis before client database requests arrive. Trains BoTorch and GPyTorch Gaussian Process surrogate models on live user session trajectories to infer transition probabilities across document access graphs, proactively prefetching the top-3 predicted MongoDB records into Redis ahead of demand. Implemented across a multi-service Node.js API and Python Bayesian inference engine that adapts online to shifting traffic distributions, cutting cache misses by up to 40% while slashing average tail read latency.',
    stack: ['Redis', 'BoTorch', 'GPyTorch', 'Node.js', 'Python', 'MongoDB'],
    actions: [
      {
        label: 'GitHub',
        kind: 'github',
        url: 'https://github.com/Sakura-hack01/Opti-Cache',
      },
      {
        label: 'Inspect Lab',
        kind: 'lab',
      },
    ],
    interactiveMode: 'opticache',
    architectureStages: [
      {
        stage: '01 • Session Telemetry',
        component: 'Node.js Predictive Middleware',
        spec: 'Streams real-time endpoint & record access sequences',
      },
      {
        stage: '02 • GP Surrogate',
        component: 'BoTorch / GPyTorch Inference Engine',
        spec: 'Learns online transition likelihoods across user behavior patterns',
      },
      {
        stage: '03 • Pre-Warming',
        component: 'Top-3 Proactive Redis Loader',
        spec: 'Hydrates high-probability MongoDB records prior to client reads',
      },
      {
        stage: '04 • Hit Acceleration',
        component: 'Sub-Millisecond Memory Serving',
        spec: 'Up to 40% reduction in cache misses & smoother tail latency',
      },
    ],
    metrics: [
      { label: 'Cache Miss Reduction', value: 'Up to 40%', context: 'Via online GP session prediction' },
      { label: 'Prefetch Horizon', value: 'Top-3 Keys', context: 'Proactive Redis pre-warming policy' },
      { label: 'Surrogate Backend', value: 'BoTorch / GP', context: 'Continuous behavioral adaptation' },
      { label: 'Data Fabric', value: 'Redis + Mongo', context: 'Node.js API & Python ML sidecar' },
    ],
    equations: [
      'P(k_{t+1} | s_t) ~ GP(μ(s_t), κ(s_t, s_t\'))   ⇒   Prefetch Top-3 into Redis',
    ],
  },
];

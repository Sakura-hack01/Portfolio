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
  | 'vigil-careermind';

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
  kind: 'github' | 'simulator' | 'twin' | 'map' | 'architecture';
  url?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  period: string;
  domain: string;
  categories: Exclude<ProjectCategory, 'All Work'>[];
  featuredSpan: 'wide' | 'standard';
  telemetryTag: string;
  summary: string;
  highlights: string[];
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
  repoUrl: 'https://github.com/saketdixit06/aegis-0.5m',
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
    featuredSpan: 'wide',
    telemetryTag: '0.045 MS STEP • 74.9% MSE DROP',
    summary:
      'Continuous-time Graph Neural ODE and Optimal Transport Conditional Flow Matching engine across 68 Desikan-Killiany cortical regions, compiled to a deterministic C++23 sliding-window runtime.',
    highlights: [
      'Built custom PyTorch RK4 and adaptive DOPRI5 ODE solvers with autograd across 68 Desikan-Killiany cortical regions, cutting 40%-missingness MSE from 0.235 (GRU baseline) to 0.059 (74.9% reduction).',
      'Formulated Optimal Transport Conditional Flow Matching (OT-CFM) generative dynamics yielding calibrated 95% Bayesian confidence intervals over irregular sampling horizons.',
      'Constructed symmetric normalized Graph Laplacians coupling DMN, Somatomotor, Visual, and Frontoparietal (FPN) functional subnetworks.',
      'Exported graph dynamics to ONNX and engineered a zero-allocation C++23 sliding-window inference core achieving 45-µs (0.045 ms) mean step latency alongside a 60-FPS HTML5 Canvas cortical simulator.',
    ],
    stack: ['PyTorch', 'Graph Neural ODEs', 'OT-CFM', 'C++23', 'ONNX', 'HTML5 Canvas'],
    actions: [
      {
        label: 'GitHub',
        kind: 'github',
        url: 'https://github.com/saketdixit06/neural-flow-connectome',
      },
      {
        label: 'Live Simulator',
        kind: 'simulator',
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
    featuredSpan: 'wide',
    telemetryTag: '< 0.20 MS P99 • MACH 0.50',
    summary:
      'Physics-coupled Mach 0.50 blended-wing-body UAV simulation, folded catadioptric gimbal kinematics, and deterministic C++23 RGB + LWIR Dempster-Shafer onboard anomaly fusion.',
    highlights: [
      'Modeled Mach 0.50 subsonic compressible aerodynamics for a 1.80-m blended-wing-body UAV powered by a 220-N micro-turbine with 16.5% reserve dash thrust.',
      'Designed dual-branch gimbal kinematics combining 16-mm wide contextual optics and a 220-mm folded Maksutov-Cassegrain telescope (151.17°/s slew, 0.020 px blur suppression).',
      'Implemented cross-modal attention and Dempster-Shafer belief fusion over 20-MP RGB + 8–14 µm LWIR thermal imagery.',
      'Delivered deterministic C++23 edge inference (< 0.20 ms p99 latency) with HMAC-SHA256 cryptographic alert verification and an interactive Digital Twin.',
    ],
    stack: [
      'C++23',
      'Dempster-Shafer Fusion',
      'Cross-Modal Attention',
      'Prandtl-Glauert Aero',
      'HMAC-SHA256',
    ],
    actions: [
      {
        label: 'GitHub',
        kind: 'github',
        url: 'https://github.com/saketdixit06/aegis-0.5m',
      },
      {
        label: 'Digital Twin',
        kind: 'twin',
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
    featuredSpan: 'standard',
    telemetryTag: '1,000-NODE SBM • CAUSAL LOOKAHEAD',
    summary:
      'Extended performative prediction to stateful preference habituation and duopoly competition on 1,000-node network topologies with spectral cluster-randomized optimization.',
    highlights: [
      'Extended performative prediction theory to stateful user preference habituation and duopoly competition across 1,000-node Stochastic Block Model (SBM) and Watts-Strogatz graphs.',
      'Benchmarked Static ERM, Repeated Risk Minimization (L-BFGS RRM), and damped performative gradient updates across shifting distribution maps.',
      'Designed Causal Lookahead optimization pairing spectral graph clustering with cluster-randomized zero-order gradient estimates to eliminate network spillover bias.',
    ],
    stack: [
      'PyTorch',
      'Performative Prediction',
      'Stochastic Block Models',
      'Zero-Order Optimization',
    ],
    actions: [
      {
        label: 'GitHub',
        kind: 'github',
        url: 'https://github.com/saketdixit06/networked-performative-dynamics',
      },
      {
        label: 'Inspect Dynamics',
        kind: 'simulator',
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
    featuredSpan: 'standard',
    telemetryTag: '780+ DISTRICTS • MEDALLION GOLD',
    summary:
      'Production Databricks Medallion Lakehouse unifying heterogeneous civic infrastructure feeds into a verified Star Schema powering a 780+ district geospatial disparity explorer.',
    highlights: [
      'Unified raw JSON, GeoJSON, and CSV agency feeds across five Databricks Bronze, Silver, and Gold schemas into a normalized Star Schema enforced by SHA-256 batch checksums.',
      'Built rainfall-delay risk models and disparity heuristics flagging contractor front-loading (>15% financial payout vs. verified physical progress).',
      'Served Gold analytics tables via a PyTest-verified Python REST API powering an interactive 780+ district geospatial governance map UI.',
    ],
    stack: ['Databricks', 'PySpark', 'Star Schema', 'Python REST API', 'GeoJSON', 'PyTest'],
    actions: [
      {
        label: 'GitHub',
        kind: 'github',
        url: 'https://github.com/saketdixit06/pragatigati-lakehouse',
      },
      {
        label: 'Live Map UI',
        kind: 'map',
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
        component: 'Python REST API + 780+ District Map',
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
    featuredSpan: 'standard',
    telemetryTag: '460K+ CRYSTALS • BOTORCH EI',
    summary:
      'Active-learning screening framework across 460k+ CFID-OQMD crystal structures pairing Optuna-tuned XGBoost + SHAP with Gaussian-process Bayesian Optimization.',
    highlights: [
      'Curated and featurized the 460k-entry CFID-OQMD crystal structure dataset for high-throughput thermodynamic and electronic property screening.',
      'Trained Optuna-tuned XGBoost regressors with SHAP feature attribution for DFT formation energy and electronic band gap prediction.',
      'Applied Gaussian-process Bayesian Optimization (BoTorch/GPyTorch with Expected Improvement) and heteroscedastic deep ensembles inside a Flask active-learning loop to cut costly DFT labeling overhead.',
    ],
    stack: ['XGBoost', 'BoTorch', 'GPyTorch', 'Optuna', 'SHAP', 'PyTorch', 'Flask'],
    actions: [
      {
        label: 'GitHub',
        kind: 'github',
        url: 'https://github.com/saketdixit06/materials-discovery-oqmd',
      },
      {
        label: 'Active Learning Lab',
        kind: 'simulator',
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
        component: 'Optuna XGBoost + Deep Ensembles',
        spec: 'Heteroscedastic epistemic/aleatoric uncertainty + SHAP attribution',
      },
      {
        stage: '03 • Acquisition Policy',
        component: 'BoTorch / GPyTorch Expected Improvement',
        spec: 'Balances exploitation of low formation energy & unexplored lattices',
      },
      {
        stage: '04 • Closed-Loop UI',
        component: 'Flask Active-Learning Orchestrator',
        spec: 'Prioritizes candidate stoichiometries to slash DFT simulation cycles',
      },
    ],
    metrics: [
      { label: 'Dataset Scale', value: '460k+', context: 'CFID-OQMD inorganic crystal entries' },
      { label: 'Acquisition Function', value: 'GP-EI', context: 'BoTorch / GPyTorch Bayesian Optimization' },
      { label: 'Interpretability', value: 'SHAP', context: 'Per-atom & structural feature attributions' },
      { label: 'Uncertainty Model', value: 'Heteroscedastic', context: 'PyTorch deep ensemble variance' },
    ],
    equations: [
      'EI(x) = E[ max(f_min - f(x), 0) ] = (f_min - μ(x))Φ(Z) + σ(x)φ(Z)',
    ],
  },
  {
    id: 'vigil-careermind',
    title: 'Vigil AI & Career Mind (Distributed & Full-Stack AI Systems)',
    shortTitle: 'Vigil AI & Career Mind',
    period: 'Dec 2025 – Jun 2026',
    domain: 'Real-Time Streaming & Full-Stack NLP',
    categories: ['Data Engineering & Full-Stack', 'Systems & Edge C++'],
    featuredSpan: 'standard',
    telemetryTag: 'C++ STREAMING • BERT + FASTAPI',
    summary:
      'Dual production engineering suite uniting a C++/Python real-time operational anomaly stream (Vigil AI) with a hybrid BERT + Random Forest semantic matching engine (Career Mind).',
    highlights: [
      'Vigil AI: Engineered a real-time C++/Python event-stream anomaly detection pipeline identifying throughput bottlenecks and operational risks with live telemetry dashboards.',
      'Career Mind: Built a hybrid FastAPI service (BERT semantic resume-to-JD scoring paired with a Random Forest career-track classifier) integrated with a Node.js/Express/MongoDB microservice.',
      'Shipped a responsive React.js visual skill-gap dashboard surfacing actionable competency deltas and semantic alignment breakdowns.',
    ],
    stack: ['C++', 'FastAPI', 'BERT', 'React', 'Node.js', 'MongoDB', 'Random Forest'],
    actions: [
      {
        label: 'GitHub',
        kind: 'github',
        url: 'https://github.com/saketdixit06/vigil-ai-careermind',
      },
      {
        label: 'Inspect Pipelines',
        kind: 'architecture',
      },
    ],
    interactiveMode: 'vigil-careermind',
    architectureStages: [
      {
        stage: '01 • Stream Ingest',
        component: 'Vigil AI C++ Event Collector',
        spec: 'Low-overhead sliding telemetry window & bottleneck spike detector',
      },
      {
        stage: '02 • NLP Inference',
        component: 'FastAPI BERT + Random Forest',
        spec: 'Dense cosine JD alignment + calibrated role-track classification',
      },
      {
        stage: '03 • Data Microservice',
        component: 'Node.js / Express + MongoDB',
        spec: 'Session persistence, candidate profiles & skill ontology indexing',
      },
      {
        stage: '04 • Visual Analytics',
        component: 'React Telemetry & Skill-Gap UI',
        spec: 'Real-time operational alerts & interactive competency radar',
      },
    ],
    metrics: [
      { label: 'Stream Core', value: 'C++ / Py', context: 'Vigil AI real-time bottleneck detector' },
      { label: 'Semantic Scorer', value: 'BERT', context: 'Transformer embeddings via FastAPI' },
      { label: 'Track Classifier', value: 'Random Forest', context: 'Multi-feature role taxonomy' },
      { label: 'Persistence Stack', value: 'MERN + Py', context: 'Node.js, Express, MongoDB & React' },
    ],
    equations: [
      'sim(r, j) = (E_BERT(r) · E_BERT(j)) / (||E_BERT(r)|| · ||E_BERT(j)||)',
    ],
  },
];

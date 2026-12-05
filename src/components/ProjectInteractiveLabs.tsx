import { useMemo, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import type { InteractiveMode } from '../data/projects';

interface ProjectInteractiveLabsProps {
  mode: InteractiveMode;
}

export function ProjectInteractiveLabs({ mode }: ProjectInteractiveLabsProps) {
  switch (mode) {
    case 'connectome':
      return <ConnectomeSimulatorLab />;
    case 'aegis':
      return <AegisDigitalTwinLab />;
    case 'performative':
      return <PerformativeDynamicsLab />;
    case 'pragatigati':
      return <PragatiGatiMapLab />;
    case 'materials':
      return <MaterialsDiscoveryLab />;
    case 'vigil':
      return <VigilAiLab />;
    case 'careermind':
      return <CareerMindLab />;
    case 'opticache':
      return <OptiCacheLab />;
    default:
      return null;
  }
}

function ConnectomeSimulatorLab() {
  const [subnetwork, setSubnetwork] = useState<'DMN' | 'Somatomotor' | 'Visual' | 'FPN'>('DMN');
  const [solver, setSolver] = useState<'DOPRI5' | 'RK4' | 'OT-CFM'>('OT-CFM');
  const [missing40, setMissing40] = useState(true);

  const curveData = useMemo(() => {
    const seed =
      subnetwork === 'DMN' ? 0.4 : subnetwork === 'Somatomotor' ? 1.2 : subnetwork === 'Visual' ? 2.1 : 3.0;
    const solverScale = solver === 'OT-CFM' ? 1 : solver === 'DOPRI5' ? 0.94 : 0.88;
    const points: { t: number; ode: number; gru: number; upper: number; lower: number; masked: boolean }[] = [];

    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      const clean = Math.sin(t * Math.PI * 2.4 + seed) * 0.52 + Math.cos(t * Math.PI * 1.1 + seed * 0.5) * 0.28;
      const ode = clean * solverScale;
      const drift = missing40 ? Math.sin(t * 9 + seed) * 0.22 + (t > 0.4 ? 0.16 : 0) : Math.sin(t * 7) * 0.05;
      const gru = clean + drift;
      const band = solver === 'OT-CFM' ? (missing40 ? 0.16 : 0.09) : 0.12;
      const masked = missing40 && (i % 5 === 2 || i % 7 === 3);
      points.push({
        t,
        ode,
        gru,
        upper: ode + band,
        lower: ode - band,
        masked,
      });
    }
    return points;
  }, [subnetwork, solver, missing40]);

  const width = 560;
  const height = 210;
  const padX = 28;
  const padY = 20;

  const toX = (t: number) => padX + t * (width - padX * 2);
  const toY = (v: number) => height / 2 - v * 68;

  const odePath = curveData
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${toX(p.t).toFixed(1)} ${toY(p.ode).toFixed(1)}`)
    .join(' ');
  const gruPath = curveData
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${toX(p.t).toFixed(1)} ${toY(p.gru).toFixed(1)}`)
    .join(' ');
  const bandPath = [
    ...curveData.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${toX(p.t).toFixed(1)} ${toY(p.upper).toFixed(1)}`),
    ...curveData
      .slice()
      .reverse()
      .map((p) => `L ${toX(p.t).toFixed(1)} ${toY(p.lower).toFixed(1)}`),
    'Z',
  ].join(' ');

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {(['DMN', 'Somatomotor', 'Visual', 'FPN'] as const).map((net) => (
            <button
              key={net}
              type="button"
              onClick={() => setSubnetwork(net)}
              className={`font-mono-telemetry rounded-lg border px-2.5 py-1 text-[10px] transition-colors ${
                subnetwork === net
                  ? 'border-[var(--accent-cerulean)] bg-[rgba(56,189,248,0.14)] text-[var(--accent-cerulean)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-chip)] text-[var(--text-muted)]'
              }`}
            >
              {net}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(['OT-CFM', 'DOPRI5', 'RK4'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setSolver(mode)}
              className={`font-mono-telemetry rounded-lg border px-2.5 py-1 text-[10px] transition-colors ${
                solver === mode
                  ? 'border-[var(--accent-indigo)] bg-[rgba(129,140,248,0.16)] text-[var(--accent-indigo)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-chip)] text-[var(--text-muted)]'
              }`}
            >
              {mode}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setMissing40((prev) => !prev)}
            className={`font-mono-telemetry rounded-lg border px-2.5 py-1 text-[10px] transition-colors ${
              missing40
                ? 'border-[#10B981] bg-[rgba(16,185,129,0.14)] text-[#10B981]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-chip)] text-[var(--text-muted)]'
            }`}
          >
            {missing40 ? '40% Missingness: ON' : '40% Missingness: OFF'}
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-chip)] p-4">
        <svg viewBox={`0 0 ${width} ${height}`} className="h-48 w-full">
          <line x1={padX} y1={height / 2} x2={width - padX} y2={height / 2} stroke="var(--border-strong)" strokeDasharray="4 4" />
          <path d={bandPath} fill="rgba(56, 189, 248, 0.14)" />
          <path d={gruPath} fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="5 4" />
          <path d={odePath} fill="none" stroke="var(--accent-cerulean)" strokeWidth="2.4" />
          {curveData.map((p, idx) =>
            p.masked ? (
              <line
                key={idx}
                x1={toX(p.t)}
                y1={padY}
                x2={toX(p.t)}
                y2={height - padY}
                stroke="rgba(244, 63, 94, 0.25)"
                strokeWidth="1"
              />
            ) : (
              <circle
                key={idx}
                cx={toX(p.t)}
                cy={toY(p.ode)}
                r="2.4"
                fill="var(--accent-cyan)"
              />
            )
          )}
        </svg>

        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2">
            <span className="font-mono-telemetry text-[10px] text-[var(--text-muted)]">
              NEURAL-FLOW ({solver})
            </span>
            <p className="font-mono-code mt-0.5 text-sm font-semibold text-[#10B981]">
              {missing40 ? 'MSE 0.059' : 'MSE 0.021'}
            </p>
          </div>
          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2">
            <span className="font-mono-telemetry text-[10px] text-[var(--text-muted)]">
              DISCRETE GRU BASELINE
            </span>
            <p className="font-mono-code mt-0.5 text-sm font-semibold text-[var(--text-heading)]">
              {missing40 ? 'MSE 0.235' : 'MSE 0.074'}
            </p>
          </div>
          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2">
            <span className="font-mono-telemetry text-[10px] text-[var(--text-muted)]">
              C++23 RING-BUFFER STEP
            </span>
            <p className="font-mono-code mt-0.5 text-sm font-semibold text-[var(--accent-cerulean)]">
              45 µs (0.045 ms)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function AegisDigitalTwinLab() {
  const [mach, setMach] = useState(0.5);
  const [smokeOcclusion, setSmokeOcclusion] = useState(0.38);

  const beta = Math.sqrt(Math.max(0.01, 1 - mach * mach));
  const compressibilityLiftGain = (1 / beta).toFixed(4);
  const reserveThrustPct = Math.max(8.5, 42 - mach * 51).toFixed(1);

  const mRgbTarget = Math.max(0.18, 0.86 * (1 - smokeOcclusion * 0.72));
  const mRgbClutter = 1 - mRgbTarget;
  const mLwirTarget = 0.84;
  const mLwirClutter = 1 - mLwirTarget;

  const conflictK = mRgbTarget * mLwirClutter + mRgbClutter * mLwirTarget;
  const fusedBelief = (mRgbTarget * mLwirTarget) / Math.max(0.05, 1 - conflictK);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-chip)] p-4">
          <div className="flex items-center justify-between">
            <label htmlFor="mach-slider" className="font-mono-telemetry text-[11px] text-[var(--accent-cerulean)]">
              FLIGHT MACH REGIME
            </label>
            <span className="font-mono-code text-xs font-semibold text-[var(--text-heading)]">
              M = {mach.toFixed(2)}
            </span>
          </div>
          <input
            id="mach-slider"
            type="range"
            min="0.20"
            max="0.50"
            step="0.01"
            value={mach}
            onChange={(e) => setMach(parseFloat(e.target.value))}
            className="mt-3 w-full accent-[#0EA5E9]"
          />
          <div className="mt-3 space-y-1.5 text-xs">
            <div className="flex justify-between">
              <span className="text-[var(--text-muted)]">Prandtl-Glauert β</span>
              <span className="font-mono-code text-[var(--text-heading)]">{beta.toFixed(4)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--text-muted)]">Lift Slope Multiplier (1/β)</span>
              <span className="font-mono-code text-[var(--accent-cerulean)]">{compressibilityLiftGain}×</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--text-muted)]">220-N Turbine Reserve Thrust</span>
              <span className="font-mono-code text-[#10B981]">{reserveThrustPct}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--text-muted)]">2-Axis Gimbal Smear (151.17°/s)</span>
              <span className="font-mono-code text-[var(--text-heading)]">0.020 px</span>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-chip)] p-4">
          <div className="flex items-center justify-between">
            <label htmlFor="smoke-slider" className="font-mono-telemetry text-[11px] text-[var(--accent-cyan)]">
              ATMOSPHERIC / RGB OCCLUSION
            </label>
            <span className="font-mono-code text-xs font-semibold text-[var(--text-heading)]">
              {(smokeOcclusion * 100).toFixed(0)}%
            </span>
          </div>
          <input
            id="smoke-slider"
            type="range"
            min="0.05"
            max="0.90"
            step="0.01"
            value={smokeOcclusion}
            onChange={(e) => setSmokeOcclusion(parseFloat(e.target.value))}
            className="mt-3 w-full accent-[#2DD4BF]"
          />
          <div className="mt-3 space-y-2 text-xs">
            <div>
              <div className="flex justify-between">
                <span className="text-[var(--text-muted)]">20-MP RGB Mass</span>
                <span className="font-mono-code">{(mRgbTarget * 100).toFixed(1)}%</span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[var(--bg-surface)]">
                <div className="h-full bg-[var(--accent-cerulean)]" style={{ width: `${mRgbTarget * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between">
                <span className="text-[var(--text-muted)]">8–14 µm LWIR Mass</span>
                <span className="font-mono-code">{(mLwirTarget * 100).toFixed(1)}%</span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[var(--bg-surface)]">
                <div className="h-full bg-[var(--accent-indigo)]" style={{ width: `${mLwirTarget * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between">
                <span className="text-[#10B981]">Dempster-Shafer Fused Belief</span>
                <span className="font-mono-code font-semibold text-[#10B981]">
                  {(fusedBelief * 100).toFixed(1)}% (K={conflictK.toFixed(2)})
                </span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[var(--bg-surface)]">
                <div className="h-full bg-[#10B981]" style={{ width: `${fusedBelief * 100}%` }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[rgba(16,185,129,0.28)] bg-[rgba(16,185,129,0.08)] px-4 py-2.5 text-xs">
        <span className="inline-flex items-center gap-2 font-medium text-[var(--text-heading)]">
          <ShieldCheck className="h-4 w-4 text-[#10B981]" />
          C++23 Edge Kernel Verified • p99 Fusion Latency: &lt; 0.20 ms
        </span>
        <span className="font-mono-code text-[11px] text-[#10B981]">
          HMAC-SHA256: 9f4e2a...c81d
        </span>
      </div>
    </div>
  );
}

function PerformativeDynamicsLab() {
  const [habituation, setHabituation] = useState(0.65);

  const series = useMemo(() => {
    const steps = 16;
    const rows: { step: number; erm: number; rrm: number; lookahead: number }[] = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const erm = 0.72 + habituation * 0.18 * (1 - Math.exp(-3 * t));
      const rrm = 0.72 * Math.exp(-2.1 * t) + 0.28 + habituation * 0.14 * Math.sin(t * 9);
      const lookahead = 0.72 * Math.exp(-3.4 * t) + 0.14 + habituation * 0.03;
      rows.push({ step: i, erm, rrm, lookahead });
    }
    return rows;
  }, [habituation]);

  const w = 540;
  const h = 180;
  const px = 24;
  const toX = (s: number) => px + (s / 16) * (w - px * 2);
  const toY = (v: number) => h - 20 - v * 130;

  const mkPath = (pick: (r: (typeof series)[number]) => number) =>
    series.map((r, i) => `${i === 0 ? 'M' : 'L'} ${toX(r.step).toFixed(1)} ${toY(pick(r)).toFixed(1)}`).join(' ');

  return (
    <div className="space-y-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-chip)] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono-telemetry text-[11px] text-[var(--accent-cerulean)]">
          1,000-NODE SBM HABITUATION STRENGTH (γ)
        </span>
        <div className="flex items-center gap-3">
          <input
            type="range"
            min="0.10"
            max="0.95"
            step="0.05"
            value={habituation}
            onChange={(e) => setHabituation(parseFloat(e.target.value))}
            className="accent-[#818CF8]"
          />
          <span className="font-mono-code text-xs font-semibold text-[var(--text-heading)]">
            γ = {habituation.toFixed(2)}
          </span>
        </div>
      </div>

      <svg viewBox={`0 0 ${w} ${h}`} className="h-44 w-full">
        <path d={mkPath((r) => r.erm)} fill="none" stroke="#94a3b8" strokeWidth="1.6" strokeDasharray="4 4" />
        <path d={mkPath((r) => r.rrm)} fill="none" stroke="var(--accent-indigo)" strokeWidth="2" />
        <path d={mkPath((r) => r.lookahead)} fill="none" stroke="#10B981" strokeWidth="2.5" />
      </svg>

      <div className="flex flex-wrap gap-4 text-xs">
        <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
          <span className="h-2 w-4 bg-[#94a3b8]" /> Static ERM
        </span>
        <span className="inline-flex items-center gap-1.5 text-[var(--accent-indigo)]">
          <span className="h-2 w-4 bg-[var(--accent-indigo)]" /> L-BFGS RRM (oscillates under high γ)
        </span>
        <span className="inline-flex items-center gap-1.5 text-[#10B981]">
          <span className="h-2 w-4 bg-[#10B981]" /> Causal Lookahead (Cluster-Randomized)
        </span>
      </div>
    </div>
  );
}

const SAMPLE_DISTRICTS = [
  { name: 'Kapurthala Corridor', payout: 78, progress: 58, rainRisk: 'High', status: 'Flagged (>15%)' },
  { name: 'Jalandhar Smart Grid', payout: 62, progress: 60, rainRisk: 'Low', status: 'Nominal' },
  { name: 'Patna Basin Arterial', payout: 84, progress: 61, rainRisk: 'Severe', status: 'Flagged (>15%)' },
  { name: 'Kangra Valley Link', payout: 49, progress: 47, rainRisk: 'Moderate', status: 'Nominal' },
];

function PragatiGatiMapLab() {
  const [flaggedOnly, setFlaggedOnly] = useState(false);
  const rows = flaggedOnly
    ? SAMPLE_DISTRICTS.filter((d) => d.payout - d.progress > 15)
    : SAMPLE_DISTRICTS;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono-telemetry text-[11px] text-[var(--accent-cerulean)]">
          GOLD STAR SCHEMA DISPARITY MONITOR (780+ DISTRICTS)
        </span>
        <button
          type="button"
          onClick={() => setFlaggedOnly((prev) => !prev)}
          className={`font-mono-telemetry rounded-lg border px-3 py-1 text-[10px] ${
            flaggedOnly
              ? 'border-[#10B981] bg-[rgba(16,185,129,0.14)] text-[#10B981]'
              : 'border-[var(--border-hairline)] bg-[var(--bg-chip)] text-[var(--text-muted)]'
          }`}
        >
          {flaggedOnly ? 'Showing Front-Loaded (>15%)' : 'Filter Front-Loaded (>15%)'}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {rows.map((d) => {
          const delta = d.payout - d.progress;
          const isAlert = delta > 15;
          return (
            <div
              key={d.name}
              className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-chip)] p-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[var(--text-heading)]">{d.name}</span>
                <span
                  className={`font-mono-telemetry rounded-full px-2 py-0.5 text-[10px] ${
                    isAlert
                      ? 'bg-[rgba(244,63,94,0.14)] text-rose-400'
                      : 'bg-[rgba(16,185,129,0.14)] text-[#10B981]'
                  }`}
                >
                  Δ +{delta}%
                </span>
              </div>
              <div className="mt-2 space-y-1 text-[11px] text-[var(--text-muted)]">
                <div className="flex justify-between">
                  <span>Financial Payout vs Physical</span>
                  <span className="font-mono-code text-[var(--text-heading)]">
                    {d.payout}% / {d.progress}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Rainfall Delay Risk</span>
                  <span className="font-mono-code text-[var(--accent-cerulean)]">{d.rainRisk}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const CRYSTAL_CANDIDATES = [
  { formula: 'Li₂FeSiO₄', ef: '-2.84 eV/at', gap: '3.12 eV', ei: 0.91, unc: 0.14 },
  { formula: 'Na₃V₂(PO₄)₃', ef: '-3.11 eV/at', gap: '2.48 eV', ei: 0.87, unc: 0.18 },
  { formula: 'Cs₂AgBiBr₆', ef: '-1.92 eV/at', gap: '1.95 eV', ei: 0.79, unc: 0.24 },
];

function MaterialsDiscoveryLab() {
  const [policy, setPolicy] = useState<'EI' | 'Uncertainty'>('EI');
  const sorted = [...CRYSTAL_CANDIDATES].sort((a, b) =>
    policy === 'EI' ? b.ei - a.ei : b.unc - a.unc
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono-telemetry text-[11px] text-[var(--accent-cerulean)]">
          CFID-OQMD (460K+) ACTIVE-LEARNING ACQUISITION
        </span>
        <div className="flex gap-1.5">
          {(['EI', 'Uncertainty'] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPolicy(p)}
              className={`font-mono-telemetry rounded-lg border px-2.5 py-1 text-[10px] ${
                policy === p
                  ? 'border-[var(--accent-cerulean)] bg-[rgba(56,189,248,0.14)] text-[var(--accent-cerulean)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-chip)] text-[var(--text-muted)]'
              }`}
            >
              Rank by {p === 'EI' ? 'BoTorch EI' : 'UncertaintyNet σ'}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        {sorted.map((c) => (
          <div
            key={c.formula}
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-chip)] px-4 py-3 text-xs"
          >
            <div>
              <span className="font-mono-code font-semibold text-[var(--text-heading)]">
                {c.formula}
              </span>
              <span className="ml-3 text-[var(--text-muted)]">
                ΔH_f: {c.ef} • E_g: {c.gap}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono-code text-[var(--accent-cerulean)]">EI {c.ei.toFixed(2)}</span>
              <span className="font-mono-code text-[#10B981]">σ {c.unc.toFixed(2)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function VigilAiLab() {
  const [driftScore, setDriftScore] = useState(0.22);
  const cusumAlert = driftScore >= 0.45;

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-chip)] p-4">
        <div className="flex items-center justify-between">
          <label htmlFor="drift-slider" className="font-mono-telemetry text-[11px] text-[var(--accent-cerulean)]">
            SIMULATED CONCEPT DRIFT INTENSITY
          </label>
          <span className="font-mono-code text-xs font-semibold text-[var(--text-heading)]">
            δ = {driftScore.toFixed(2)}
          </span>
        </div>
        <input
          id="drift-slider"
          type="range"
          min="0.05"
          max="0.90"
          step="0.05"
          value={driftScore}
          onChange={(e) => setDriftScore(parseFloat(e.target.value))}
          className="mt-3 w-full accent-[#10B981]"
        />
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-chip)] p-3.5">
          <span className="font-mono-telemetry text-[10px] text-[var(--text-muted)]">
            KAFKA INGESTION
          </span>
          <p className="font-mono-code mt-1 text-sm font-semibold text-[#10B981]">200+ TPS (LZ4)</p>
        </div>
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-chip)] p-3.5">
          <span className="font-mono-telemetry text-[10px] text-[var(--text-muted)]">
            CUSUM / EVIDENTLY
          </span>
          <p
            className={`font-mono-code mt-1 text-sm font-semibold ${
              cusumAlert ? 'text-rose-400' : 'text-[var(--accent-cerulean)]'
            }`}
          >
            {cusumAlert ? 'Drift Triggered' : 'Nominal Window'}
          </p>
        </div>
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-chip)] p-3.5">
          <span className="font-mono-telemetry text-[10px] text-[var(--text-muted)]">
            SERVING LAYER
          </span>
          <p className="font-mono-code mt-1 text-sm font-semibold text-[var(--text-heading)]">
            gRPC + FastAPI
          </p>
        </div>
      </div>
    </div>
  );
}

const TRACK_PRESETS = [
  { track: 'Systems & Edge AI Engineer', bert: '0.93', rf: '96%', delta: 'CUDA / SIMD Profiling' },
  { track: 'Scientific ML Researcher', bert: '0.91', rf: '94%', delta: 'Bayesian Quadrature' },
  { track: 'Cloud Lakehouse Architect', bert: '0.89', rf: '92%', delta: 'Delta Lake CDC' },
];

function CareerMindLab() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = TRACK_PRESETS[selectedIdx];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {TRACK_PRESETS.map((preset, idx) => (
          <button
            key={preset.track}
            type="button"
            onClick={() => setSelectedIdx(idx)}
            className={`font-mono-telemetry rounded-lg border px-2.5 py-1 text-[10px] ${
              selectedIdx === idx
                ? 'border-[var(--accent-indigo)] bg-[rgba(129,140,248,0.16)] text-[var(--accent-indigo)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-chip)] text-[var(--text-muted)]'
            }`}
          >
            {preset.track}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-chip)] p-3.5">
          <span className="font-mono-telemetry text-[10px] text-[var(--text-muted)]">
            BERT COSINE ALIGNMENT
          </span>
          <p className="font-mono-code mt-1 text-sm font-semibold text-[var(--accent-indigo)]">
            {current.bert}
          </p>
        </div>
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-chip)] p-3.5">
          <span className="font-mono-telemetry text-[10px] text-[var(--text-muted)]">
            RANDOM FOREST CONFIDENCE
          </span>
          <p className="font-mono-code mt-1 text-sm font-semibold text-[#10B981]">{current.rf}</p>
        </div>
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-chip)] p-3.5">
          <span className="font-mono-telemetry text-[10px] text-[var(--text-muted)]">
            TOP SKILL DELTA
          </span>
          <p className="font-mono-code mt-1 text-sm font-semibold text-[var(--text-heading)]">
            {current.delta}
          </p>
        </div>
      </div>
    </div>
  );
}

function OptiCacheLab() {
  const [prefetchEnabled, setPrefetchEnabled] = useState(true);
  const [sessionRegularity, setSessionRegularity] = useState(0.75);

  const baselineHitRate = 52 + sessionRegularity * 10;
  const missReduction = prefetchEnabled ? Math.round(22 + sessionRegularity * 18) : 0;
  const effectiveHitRate = Math.min(96, baselineHitRate + (100 - baselineHitRate) * (missReduction / 100));
  const avgLatencyMs = prefetchEnabled ? (18.4 - sessionRegularity * 11.2).toFixed(1) : '24.8';

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-chip)] p-4">
        <div className="flex-1 min-w-[200px]">
          <div className="flex items-center justify-between">
            <label htmlFor="session-slider" className="font-mono-telemetry text-[11px] text-[var(--accent-cyan)]">
              SESSION TRANSITION PREDICTABILITY
            </label>
            <span className="font-mono-code text-xs font-semibold text-[var(--text-heading)]">
              {(sessionRegularity * 100).toFixed(0)}%
            </span>
          </div>
          <input
            id="session-slider"
            type="range"
            min="0.20"
            max="1.00"
            step="0.05"
            value={sessionRegularity}
            onChange={(e) => setSessionRegularity(parseFloat(e.target.value))}
            className="mt-2.5 w-full accent-[#2DD4BF]"
          />
        </div>

        <button
          type="button"
          onClick={() => setPrefetchEnabled((prev) => !prev)}
          className={`font-mono-telemetry rounded-lg border px-3 py-1.5 text-[10px] ${
            prefetchEnabled
              ? 'border-[#10B981] bg-[rgba(16,185,129,0.14)] text-[#10B981]'
              : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-muted)]'
          }`}
        >
          {prefetchEnabled ? 'GP Top-3 Prefetch: ON' : 'Standard LRU Only'}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-chip)] p-3.5">
          <span className="font-mono-telemetry text-[10px] text-[var(--text-muted)]">
            REDIS HIT RATE
          </span>
          <p className="font-mono-code mt-1 text-sm font-semibold text-[#10B981]">
            {effectiveHitRate.toFixed(1)}%
          </p>
        </div>
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-chip)] p-3.5">
          <span className="font-mono-telemetry text-[10px] text-[var(--text-muted)]">
            CACHE MISS REDUCTION
          </span>
          <p className="font-mono-code mt-1 text-sm font-semibold text-[var(--accent-cerulean)]">
            -{missReduction}%
          </p>
        </div>
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-chip)] p-3.5">
          <span className="font-mono-telemetry text-[10px] text-[var(--text-muted)]">
            MEAN READ LATENCY
          </span>
          <p className="font-mono-code mt-1 text-sm font-semibold text-[var(--text-heading)]">
            {avgLatencyMs} ms
          </p>
        </div>
      </div>
    </div>
  );
}

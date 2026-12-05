import { BrainCircuit, Cpu, Database, Layers } from 'lucide-react';
import { TECHNICAL_PILLARS, type TechnicalPillar } from '../data/skillsAndTimeline';
import { AmbientCard } from './AmbientCard';

const ACCENT_MAP: Record<TechnicalPillar['accent'], string> = {
  cerulean: 'var(--accent-cerulean)',
  emerald: 'var(--accent-emerald)',
  indigo: 'var(--accent-indigo)',
  cyan: 'var(--accent-cyan)',
};

function getPillarIcon(id: string, color: string) {
  switch (id) {
    case 'scientific-ml':
      return <BrainCircuit className="h-4 w-4 shrink-0" style={{ color }} />;
    case 'systems-edge':
      return <Cpu className="h-4 w-4 shrink-0" style={{ color }} />;
    case 'data-cloud':
      return <Database className="h-4 w-4 shrink-0" style={{ color }} />;
    case 'fullstack-vision':
    default:
      return <Layers className="h-4 w-4 shrink-0" style={{ color }} />;
  }
}

export function TechnicalMatrixSection() {
  return (
    <section
      id="architecture"
      className="relative border-t border-[var(--border-hairline)] py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/4 h-[420px] w-[480px] -translate-y-1/2 rounded-full blur-[150px]"
        style={{ background: 'var(--accent-cyan)', opacity: 0.1 }}
      />

      <div className="relative z-10 mx-auto max-w-[1100px] px-4 sm:px-6">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono-telemetry text-[11px] text-[var(--accent-cerulean)]">
              03 // ARCHITECTURE &amp; CAPABILITY MATRIX
            </p>
            <h2 className="font-display mt-2 text-3xl font-normal tracking-[-0.03em] text-[var(--text-heading)] sm:text-4xl">
              Four-Pillar{' '}
              <span className="font-editorial italic text-[var(--accent-cerulean)]">
                Technical
              </span>{' '}
              Stack
            </h2>
          </div>
          <p className="max-w-md text-[14px] leading-relaxed text-[var(--text-muted)]">
            Spanning continuous-time mathematical modeling, zero-allocation C++23 kernels,
            cloud medallion lakehouses, and multi-spectral simulation.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {TECHNICAL_PILLARS.map((pillar, idx) => {
            const accent = ACCENT_MAP[pillar.accent];
            return (
              <AmbientCard key={pillar.id} delay={idx * 0.05} className="p-6 sm:p-7">
                <div className="flex items-start justify-between gap-3 border-b border-[var(--border-hairline)] pb-5">
                  <div>
                    <p className="font-mono-telemetry text-[10px]" style={{ color: accent }}>
                      {pillar.code}
                    </p>
                    <h3 className="font-display mt-2 text-xl font-medium text-[var(--text-heading)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                      {pillar.subtitle}
                    </p>
                  </div>
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-pill)]">
                    {getPillarIcon(pillar.id, accent)}
                  </div>
                </div>

                <div className="mt-4 divide-y divide-[var(--border-hairline)]">
                  {pillar.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex flex-col justify-between gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:gap-4"
                    >
                      <span className="font-mono-code shrink-0 text-xs font-medium text-[var(--text-heading)]">
                        {item.name}
                      </span>
                      <span className="text-xs text-[var(--text-muted)] sm:text-right">
                        {item.detail}
                      </span>
                    </div>
                  ))}
                </div>
              </AmbientCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

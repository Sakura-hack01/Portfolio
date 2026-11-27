import { TECHNICAL_PILLARS, type TechnicalPillar } from '../data/skillsAndTimeline';
import { AmbientCard } from './AmbientCard';

const ACCENT_MAP: Record<TechnicalPillar['accent'], string> = {
  cerulean: 'var(--accent-cerulean)',
  emerald: 'var(--accent-emerald)',
  indigo: 'var(--accent-indigo)',
  cyan: 'var(--accent-cyan)',
};

export function TechnicalMatrixSection() {
  return (
    <section
      id="architecture"
      className="relative border-t border-[var(--border-hairline)] py-16 sm:py-22"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/4 h-[360px] w-[420px] -translate-y-1/2 rounded-full blur-[130px]"
        style={{ background: 'var(--accent-cyan)', opacity: 0.1 }}
      />

      <div className="relative z-10 mx-auto max-w-[1100px] px-4 sm:px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono-telemetry text-[var(--accent-cerulean)]">
              03 // ARCHITECTURE &amp; CAPABILITY MATRIX
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold text-[var(--text-heading)] sm:text-3xl">
              Four-Pillar Technical Stack
            </h2>
          </div>
          <p className="max-w-md text-sm text-[var(--text-muted)]">
            Spanning continuous-time mathematical modeling, zero-allocation C++23 kernels,
            cloud medallion lakehouses, and interactive multi-spectral simulation.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {TECHNICAL_PILLARS.map((pillar, idx) => {
            const accent = ACCENT_MAP[pillar.accent];
            return (
              <AmbientCard key={pillar.id} delay={idx * 0.05} className="p-6">
                <div className="flex items-start justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
                  <div>
                    <p className="font-mono-telemetry text-[11px]" style={{ color: accent }}>
                      {pillar.code}
                    </p>
                    <h3 className="font-display mt-1.5 text-lg font-bold text-[var(--text-heading)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-xs text-[var(--text-muted)]">{pillar.subtitle}</p>
                  </div>
                  <span
                    className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: accent, boxShadow: `0 0 12px ${accent}` }}
                  />
                </div>

                <div className="mt-4 divide-y divide-[var(--border-hairline)]">
                  {pillar.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex flex-col justify-between gap-1 py-2.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:gap-4"
                    >
                      <span className="font-mono-code shrink-0 text-xs font-semibold text-[var(--text-heading)]">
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

import { BrainCircuit, Code2, Cpu, Database, Layers } from 'lucide-react';
import type { RoleTrackId } from '../data/profile';
import {
  LANGUAGE_STRIP,
  TECHNICAL_PILLARS,
  type TechnicalPillar,
} from '../data/skillsAndTimeline';
import { AmbientCard } from './AmbientCard';
import { TechIcon } from './TechIcon';

interface TechnicalMatrixSectionProps {
  activeRole: RoleTrackId;
}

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
    case 'systems-devops':
      return <Cpu className="h-4 w-4 shrink-0" style={{ color }} />;
    case 'data-analytics':
      return <Database className="h-4 w-4 shrink-0" style={{ color }} />;
    case 'fullstack-vision':
    default:
      return <Layers className="h-4 w-4 shrink-0" style={{ color }} />;
  }
}

export function TechnicalMatrixSection({ activeRole }: TechnicalMatrixSectionProps) {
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
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono-telemetry text-[11px] text-[var(--accent-cerulean)]">
              03 // ARCHITECTURE &amp; CAPABILITY MATRIX
            </p>
            <h2 className="font-display mt-2 text-3xl font-normal tracking-[-0.03em] text-[var(--text-heading)] sm:text-4xl">
              Languages &amp;{' '}
              <span className="font-editorial italic text-[var(--accent-cerulean)]">
                Technical
              </span>{' '}
              Stack
            </h2>
          </div>
          <p className="max-w-md text-[14px] leading-relaxed text-[var(--text-muted)]">
            Icon-indexed engineering matrix across Research, AI/ML Engineering, Full-Stack,
            DevOps &amp; Cloud, and Data Science / Analytics.
          </p>
        </div>

        <AmbientCard className="mb-6 p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-2">
            <Code2 className="h-4 w-4 text-[var(--accent-cerulean)]" />
            <span className="font-mono-telemetry text-[10px] text-[var(--text-muted)]">
              CORE PROGRAMMING LANGUAGES
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
            {LANGUAGE_STRIP.map((lang) => (
              <div
                key={lang.name}
                className="flex items-center gap-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-chip)] px-3 py-2.5 transition-colors hover:border-[var(--border-strong)]"
              >
                <TechIcon name={lang.name} className="h-5 w-5 shrink-0" />
                <div className="min-w-0">
                  <p className="font-mono-code truncate text-xs font-medium text-[var(--text-heading)]">
                    {lang.name}
                  </p>
                  <p className="truncate text-[10px] text-[var(--text-muted)]">{lang.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </AmbientCard>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {TECHNICAL_PILLARS.map((pillar, idx) => {
            const accent = ACCENT_MAP[pillar.accent];
            const isHighlighted = activeRole === 'all' || pillar.roles.includes(activeRole);
            return (
              <AmbientCard
                key={pillar.id}
                delay={idx * 0.05}
                className={`p-6 sm:p-7 transition-opacity duration-300 ${
                  isHighlighted ? 'opacity-100' : 'opacity-45'
                }`}
              >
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

                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {pillar.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-start gap-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-chip)] px-3 py-2.5 transition-colors hover:border-[var(--border-strong)]"
                    >
                      <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
                        <TechIcon name={item.name} className="h-3.5 w-3.5" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-mono-code truncate text-xs font-medium text-[var(--text-heading)]">
                          {item.name}
                        </p>
                        <p className="mt-0.5 line-clamp-1 text-[11px] text-[var(--text-muted)]">
                          {item.detail}
                        </p>
                      </div>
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

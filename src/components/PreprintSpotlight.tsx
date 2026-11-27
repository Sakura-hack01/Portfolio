import { ArrowUpRight, BookOpen, Cpu, Github } from 'lucide-react';
import { PREPRINT_AEGIS } from '../data/projects';
import { AmbientCard } from './AmbientCard';

interface PreprintSpotlightProps {
  onReadPreprint: () => void;
  onOpenDigitalTwin: () => void;
}

export function PreprintSpotlight({
  onReadPreprint,
  onOpenDigitalTwin,
}: PreprintSpotlightProps) {
  return (
    <section id="research" className="relative py-16 sm:py-22">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-1/2 h-[380px] w-[720px] -translate-x-1/2 rounded-full blur-[120px]"
        style={{ background: 'var(--accent-indigo)', opacity: 0.12 }}
      />

      <div className="relative z-10 mx-auto max-w-[1100px] px-4 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono-telemetry text-[var(--accent-cerulean)]">
              01 // FEATURED PUBLICATION SPOTLIGHT
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold text-[var(--text-heading)] sm:text-3xl">
              Research &amp; Preprints
            </h2>
          </div>
          <span className="font-mono-telemetry rounded-full border border-[var(--border-hairline)] bg-[var(--bg-chip)] px-3 py-1 text-[var(--text-muted)]">
            Physics-Informed Autonomy • Edge Systems
          </span>
        </div>

        <AmbientCard className="p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono-telemetry inline-flex items-center gap-1.5 rounded-full border border-[rgba(56,189,248,0.35)] bg-[rgba(56,189,248,0.12)] px-3 py-1 text-[var(--accent-cerulean)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-cerulean)]" />
                  {PREPRINT_AEGIS.badge}
                </span>
                <span className="font-mono-telemetry rounded-full border border-[rgba(16,185,129,0.3)] bg-[rgba(16,185,129,0.1)] px-3 py-1 text-[#10B981]">
                  DETERMINISTIC C++23 KERNEL
                </span>
              </div>

              <h3 className="font-display mt-4 text-xl font-bold leading-snug text-[var(--text-heading)] sm:text-2xl lg:text-[1.65rem]">
                {PREPRINT_AEGIS.title}
              </h3>

              <p className="font-mono-telemetry mt-3 text-[var(--text-muted)]">
                Author: <span className="text-[var(--text-heading)]">{PREPRINT_AEGIS.author}</span>{' '}
                • {PREPRINT_AEGIS.affiliation}
              </p>

              <p className="mt-4 text-sm leading-[1.7] text-[var(--text-body)] sm:text-[15px]">
                {PREPRINT_AEGIS.abstractSummary}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onReadPreprint}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0EA5E9] px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-[#38BDF8]"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Read Preprint</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>

                <button
                  type="button"
                  onClick={onOpenDigitalTwin}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-chip)] px-4 py-2 text-xs font-semibold text-[var(--text-heading)] transition-colors hover:border-[var(--accent-cerulean)] hover:text-[var(--accent-cerulean)]"
                >
                  <Cpu className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
                  <span>Interactive Digital Twin</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>

                <a
                  href={PREPRINT_AEGIS.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] px-4 py-2 text-xs font-medium text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-heading)]"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub Repository</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-chip)] p-4 sm:p-5">
                <div className="font-mono-telemetry mb-3 flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                  <span>SYSTEM TELEMETRY SUMMARY</span>
                  <span className="text-[#10B981]">LIVE SPEC</span>
                </div>

                <div className="space-y-2.5">
                  {PREPRINT_AEGIS.telemetry.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2"
                    >
                      <span className="text-xs text-[var(--text-muted)]">{item.label}</span>
                      <span className="font-mono-code text-xs font-semibold text-[var(--text-heading)]">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
                  <p className="font-mono-telemetry text-[10px] text-[var(--accent-indigo)]">
                    DEMPSTER-SHAFER BELIEF COMBINATION
                  </p>
                  <p className="font-mono-code mt-1.5 text-[11px] leading-relaxed text-[var(--text-heading)]">
                    m₁⊕₂(A) = (1 - K)⁻¹ · Σ m₁(B)m₂(C)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </AmbientCard>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, Cpu, FileText, Github } from 'lucide-react';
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
    <section id="research" className="relative py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full blur-[140px]"
        style={{ background: 'var(--accent-indigo)', opacity: 0.11 }}
      />

      <div className="relative z-10 mx-auto max-w-[1100px] px-4 sm:px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono-telemetry text-[11px] text-[var(--accent-cerulean)]">
              01 // RESEARCH &amp; PREPRINTS
            </p>
            <h2 className="font-display mt-2 text-3xl font-normal tracking-[-0.03em] text-[var(--text-heading)] sm:text-4xl">
              Featured{' '}
              <span className="font-editorial italic text-[var(--accent-cerulean)]">
                Publication
              </span>{' '}
              Spotlight
            </h2>
          </div>
          <span className="font-mono-telemetry text-[10px] text-[var(--text-muted)]">
            Physics-Informed Autonomy • Cross-Modal Perception
          </span>
        </div>

        <AmbientCard className="p-7 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono-telemetry inline-flex items-center gap-2 rounded-full border border-[rgba(56,189,248,0.3)] bg-[rgba(56,189,248,0.08)] px-3 py-1 text-[10px] text-[var(--accent-cerulean)]">
                  <FileText className="h-3 w-3 text-[var(--accent-cerulean)]" />
                  {PREPRINT_AEGIS.badge}
                </span>
                <span className="font-mono-telemetry text-[10px] text-[#10B981]">
                  DETERMINISTIC C++23 EDGE KERNEL
                </span>
              </div>

              <h3 className="font-editorial mt-5 text-2xl font-normal leading-[1.22] text-[var(--text-heading)] sm:text-[1.9rem]">
                {PREPRINT_AEGIS.title}
              </h3>

              <p className="font-mono-telemetry mt-4 text-[11px] text-[var(--text-muted)]">
                <span className="text-[var(--text-heading)]">{PREPRINT_AEGIS.author}</span> •{' '}
                {PREPRINT_AEGIS.affiliation}
              </p>

              <p className="mt-5 text-[15px] leading-[1.75] text-[var(--text-body)]">
                {PREPRINT_AEGIS.abstractSummary}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onReadPreprint}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--text-heading)] px-5 py-2.5 text-xs font-medium text-[var(--bg-canvas)] transition-all hover:bg-[var(--accent-cerulean)] hover:text-[#06090F]"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Read Preprint</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>

                <a
                  href={PREPRINT_AEGIS.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-pill)] px-5 py-2.5 text-xs font-medium text-[var(--text-heading)] transition-colors hover:border-[var(--accent-cerulean)] hover:text-[var(--accent-cerulean)]"
                >
                  <Cpu className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
                  <span>Interactive Digital Twin</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <a
                  href={PREPRINT_AEGIS.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] px-4 py-2.5 text-xs font-medium text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-heading)]"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub Repository</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={onOpenDigitalTwin}
                  className="font-mono-telemetry inline-flex items-center gap-1.5 px-2 py-1 text-[10px] text-[var(--text-muted)] transition-colors hover:text-[var(--accent-cerulean)]"
                >
                  <span>Local Lab</span>
                  <ArrowUpRight className="h-3 w-3" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-chip)] p-5">
                <div className="font-mono-telemetry mb-4 flex items-center justify-between text-[10px] text-[var(--text-muted)]">
                  <span>AEGIS-0.5M COUPLED PIPELINE</span>
                  <span className="text-[#10B981]">MACH 0.50 ENVELOPE</span>
                </div>

                <svg viewBox="0 0 360 120" className="mb-4 h-28 w-full overflow-visible">
                  <defs>
                    <linearGradient id="aegis-beam" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.15" />
                      <stop offset="50%" stopColor="#818CF8" stopOpacity="0.85" />
                      <stop offset="100%" stopColor="#10B981" stopOpacity="0.95" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 28 60 Q 105 22, 180 60 T 332 60"
                    fill="none"
                    stroke="url(#aegis-beam)"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M 28 60 Q 105 98, 180 60 T 332 60"
                    fill="none"
                    stroke="rgba(45, 212, 191, 0.35)"
                    strokeWidth="1.2"
                    strokeDasharray="4 4"
                  />
                  <motion.path
                    d="M 28 60 Q 105 22, 180 60 T 332 60"
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth="2.2"
                    strokeDasharray="16 90"
                    animate={{ strokeDashoffset: [0, -212] }}
                    transition={{ duration: 3.4, repeat: Infinity, ease: 'linear' }}
                  />
                  <circle cx="28" cy="60" r="14" fill="rgba(56,189,248,0.12)" stroke="#38BDF8" strokeWidth="1" />
                  <text x="28" y="63" textAnchor="middle" fill="var(--text-heading)" fontSize="8" fontFamily="JetBrains Mono">
                    BWB
                  </text>
                  <circle cx="180" cy="60" r="16" fill="rgba(129,140,248,0.12)" stroke="#818CF8" strokeWidth="1" />
                  <text x="180" y="63" textAnchor="middle" fill="var(--text-heading)" fontSize="8" fontFamily="JetBrains Mono">
                    OPTICS
                  </text>
                  <circle cx="332" cy="60" r="16" fill="rgba(16,185,129,0.14)" stroke="#10B981" strokeWidth="1" />
                  <text x="332" y="63" textAnchor="middle" fill="var(--text-heading)" fontSize="8" fontFamily="JetBrains Mono">
                    C++23
                  </text>
                </svg>

                <div className="divide-y divide-[var(--border-hairline)]">
                  {PREPRINT_AEGIS.telemetry.map((item) => (
                    <div key={item.label} className="flex items-center justify-between py-2.5 text-xs">
                      <span className="text-[var(--text-muted)]">{item.label}</span>
                      <span className="font-mono-code font-medium text-[var(--text-heading)]">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-3">
                  <p className="font-mono-telemetry text-[10px] text-[var(--accent-indigo)]">
                    DEMPSTER-SHAFER BELIEF COMBINATION
                  </p>
                  <p className="font-mono-code mt-1.5 text-[11px] text-[var(--text-heading)]">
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

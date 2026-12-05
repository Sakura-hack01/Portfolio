import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, CheckCircle2, Copy, Cpu, ExternalLink, Github, X } from 'lucide-react';
import { PREPRINT_AEGIS } from '../data/projects';

interface PreprintModalProps {
  open: boolean;
  onClose: () => void;
  onLaunchTwin: () => void;
}

export function PreprintModal({ open, onClose, onLaunchTwin }: PreprintModalProps) {
  const [copiedBibtex, setCopiedBibtex] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const copyBibtex = async () => {
    try {
      await navigator.clipboard.writeText(PREPRINT_AEGIS.bibtex);
      setCopiedBibtex(true);
      window.setTimeout(() => setCopiedBibtex(false), 2000);
    } catch {
      setCopiedBibtex(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="preprint-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 220, damping: 26 }}
            className="glass-surface relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] p-6 sm:p-8"
            style={{ backgroundColor: 'var(--bg-surface-strong)' }}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
              <div>
                <span className="font-mono-telemetry inline-flex items-center gap-1.5 rounded-full border border-[rgba(56,189,248,0.35)] bg-[rgba(56,189,248,0.12)] px-3 py-0.5 text-[10px] text-[var(--accent-cerulean)]">
                  {PREPRINT_AEGIS.badge}
                </span>
                <h2
                  id="preprint-modal-title"
                  className="font-display mt-3 text-xl font-bold leading-snug text-[var(--text-heading)] sm:text-2xl"
                >
                  {PREPRINT_AEGIS.title}
                </h2>
                <p className="font-mono-telemetry mt-2 text-[11px] text-[var(--text-muted)]">
                  {PREPRINT_AEGIS.author} • {PREPRINT_AEGIS.affiliation}
                </p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close preprint reader"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-chip)] text-[var(--text-heading)] transition-colors hover:border-[var(--accent-cerulean)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <h3 className="font-mono-telemetry text-[11px] text-[var(--accent-cerulean)]">
                  ABSTRACT
                </h3>
                <div className="mt-2.5 space-y-3 text-sm leading-[1.7] text-[var(--text-body)]">
                  {PREPRINT_AEGIS.fullAbstract.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-mono-telemetry text-[11px] text-[var(--accent-cerulean)]">
                  KEY CONTRIBUTIONS
                </h3>
                <ul className="mt-2.5 space-y-2 text-sm text-[var(--text-body)]">
                  {PREPRINT_AEGIS.keyContributions.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-mono-telemetry text-[11px] text-[var(--accent-indigo)]">
                  CORE MATHEMATICAL FORMULATIONS
                </h3>
                <div className="mt-2.5 space-y-2.5">
                  {PREPRINT_AEGIS.equations.map((eq) => (
                    <div
                      key={eq.label}
                      className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-chip)] p-3.5"
                    >
                      <span className="font-mono-telemetry text-[10px] text-[var(--text-muted)]">
                        {eq.label}
                      </span>
                      <p className="font-mono-code mt-1 overflow-x-auto text-xs font-semibold text-[var(--text-heading)]">
                        {eq.formula}
                      </p>
                      <p className="mt-1 text-xs text-[var(--text-muted)]">{eq.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-chip)] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-telemetry text-[10px] text-[var(--text-muted)]">
                    BIBTEX CITATION
                  </span>
                  <button
                    type="button"
                    onClick={copyBibtex}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-medium text-[var(--text-heading)] hover:border-[var(--accent-cerulean)]"
                  >
                    {copiedBibtex ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#10B981]" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" /> Copy BibTeX
                      </>
                    )}
                  </button>
                </div>
                <pre className="font-mono-code mt-2.5 overflow-x-auto text-[11px] leading-relaxed text-[var(--text-body)]">
                  {PREPRINT_AEGIS.bibtex}
                </pre>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-5">
                <a
                  href={PREPRINT_AEGIS.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0EA5E9] px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-[#38BDF8]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Live Digital Twin
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onLaunchTwin();
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-chip)] px-4 py-2 text-xs font-medium text-[var(--text-heading)] hover:border-[var(--accent-cerulean)]"
                >
                  <Cpu className="h-3.5 w-3.5" />
                  Interactive Lab
                </button>
                <a
                  href={PREPRINT_AEGIS.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-chip)] px-4 py-2 text-xs font-medium text-[var(--text-heading)] hover:border-[var(--border-strong)]"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub Repository
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

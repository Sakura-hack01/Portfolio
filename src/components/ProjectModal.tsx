import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  ExternalLink,
  Github,
  Layers,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { ProjectInteractiveLabs } from './ProjectInteractiveLabs';
import { TechIcon } from './TechIcon';

interface ProjectModalProps {
  project: ProjectItem | null;
  initialTab?: 'architecture' | 'lab' | 'metrics';
  onClose: () => void;
}

export function ProjectModal({
  project,
  initialTab = 'architecture',
  onClose,
}: ProjectModalProps) {
  const [activeTab, setActiveTab] = useState<'architecture' | 'lab' | 'metrics'>(initialTab);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [project, initialTab]);

  useEffect(() => {
    if (!project) return;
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
  }, [project, onClose]);

  const githubAction = project?.actions.find((a) => a.kind === 'github' && a.url);
  const liveAction = project?.actions.find((a) => a.kind === 'live' && a.url);

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 220, damping: 26 }}
            className="glass-surface relative z-10 max-h-[88vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] p-6 sm:p-8"
            style={{ backgroundColor: 'var(--bg-surface-strong)' }}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono-telemetry rounded-full border border-[rgba(16,185,129,0.3)] bg-[rgba(16,185,129,0.1)] px-2.5 py-0.5 text-[10px] text-[#10B981]">
                    {project.telemetryTag}
                  </span>
                  <span className="font-mono-telemetry text-[11px] text-[var(--text-muted)]">
                    {project.period}
                  </span>
                </div>
                <h2
                  id="project-modal-title"
                  className="font-display mt-2.5 text-xl font-bold text-[var(--text-heading)] sm:text-2xl"
                >
                  {project.title}
                </h2>
                <p className="mt-1 text-xs text-[var(--accent-cerulean)]">{project.domain}</p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close project detail modal"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-chip)] text-[var(--text-heading)] transition-colors hover:border-[var(--accent-cerulean)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-chip)] p-1">
                <button
                  type="button"
                  onClick={() => setActiveTab('architecture')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    activeTab === 'architecture'
                      ? 'bg-[var(--bg-surface)] text-[var(--accent-cerulean)] shadow-sm'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-heading)]'
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" />
                  Architecture Blueprint
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('lab')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    activeTab === 'lab'
                      ? 'bg-[var(--bg-surface)] text-[var(--accent-cerulean)] shadow-sm'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-heading)]'
                  }`}
                >
                  <Activity className="h-3.5 w-3.5" />
                  Interactive Lab
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('metrics')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    activeTab === 'metrics'
                      ? 'bg-[var(--bg-surface)] text-[var(--accent-cerulean)] shadow-sm'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-heading)]'
                  }`}
                >
                  <BarChart3 className="h-3.5 w-3.5" />
                  Metrics &amp; Math
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {liveAction?.url && (
                  <a
                    href={liveAction.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--text-heading)] px-3.5 py-1.5 text-xs font-medium text-[var(--bg-canvas)] transition-colors hover:bg-[var(--accent-cerulean)] hover:text-[#06090F]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>{liveAction.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}

                {githubAction?.url && (
                  <a
                    href={githubAction.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-chip)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-heading)] transition-colors hover:border-[var(--accent-cerulean)]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>Repository</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>

            <div className="mt-6">
              {activeTab === 'architecture' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {project.architectureStages.map((node, i) => (
                      <div
                        key={node.stage}
                        className="relative flex flex-col rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-chip)] p-3.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono-telemetry text-[10px] text-[var(--accent-cerulean)]">
                            {node.stage}
                          </span>
                          {i < project.architectureStages.length - 1 && (
                            <ArrowRight className="hidden h-3.5 w-3.5 text-[var(--text-muted)] lg:block" />
                          )}
                        </div>
                        <p className="mt-1.5 text-xs font-bold text-[var(--text-heading)]">
                          {node.component}
                        </p>
                        <p className="mt-1 text-[11px] leading-relaxed text-[var(--text-muted)]">
                          {node.spec}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div>
                    <h3 className="font-mono-telemetry mb-2.5 text-[11px] text-[var(--text-muted)]">
                      SYSTEM OVERVIEW
                    </h3>
                    <p className="text-sm leading-[1.75] text-[var(--text-body)]">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-telemetry inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-chip)] px-2.5 py-1 text-[10px] text-[var(--text-heading)]"
                      >
                        <TechIcon name={tech} className="h-3 w-3 shrink-0" />
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'lab' && <ProjectInteractiveLabs mode={project.interactiveMode} />}

              {activeTab === 'metrics' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {project.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-chip)] p-4"
                      >
                        <span className="font-mono-telemetry text-[10px] text-[var(--text-muted)]">
                          {metric.label}
                        </span>
                        <p className="font-mono-code mt-1 text-xl font-bold text-[var(--text-heading)]">
                          {metric.value}
                        </p>
                        <p className="mt-1 text-xs text-[var(--accent-cerulean)]">
                          {metric.context}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-chip)] p-4">
                    <h3 className="font-mono-telemetry text-[10px] text-[var(--accent-indigo)]">
                      GOVERNING FORMULATIONS
                    </h3>
                    <div className="mt-2.5 space-y-2">
                      {project.equations.map((eq) => (
                        <div
                          key={eq}
                          className="font-mono-code overflow-x-auto rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs text-[var(--text-heading)]"
                        >
                          {eq}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

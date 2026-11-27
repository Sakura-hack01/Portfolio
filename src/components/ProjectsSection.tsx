import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  Cpu,
  ExternalLink,
  Github,
  Layers,
  Map as MapIcon,
} from 'lucide-react';
import {
  FILTER_CATEGORIES,
  PROJECTS,
  type ProjectAction,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projects';
import { AmbientCard } from './AmbientCard';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem, initialTab?: 'architecture' | 'lab' | 'metrics') => void;
}

function getActionIcon(kind: ProjectAction['kind']) {
  switch (kind) {
    case 'github':
      return <Github className="h-3.5 w-3.5" />;
    case 'simulator':
      return <Activity className="h-3.5 w-3.5 text-[var(--accent-cerulean)]" />;
    case 'twin':
      return <Cpu className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />;
    case 'map':
      return <MapIcon className="h-3.5 w-3.5 text-[#10B981]" />;
    case 'architecture':
      return <Layers className="h-3.5 w-3.5 text-[var(--accent-indigo)]" />;
    default:
      return <ExternalLink className="h-3.5 w-3.5" />;
  }
}

function BentoMicroVisual({ id }: { id: string }) {
  if (id === 'neural-flow-connectome') {
    return (
      <div className="mt-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-chip)] px-3.5 py-2.5">
        <div className="flex items-center justify-between text-[10px]">
          <span className="font-mono-telemetry text-[var(--accent-cerulean)]">
            OT-CFM CORTICAL TRAJECTORY
          </span>
          <span className="font-mono-code text-[#10B981]">MSE 0.235 → 0.059</span>
        </div>
        <svg viewBox="0 0 320 56" className="mt-1.5 h-12 w-full">
          <path
            d="M 8 36 C 65 10, 120 48, 175 22 C 230 0, 275 44, 312 18 L 312 32 C 275 52, 230 14, 175 34 C 120 56, 65 24, 8 44 Z"
            fill="rgba(56, 189, 248, 0.14)"
          />
          <path
            d="M 8 40 C 65 17, 120 52, 175 28 C 230 7, 275 48, 312 25"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1.6"
          />
          <path
            d="M 8 40 C 70 28, 130 14, 180 42 C 235 28, 280 12, 312 38"
            fill="none"
            stroke="rgba(148, 163, 184, 0.45)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
        </svg>
      </div>
    );
  }

  if (id === 'aegis-05m') {
    return (
      <div className="mt-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-chip)] px-3.5 py-2.5">
        <div className="flex items-center justify-between text-[10px]">
          <span className="font-mono-telemetry text-[var(--accent-cyan)]">
            RGB + 8–14 µM LWIR FUSION
          </span>
          <span className="font-mono-code text-[#10B981]">p99 &lt; 0.20 ms</span>
        </div>
        <svg viewBox="0 0 320 56" className="mt-1.5 h-12 w-full">
          <line x1="16" y1="16" x2="150" y2="28" stroke="#38BDF8" strokeWidth="1.2" />
          <line x1="16" y1="42" x2="150" y2="28" stroke="#818CF8" strokeWidth="1.2" />
          <line x1="150" y1="28" x2="304" y2="28" stroke="#10B981" strokeWidth="1.6" />
          <circle cx="16" cy="16" r="4" fill="#38BDF8" />
          <circle cx="16" cy="42" r="4" fill="#818CF8" />
          <circle cx="150" cy="28" r="7" fill="rgba(45, 212, 191, 0.2)" stroke="#2DD4BF" />
          <circle cx="304" cy="28" r="5" fill="#10B981" />
          <text x="26" y="19" fill="var(--text-muted)" fontSize="8" fontFamily="JetBrains Mono">
            20-MP RGB
          </text>
          <text x="26" y="45" fill="var(--text-muted)" fontSize="8" fontFamily="JetBrains Mono">
            LWIR THERMAL
          </text>
          <text x="164" y="21" fill="var(--text-heading)" fontSize="8" fontFamily="JetBrains Mono">
            D-S BELIEF
          </text>
        </svg>
      </div>
    );
  }

  return null;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All Work');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All Work') return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(activeCategory));
  }, [activeCategory]);

  return (
    <section
      id="projects"
      className="relative border-t border-[var(--border-hairline)] py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-32 right-0 h-[480px] w-[480px] rounded-full blur-[150px]"
        style={{ background: 'var(--accent-indigo)', opacity: 0.1 }}
      />

      <div className="relative z-10 mx-auto max-w-[1100px] px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-telemetry text-[11px] text-[var(--accent-cerulean)]">
              02 // SYSTEMS &amp; APPLIED RESEARCH
            </p>
            <h2 className="font-display mt-2 text-3xl font-normal tracking-[-0.03em] text-[var(--text-heading)] sm:text-4xl">
              Flagship{' '}
              <span className="font-editorial italic text-[var(--accent-cerulean)]">
                Engineering
              </span>{' '}
              &amp; Case Studies
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] text-[var(--text-muted)]">
              Open any case study to inspect system blueprints, governing equations, and live
              domain simulators without leaving the workspace.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="flex flex-wrap gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1.5 backdrop-blur-xl"
          >
            {FILTER_CATEGORIES.map((category) => {
              const selected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-normal transition-colors ${
                    selected
                      ? 'text-[var(--text-heading)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-heading)]'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 280, damping: 28 }}
                      className="absolute inset-0 rounded-full border border-[var(--border-strong)] bg-[var(--bg-pill)]"
                    />
                  )}
                  <span className="relative z-10 whitespace-nowrap">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {filteredProjects.map((project, index) => (
            <AmbientCard
              key={project.id}
              delay={index * 0.04}
              className="flex flex-col p-6 sm:p-7 lg:col-span-6"
            >
              <div className="flex h-full flex-col">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-telemetry text-[10px] text-[#10B981]">
                    {project.telemetryTag}
                  </span>
                  <span className="font-mono-telemetry text-[10px] text-[var(--text-muted)]">
                    {project.period}
                  </span>
                </div>

                <p className="font-mono-telemetry mt-4 text-[10px] text-[var(--accent-cerulean)]">
                  {project.domain}
                </p>

                <h3 className="font-display mt-2 text-xl font-medium leading-snug text-[var(--text-heading)] sm:text-[1.35rem]">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project, 'architecture')}
                    className="text-left transition-colors hover:text-[var(--accent-cerulean)]"
                  >
                    {project.title}
                  </button>
                </h3>

                <p className="mt-2.5 text-sm leading-[1.7] text-[var(--text-body)]">
                  {project.summary}
                </p>

                <BentoMicroVisual id={project.id} />

                <ul className="mt-4 space-y-2 text-[13px] leading-relaxed text-[var(--text-body)]">
                  {project.highlights.map((bullet, bulletIdx) => (
                    <li key={bulletIdx} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-cerulean)]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5 pt-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-telemetry rounded-full border border-[var(--border-hairline)] bg-[var(--bg-pill)] px-2.5 py-0.5 text-[10px] text-[var(--text-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-5">
                  <div className="flex flex-wrap items-center gap-2">
                    {project.actions.map((action) => {
                      if (action.kind === 'github' && action.url) {
                        return (
                          <a
                            key={action.label}
                            href={action.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-pill)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-heading)] transition-colors hover:border-[var(--border-strong)]"
                          >
                            {getActionIcon(action.kind)}
                            <span>{action.label}</span>
                            <ArrowUpRight className="h-3 w-3 text-[var(--text-muted)]" />
                          </a>
                        );
                      }

                      return (
                        <button
                          key={action.label}
                          type="button"
                          onClick={() => onSelectProject(project, 'lab')}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(56,189,248,0.28)] bg-[rgba(56,189,248,0.08)] px-3.5 py-1.5 text-xs font-medium text-[var(--accent-cerulean)] transition-colors hover:bg-[rgba(56,189,248,0.16)]"
                        >
                          {getActionIcon(action.kind)}
                          <span>{action.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project, 'architecture')}
                    className="font-mono-telemetry inline-flex items-center gap-1 text-[10px] text-[var(--text-muted)] transition-colors hover:text-[var(--text-heading)]"
                  >
                    <span>Blueprint</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </AmbientCard>
          ))}
        </div>
      </div>
    </section>
  );
}

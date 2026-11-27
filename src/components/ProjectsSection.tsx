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

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All Work');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All Work') return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(activeCategory));
  }, [activeCategory]);

  return (
    <section
      id="projects"
      className="relative border-t border-[var(--border-hairline)] py-16 sm:py-22"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 right-0 h-[440px] w-[440px] rounded-full blur-[130px]"
        style={{ background: 'var(--accent-indigo)', opacity: 0.1 }}
      />

      <div className="relative z-10 mx-auto max-w-[1100px] px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-telemetry text-[var(--accent-cerulean)]">
              02 // SYSTEMS &amp; APPLIED RESEARCH
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold text-[var(--text-heading)] sm:text-3xl">
              Flagship Engineering &amp; Case Studies
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)]">
              Select any card to inspect interactive system architecture diagrams, mathematical
              formulations, and live domain simulators without leaving the page.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="flex flex-wrap gap-1.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1.5 backdrop-blur-md"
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
                  className={`relative rounded-xl px-3 py-1.5 text-xs font-medium transition-colors ${
                    selected
                      ? 'text-[var(--text-heading)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-heading)]'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                      className="absolute inset-0 rounded-xl border border-[rgba(56,189,248,0.35)] bg-[rgba(56,189,248,0.12)]"
                    />
                  )}
                  <span className="relative z-10 whitespace-nowrap">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {filteredProjects.map((project, index) => {
            const isWide = activeCategory === 'All Work' && project.featuredSpan === 'wide';
            const colSpanClass = isWide ? 'lg:col-span-6' : 'lg:col-span-6';

            return (
              <AmbientCard
                key={project.id}
                delay={index * 0.04}
                className={`${colSpanClass} flex flex-col p-6`}
              >
                <div className="flex h-full flex-col">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-telemetry rounded-full border border-[rgba(16,185,129,0.28)] bg-[rgba(16,185,129,0.1)] px-2.5 py-0.5 text-[10px] text-[#10B981]">
                      {project.telemetryTag}
                    </span>
                    <span className="font-mono-telemetry text-[11px] text-[var(--text-muted)]">
                      {project.period}
                    </span>
                  </div>

                  <p className="font-mono-telemetry mt-4 text-[11px] text-[var(--accent-cerulean)]">
                    {project.domain}
                  </p>

                  <h3 className="font-display mt-1.5 text-lg font-bold leading-snug text-[var(--text-heading)] sm:text-xl">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project, 'architecture')}
                      className="text-left transition-colors hover:text-[var(--accent-cerulean)]"
                    >
                      {project.title}
                    </button>
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-body)]">
                    {project.summary}
                  </p>

                  <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[var(--text-body)]">
                    {project.highlights.map((bullet, bulletIdx) => (
                      <li key={bulletIdx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-cerulean)]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5 pt-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-telemetry rounded-md border border-[var(--border-hairline)] bg-[var(--bg-chip)] px-2 py-0.5 text-[10px] text-[var(--text-muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-4">
                    <div className="flex flex-wrap items-center gap-2">
                      {project.actions.map((action) => {
                        if (action.kind === 'github' && action.url) {
                          return (
                            <a
                              key={action.label}
                              href={action.url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-chip)] px-3 py-1.5 text-xs font-medium text-[var(--text-heading)] transition-colors hover:border-[var(--border-strong)]"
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
                            className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(56,189,248,0.3)] bg-[rgba(56,189,248,0.1)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-cerulean)] transition-colors hover:bg-[rgba(56,189,248,0.18)]"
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
                      className="font-mono-telemetry inline-flex items-center gap-1 text-[11px] text-[var(--text-muted)] transition-colors hover:text-[var(--text-heading)]"
                    >
                      <span>Blueprint</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </AmbientCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  Atom,
  Compass,
  Cpu,
  Database,
  ExternalLink,
  Github,
  Layers,
  Network,
  Zap,
} from 'lucide-react';
import { ROLE_TRACKS, type RoleTrackId } from '../data/profile';
import {
  FILTER_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projects';
import { AmbientCard } from './AmbientCard';
import { ProjectCardBackdrop } from './ProjectCardBackdrop';
import { TechIcon } from './TechIcon';

interface ProjectsSectionProps {
  activeRole: RoleTrackId;
  onSelectRole: (role: RoleTrackId) => void;
  onSelectProject: (project: ProjectItem, initialTab?: 'architecture' | 'lab' | 'metrics') => void;
}

function getDomainIcon(projectId: string) {
  switch (projectId) {
    case 'neural-flow-connectome':
      return <Activity className="h-3.5 w-3.5 text-[var(--accent-cerulean)]" />;
    case 'aegis-05m':
      return <Cpu className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />;
    case 'networked-performative-dynamics':
      return <Network className="h-3.5 w-3.5 text-[var(--accent-indigo)]" />;
    case 'pragatigati-lakehouse':
      return <Database className="h-3.5 w-3.5 text-[#10B981]" />;
    case 'materials-discovery-oqmd':
      return <Atom className="h-3.5 w-3.5 text-[var(--accent-cerulean)]" />;
    case 'vigil-ai':
      return <Activity className="h-3.5 w-3.5 text-[#10B981]" />;
    case 'career-mind':
      return <Compass className="h-3.5 w-3.5 text-[var(--accent-indigo)]" />;
    case 'opti-cache':
    default:
      return <Zap className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />;
  }
}

export function ProjectsSection({
  activeRole,
  onSelectRole,
  onSelectProject,
}: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All Work');

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      const matchesCategory =
        activeCategory === 'All Work' || project.categories.includes(activeCategory);
      const matchesRole = activeRole === 'all' || project.roles.includes(activeRole);
      return matchesCategory && matchesRole;
    });
  }, [activeCategory, activeRole]);

  const roleLabel = ROLE_TRACKS.find((r) => r.id === activeRole)?.label ?? 'All Tracks';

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
              02 // SYSTEMS &amp; APPLIED RESEARCH (LATEST TO EARLIEST)
            </p>
            <h2 className="font-display mt-2 text-3xl font-normal tracking-[-0.03em] text-[var(--text-heading)] sm:text-4xl">
              Flagship{' '}
              <span className="font-editorial italic text-[var(--accent-cerulean)]">
                Engineering
              </span>{' '}
              &amp; Case Studies
            </h2>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-[14px] text-[var(--text-muted)]">
              <span>
                Chronological build archive with live website previews behind every card.
              </span>
              {activeRole !== 'all' && (
                <button
                  type="button"
                  onClick={() => onSelectRole('all')}
                  className="font-mono-telemetry rounded-full border border-[var(--accent-cerulean)] bg-[rgba(56,189,248,0.1)] px-2.5 py-0.5 text-[10px] text-[var(--accent-cerulean)]"
                >
                  Filter: {roleLabel} ×
                </button>
              )}
            </div>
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
              className="flex min-h-[370px] flex-col lg:col-span-6"
            >
              <ProjectCardBackdrop projectId={project.id} title={project.shortTitle} />

              <div className="relative z-10 flex h-full flex-col p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-telemetry inline-flex items-center gap-1.5 text-[10px] text-[#10B981]">
                    {getDomainIcon(project.id)}
                    <span>{project.telemetryTag}</span>
                  </span>
                  <span className="font-mono-telemetry text-[10px] text-[var(--text-muted)]">
                    {project.period}
                  </span>
                </div>

                <p className="font-mono-telemetry mt-4 text-[10px] text-[var(--accent-cerulean)]">
                  {project.domain}
                </p>

                <h3 className="font-display mt-2 text-xl font-medium leading-snug text-[var(--text-heading)] sm:text-[1.32rem]">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project, 'architecture')}
                    className="text-left transition-colors hover:text-[var(--accent-cerulean)]"
                  >
                    {project.title}
                  </button>
                </h3>

                <p className="mt-3 text-[14px] leading-[1.7] text-[var(--text-body)]">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5 pt-1">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-telemetry inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-chip)] px-2.5 py-1 text-[10px] text-[var(--text-heading)] backdrop-blur-md"
                    >
                      <TechIcon name={tech} className="h-3 w-3 shrink-0" />
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-5">
                  <div className="flex flex-wrap items-center gap-2">
                    {project.actions.map((action) => {
                      if (action.kind === 'live' && action.url) {
                        return (
                          <a
                            key={action.label}
                            href={action.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--text-heading)] px-3.5 py-1.5 text-xs font-medium text-[var(--bg-canvas)] transition-colors hover:bg-[var(--accent-cerulean)] hover:text-[#06090F]"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>{action.label}</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        );
                      }

                      if (action.kind === 'github' && action.url) {
                        return (
                          <a
                            key={action.label}
                            href={action.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-chip)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-heading)] backdrop-blur-md transition-colors hover:border-[var(--border-strong)]"
                          >
                            <Github className="h-3.5 w-3.5" />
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
                          <Layers className="h-3.5 w-3.5" />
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

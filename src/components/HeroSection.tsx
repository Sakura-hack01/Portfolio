import { motion } from 'framer-motion';
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Atom,
  Briefcase,
  Gauge,
  GraduationCap,
  ShieldCheck,
  TrendingDown,
} from 'lucide-react';
import { HERO_TELEMETRY, PROFILE, ROLE_TRACKS, type RoleTrackId } from '../data/profile';
import { ConnectomeCanvas } from './ConnectomeCanvas';

interface HeroSectionProps {
  theme: 'dark' | 'light';
  activeRole: RoleTrackId;
  onSelectRole: (role: RoleTrackId) => void;
  onOpenPreprint: () => void;
}

const EASE_CINEMATIC = [0.16, 1, 0.3, 1] as const;

function getStatIcon(index: number) {
  switch (index) {
    case 0:
      return <Gauge className="h-4 w-4 text-[#10B981]" />;
    case 1:
      return <TrendingDown className="h-4 w-4 text-[var(--accent-cerulean)]" />;
    case 2:
      return <ShieldCheck className="h-4 w-4 text-[var(--accent-cyan)]" />;
    case 3:
    default:
      return <Atom className="h-4 w-4 text-[var(--accent-indigo)]" />;
  }
}

export function HeroSection({
  theme,
  activeRole,
  onSelectRole,
  onOpenPreprint,
}: HeroSectionProps) {
  const currentTrack = ROLE_TRACKS.find((t) => t.id === activeRole) ?? ROLE_TRACKS[0];

  return (
    <section
      id="top"
      className="relative flex min-h-[90vh] flex-col justify-center overflow-hidden border-b border-[var(--border-hairline)] pt-32 pb-16 sm:pt-40 sm:pb-24"
    >
      <div className="subtle-grid-bg pointer-events-none absolute inset-0 opacity-50" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-[15%] h-[540px] w-[540px] rounded-full blur-[150px]"
        style={{ background: 'var(--accent-indigo)', opacity: 0.12 }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[18%] right-[6%] h-[480px] w-[480px] rounded-full blur-[150px]"
        style={{ background: 'var(--accent-cyan)', opacity: 0.12 }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[42%] h-[340px] w-[460px] rounded-full blur-[150px]"
        style={{ background: 'var(--accent-cerulean)', opacity: 0.08 }}
      />

      <ConnectomeCanvas theme={theme} />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            theme === 'dark'
              ? 'linear-gradient(90deg, rgba(6, 9, 15, 0.90) 0%, rgba(6, 9, 15, 0.62) 48%, rgba(6, 9, 15, 0.18) 100%)'
              : 'linear-gradient(90deg, rgba(248, 250, 252, 0.94) 0%, rgba(248, 250, 252, 0.72) 48%, rgba(248, 250, 252, 0.18) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1100px] px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE_CINEMATIC }}
          className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1.5 backdrop-blur-xl"
        >
          <GraduationCap className="h-3.5 w-3.5 shrink-0 text-[#10B981]" />
          <span className="font-mono-telemetry truncate text-[10px] tracking-[0.11em] text-[var(--text-body)]">
            {PROFILE.statusPill}
          </span>
        </motion.div>

        <div className="mt-8 max-w-[850px]">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.06, ease: EASE_CINEMATIC }}
            className="font-mono-telemetry mb-4 text-[11px] text-[var(--accent-cerulean)]"
          >
            {PROFILE.name} — Scientific Machine Learning &amp; Deterministic Systems
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: EASE_CINEMATIC }}
            className="font-display text-[2.35rem] font-normal leading-[1.06] tracking-[-0.035em] text-[var(--text-heading)] sm:text-[3.35rem] lg:text-[4.15rem]"
          >
            <span className="hero-headline-gradient">Engineering </span>
            <span className="font-editorial italic font-normal text-[var(--accent-cerulean)]">
              continuous-time AI
            </span>
            <span className="hero-headline-gradient">
              , sub-millisecond C++23 inference kernels, and scalable data systems.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease: EASE_CINEMATIC }}
            className="mt-6 max-w-2xl text-[15px] leading-[1.75] text-[var(--text-body)] sm:text-[17px]"
          >
            {PROFILE.subheadline}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.24, ease: EASE_CINEMATIC }}
          className="mt-7 max-w-3xl"
        >
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono-telemetry mr-1 inline-flex items-center gap-1.5 text-[10px] text-[var(--text-muted)]">
              <Briefcase className="h-3 w-3 text-[var(--accent-cerulean)]" />
              ROLE LENS:
            </span>
            {ROLE_TRACKS.map((track) => {
              const selected = activeRole === track.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => onSelectRole(track.id)}
                  className={`font-mono-telemetry rounded-full border px-3 py-1 text-[10px] transition-all ${
                    selected
                      ? 'border-[var(--accent-cerulean)] bg-[rgba(56,189,248,0.14)] text-[var(--text-heading)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-pill)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-heading)]'
                  }`}
                >
                  {track.label}
                </button>
              );
            })}
          </div>
          <p className="mt-2.5 text-xs text-[var(--text-muted)]">{currentTrack.focusLine}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.28, ease: EASE_CINEMATIC }}
          className="mt-7 flex flex-wrap items-center gap-3.5"
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--text-heading)] px-6 py-3 text-xs font-medium tracking-wide text-[var(--bg-canvas)] transition-all duration-300 hover:scale-[1.02] hover:bg-[var(--accent-cerulean)] hover:text-[#06090F]"
          >
            <span>Explore Systems &amp; Research</span>
            <ArrowDownRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={onOpenPreprint}
            className="glass-surface inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-medium tracking-wide text-[var(--text-heading)] transition-all duration-300 hover:border-[var(--accent-cerulean)] hover:text-[var(--accent-cerulean)]"
          >
            <span>Read AEGIS Preprint</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          <span className="font-mono-telemetry ml-auto hidden items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-[10px] text-[var(--text-muted)] backdrop-blur-md md:inline-flex">
            <Activity className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
            68-ROI Cortical ODE Field • 60 FPS
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.36, ease: EASE_CINEMATIC }}
          className="glass-surface mt-14 grid grid-cols-1 divide-y divide-[var(--border-hairline)] rounded-[20px] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
        >
          {HERO_TELEMETRY.map((stat, idx) => (
            <div
              key={stat.label}
              className={`p-5 sm:p-6 ${
                idx >= 2 ? 'sm:border-t sm:border-[var(--border-hairline)] lg:border-t-0' : ''
              } ${idx % 2 === 1 ? 'sm:border-l sm:border-[var(--border-hairline)] lg:border-l-0' : ''}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-code text-2xl font-medium tracking-[-0.03em] text-[var(--text-heading)] sm:text-[1.7rem]">
                  {stat.value}
                </span>
                {getStatIcon(idx)}
              </div>
              <p className="font-mono-telemetry mt-2.5 text-[10px] text-[var(--accent-cerulean)]">
                {stat.label}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                {stat.detail}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

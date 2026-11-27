import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { HERO_TELEMETRY, PROFILE } from '../data/profile';
import { ConnectomeCanvas } from './ConnectomeCanvas';

interface HeroSectionProps {
  theme: 'dark' | 'light';
  onOpenPreprint: () => void;
}

export function HeroSection({ theme, onOpenPreprint }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[var(--border-hairline)] pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      <div className="subtle-grid-bg pointer-events-none absolute inset-0 opacity-60" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-[480px] w-[480px] rounded-full blur-[120px]"
        style={{ background: 'var(--accent-indigo)', opacity: 0.12 }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 right-[8%] h-[420px] w-[420px] rounded-full blur-[120px]"
        style={{ background: 'var(--accent-cyan)', opacity: 0.12 }}
      />

      <ConnectomeCanvas theme={theme} />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            theme === 'dark'
              ? 'radial-gradient(circle at 22% 45%, rgba(6, 9, 15, 0.82) 0%, rgba(6, 9, 15, 0.35) 55%, rgba(6, 9, 15, 0.72) 100%)'
              : 'radial-gradient(circle at 22% 45%, rgba(248, 250, 252, 0.88) 0%, rgba(248, 250, 252, 0.42) 55%, rgba(248, 250, 252, 0.78) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1100px] px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 120, damping: 20 }}
          className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1.5 backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
          </span>
          <span className="font-mono-telemetry truncate text-[11px] text-[var(--text-heading)]">
            {PROFILE.statusPill}
          </span>
        </motion.div>

        <div className="mt-7 max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 120, damping: 20, delay: 0.04 }}
            className="font-mono-telemetry mb-3 text-[var(--accent-cerulean)]"
          >
            {PROFILE.name} • Scientific Machine Learning &amp; Deterministic Edge Systems
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 120, damping: 20, delay: 0.08 }}
            className="font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[var(--text-heading)] sm:text-5xl lg:text-[3.35rem]"
          >
            {PROFILE.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 120, damping: 20, delay: 0.14 }}
            className="mt-5 max-w-3xl text-base leading-[1.68] text-[var(--text-body)] sm:text-lg"
          >
            {PROFILE.subheadline}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 120, damping: 20, delay: 0.2 }}
          className="mt-8 flex flex-wrap items-center gap-3.5"
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full bg-[#0EA5E9] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(14,165,233,0.65)] transition-all hover:bg-[#38BDF8] hover:shadow-[0_16px_36px_-10px_rgba(56,189,248,0.75)]"
          >
            <span>Explore Flagship Systems</span>
            <ArrowDownRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={onOpenPreprint}
            className="glass-surface inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-[var(--text-heading)] transition-all hover:border-[var(--accent-cerulean)] hover:text-[var(--accent-cerulean)]"
          >
            <Sparkles className="h-4 w-4 text-[var(--accent-cerulean)]" />
            <span>Read AEGIS Preprint</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>

          <span className="font-mono-telemetry ml-auto hidden items-center gap-2 text-[11px] text-[var(--text-muted)] md:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-cerulean)]" />
            Interactive Cortical ODE Field • 60 FPS
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 120, damping: 20, delay: 0.26 }}
          className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {HERO_TELEMETRY.map((stat) => (
            <div
              key={stat.label}
              className="glass-surface rounded-2xl p-4 transition-colors duration-300 hover:border-[var(--border-strong)]"
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-mono-code text-2xl font-semibold tracking-tight text-[var(--text-heading)]">
                  {stat.value}
                </span>
                <span className="font-mono-telemetry rounded-full bg-[rgba(16,185,129,0.12)] px-2 py-0.5 text-[10px] text-[#10B981]">
                  VERIFIED
                </span>
              </div>
              <p className="font-mono-telemetry mt-2 text-[11px] text-[var(--accent-cerulean)]">
                {stat.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">{stat.detail}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

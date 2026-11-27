import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Phone,
} from 'lucide-react';
import { PROFILE } from '../data/profile';

export function Footer() {
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, key: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <footer className="border-t border-[var(--border-hairline)] py-16 sm:py-22">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6">
        <div className="glass-surface rounded-[24px] p-7 sm:p-10">
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(16,185,129,0.28)] bg-[rgba(16,185,129,0.08)] px-3.5 py-1">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
                </span>
                <span className="font-mono-telemetry text-[10px] text-[#10B981]">
                  {PROFILE.availability}
                </span>
              </div>

              <h2 className="font-display mt-5 text-2xl font-normal tracking-[-0.03em] text-[var(--text-heading)] sm:text-3xl">
                Connect for{' '}
                <span className="font-editorial italic text-[var(--accent-cerulean)]">
                  Research Collaboration
                </span>{' '}
                &amp; Systems Engineering
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                Direct channels for scientific machine learning research, deterministic C++23 edge
                kernels, and cloud lakehouse architectures.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-pill)] px-4 py-2 text-xs font-medium text-[var(--text-heading)] transition-colors hover:border-[var(--accent-cerulean)]"
                >
                  <Mail className="h-3.5 w-3.5 text-[var(--accent-cerulean)]" />
                  <span className="font-mono-code">{PROFILE.email}</span>
                  {copiedKey === 'email' ? (
                    <Check className="h-3.5 w-3.5 text-[#10B981]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phone, 'phone')}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-pill)] px-4 py-2 text-xs font-medium text-[var(--text-heading)] transition-colors hover:border-[var(--accent-cerulean)]"
                >
                  <Phone className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
                  <span className="font-mono-code">{PROFILE.phone}</span>
                  {copiedKey === 'phone' ? (
                    <Check className="h-3.5 w-3.5 text-[#10B981]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                  )}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:min-w-[330px]">
              <a
                href={PROFILE.orcidUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-pill)] px-4 py-3 text-xs font-medium text-[var(--text-heading)] transition-colors hover:border-[#10B981]"
              >
                <div>
                  <span className="font-mono-telemetry block text-[10px] text-[#10B981]">
                    ORCID
                  </span>
                  <span className="font-mono-code text-[11px]">{PROFILE.orcid}</span>
                </div>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
              </a>

              <a
                href={PROFILE.scholarUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-pill)] px-4 py-3 text-xs font-medium text-[var(--text-heading)] transition-colors hover:border-[var(--accent-cerulean)]"
              >
                <span className="inline-flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-[var(--accent-cerulean)]" />
                  Google Scholar
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-pill)] px-4 py-3 text-xs font-medium text-[var(--text-heading)] transition-colors hover:border-[var(--accent-cerulean)]"
              >
                <span className="inline-flex items-center gap-2">
                  <Github className="h-4 w-4 text-[var(--text-heading)]" />
                  GitHub
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-pill)] px-4 py-3 text-xs font-medium text-[var(--text-heading)] transition-colors hover:border-[var(--accent-cerulean)]"
              >
                <span className="inline-flex items-center gap-2">
                  <Linkedin className="h-4 w-4 text-[var(--accent-indigo)]" />
                  LinkedIn
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
              </a>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-6 text-xs text-[var(--text-muted)]">
            <span className="font-mono-telemetry">{PROFILE.monogram}</span>
            <span>
              © 2026 Saket Dixit • Continuous-Time AI &amp; Deterministic Systems
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

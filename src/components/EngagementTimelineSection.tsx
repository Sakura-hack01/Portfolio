import { Award, Globe2, MapPin } from 'lucide-react';
import { ENGAGEMENT_TIMELINE } from '../data/skillsAndTimeline';
import { AmbientCard } from './AmbientCard';

export function EngagementTimelineSection() {
  return (
    <section
      id="engagement"
      className="relative border-t border-[var(--border-hairline)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono-telemetry text-[11px] text-[var(--accent-cerulean)]">
              04 // GLOBAL ENGAGEMENT &amp; CREDENTIALS
            </p>
            <h2 className="font-display mt-2 text-3xl font-normal tracking-[-0.03em] text-[var(--text-heading)] sm:text-4xl">
              Recognition,{' '}
              <span className="font-editorial italic text-[var(--accent-cerulean)]">
                Conferences
              </span>{' '}
              &amp; Certifications
            </h2>
          </div>
          <div className="font-mono-telemetry inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-pill)] px-3.5 py-1.5 text-[10px] text-[var(--text-muted)]">
            <Globe2 className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
            <span>2023 — 2026 MILESTONES</span>
          </div>
        </div>

        <div className="relative pl-6 sm:pl-8">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 w-px bg-gradient-to-b from-[var(--accent-cerulean)] via-[var(--accent-indigo)] to-transparent sm:left-3"
          />

          <div className="space-y-5">
            {ENGAGEMENT_TIMELINE.map((entry, idx) => (
              <div key={entry.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-[22px] flex h-3 w-3 items-center justify-center rounded-full border border-[var(--accent-cerulean)] bg-[var(--bg-canvas)] sm:-left-[26px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-cerulean)]" />
                </span>

                <AmbientCard delay={idx * 0.05} className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono-telemetry text-[11px] text-[var(--accent-cerulean)]">
                        {entry.date}
                      </span>
                      <span className="text-[var(--text-muted)]">•</span>
                      <span className="font-mono-telemetry rounded-full border border-[rgba(16,185,129,0.28)] bg-[rgba(16,185,129,0.08)] px-2.5 py-0.5 text-[10px] text-[#10B981]">
                        {entry.badge}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                      <MapPin className="h-3.5 w-3.5 text-[var(--accent-indigo)]" />
                      {entry.locationOrTrack}
                    </span>
                  </div>

                  <h3 className="font-display mt-3.5 flex items-start gap-2.5 text-lg font-medium text-[var(--text-heading)] sm:text-xl">
                    <Award className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-cerulean)]" />
                    <span>{entry.title}</span>
                  </h3>

                  <p className="mt-2.5 text-sm leading-[1.7] text-[var(--text-body)]">
                    {entry.description}
                  </p>
                </AmbientCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

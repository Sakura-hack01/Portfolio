import { Award, Globe2, MapPin } from 'lucide-react';
import { ENGAGEMENT_TIMELINE } from '../data/skillsAndTimeline';
import { AmbientCard } from './AmbientCard';

export function EngagementTimelineSection() {
  return (
    <section
      id="engagement"
      className="relative border-t border-[var(--border-hairline)] py-16 sm:py-22"
    >
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono-telemetry text-[var(--accent-cerulean)]">
              04 // GLOBAL ENGAGEMENT &amp; CREDENTIALS
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold text-[var(--text-heading)] sm:text-3xl">
              Recognition, Conferences &amp; Certifications
            </h2>
          </div>
          <div className="font-mono-telemetry inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-chip)] px-3 py-1 text-[var(--text-muted)]">
            <Globe2 className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
            <span>2023 — 2026 MILESTONES</span>
          </div>
        </div>

        <div className="relative pl-6 sm:pl-8">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 w-px bg-gradient-to-b from-[var(--accent-cerulean)] via-[var(--accent-indigo)] to-transparent sm:left-3"
          />

          <div className="space-y-4">
            {ENGAGEMENT_TIMELINE.map((entry, idx) => (
              <div key={entry.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-[22px] flex h-3 w-3 items-center justify-center rounded-full border border-[var(--accent-cerulean)] bg-[var(--bg-canvas)] sm:-left-[26px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-cerulean)]" />
                </span>

                <AmbientCard delay={idx * 0.05} className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono-telemetry rounded-full border border-[rgba(56,189,248,0.3)] bg-[rgba(56,189,248,0.1)] px-2.5 py-0.5 text-[11px] text-[var(--accent-cerulean)]">
                        {entry.date}
                      </span>
                      <span className="font-mono-telemetry rounded-full border border-[rgba(16,185,129,0.3)] bg-[rgba(16,185,129,0.1)] px-2.5 py-0.5 text-[11px] text-[#10B981]">
                        {entry.badge}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
                      <MapPin className="h-3.5 w-3.5 text-[var(--accent-indigo)]" />
                      {entry.locationOrTrack}
                    </span>
                  </div>

                  <h3 className="font-display mt-3 flex items-start gap-2 text-base font-bold text-[var(--text-heading)] sm:text-lg">
                    <Award className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-cerulean)]" />
                    <span>{entry.title}</span>
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-body)]">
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

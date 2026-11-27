import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/profile';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  activeSection: string;
}

export function Navbar({ theme, onToggleTheme, activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-5 z-50 px-4 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className="glass-nav mx-auto flex max-w-[1100px] items-center justify-between rounded-full px-4 py-2 transition-all duration-300 sm:px-5"
      >
        <a
          href="#top"
          className="font-mono-telemetry flex items-center gap-2.5 text-[var(--text-heading)] transition-opacity hover:opacity-80"
        >
          <span className="relative flex h-2 w-2 items-center justify-center">
            <span className="h-2 w-2 rounded-full bg-[var(--accent-cerulean)] shadow-[0_0_12px_var(--accent-cerulean)]" />
          </span>
          <span className="whitespace-nowrap text-[11px] font-medium tracking-[0.11em]">
            {PROFILE.monogram}
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.sectionId;
            return (
              <a
                key={item.sectionId}
                href={item.href}
                className={`relative rounded-full px-3.5 py-1.5 text-[12px] font-normal tracking-[-0.01em] transition-colors ${
                  isActive
                    ? 'text-[var(--text-heading)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-heading)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                    className="absolute inset-0 rounded-full border border-[var(--border-strong)] bg-[var(--bg-pill)]"
                  />
                )}
                <span className="relative z-10 whitespace-nowrap">{item.label}</span>
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-1">
          <div className="hidden items-center gap-0.5 sm:flex">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="rounded-full p-2 text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-pill)] hover:text-[var(--text-heading)]"
            >
              <Github className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.scholarUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Google Scholar"
              title="Google Scholar"
              className="rounded-full p-2 text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-pill)] hover:text-[var(--text-heading)]"
            >
              <GraduationCap className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.orcidUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`ORCID ${PROFILE.orcid}`}
              title={`ORCID: ${PROFILE.orcid}`}
              className="font-mono-telemetry hidden rounded-full border border-[var(--border-hairline)] bg-[var(--bg-pill)] px-2.5 py-1 text-[10px] text-[var(--accent-emerald)] transition-colors hover:border-[var(--accent-emerald)] xl:inline-flex"
            >
              ORCID
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="rounded-full p-2 text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-pill)] hover:text-[var(--text-heading)]"
            >
              <Linkedin className="h-3.5 w-3.5" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label={`Email ${PROFILE.email}`}
              title={PROFILE.email}
              className="rounded-full p-2 text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-pill)] hover:text-[var(--text-heading)]"
            >
              <Mail className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mx-1 hidden h-4 w-px bg-[var(--border-hairline)] sm:block" />

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to DeepMind Light Mode' : 'Switch to Obsidian Dark Mode'
            }
            title={theme === 'dark' ? 'DeepMind Light Mode' : 'Obsidian Dark Mode'}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-pill)] text-[var(--text-heading)] transition-all hover:border-[var(--accent-cerulean)] hover:text-[var(--accent-cerulean)]"
          >
            {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-pill)] text-[var(--text-heading)] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            className="glass-surface mx-auto mt-2.5 max-w-[1100px] rounded-2xl p-4 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.sectionId}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2 text-sm text-[var(--text-heading)] transition-colors hover:bg-[var(--bg-pill)]"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[var(--border-hairline)] pt-3">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono-telemetry inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-pill)] px-3 py-1.5 text-[11px] text-[var(--text-heading)]"
              >
                <Github className="h-3.5 w-3.5" /> GitHub
              </a>
              <a
                href={PROFILE.scholarUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono-telemetry inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-pill)] px-3 py-1.5 text-[11px] text-[var(--text-heading)]"
              >
                <GraduationCap className="h-3.5 w-3.5" /> Scholar
              </a>
              <a
                href={PROFILE.orcidUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono-telemetry inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-pill)] px-3 py-1.5 text-[11px] text-[var(--accent-emerald)]"
              >
                ORCID {PROFILE.orcid}
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono-telemetry inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-pill)] px-3 py-1.5 text-[11px] text-[var(--text-heading)]"
              >
                <Linkedin className="h-3.5 w-3.5" /> LinkedIn
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-mono-telemetry inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-pill)] px-3 py-1.5 text-[11px] text-[var(--accent-cerulean)]"
              >
                <Mail className="h-3.5 w-3.5" /> {PROFILE.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

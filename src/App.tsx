import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { EngagementTimelineSection } from './components/EngagementTimelineSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PreprintModal } from './components/PreprintModal';
import { PreprintSpotlight } from './components/PreprintSpotlight';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { TechnicalMatrixSection } from './components/TechnicalMatrixSection';
import { PROJECTS, type ProjectItem } from './data/projects';
import { ROLE_TRACKS, type RoleTrackId } from './data/profile';

function getInitialTheme(): 'dark' | 'light' {
  if (typeof window === 'undefined') return 'dark';
  const stored = window.localStorage.getItem('sd-portfolio-theme');
  return stored === 'light' || stored === 'dark' ? stored : 'dark';
}

function getInitialRole(): RoleTrackId {
  if (typeof window === 'undefined') return 'all';
  const params = new URLSearchParams(window.location.search);
  const raw = (params.get('role') || params.get('track') || 'all') as RoleTrackId;
  return ROLE_TRACKS.some((r) => r.id === raw) ? raw : 'all';
}

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(getInitialTheme);
  const [activeRole, setActiveRole] = useState<RoleTrackId>(getInitialRole);
  const [activeSection, setActiveSection] = useState<string>('research');
  const [selectedProjectState, setSelectedProjectState] = useState<{
    project: ProjectItem;
    tab: 'architecture' | 'lab' | 'metrics';
  } | null>(null);
  const [preprintOpen, setPreprintOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem('sd-portfolio-theme', theme);
    } catch {
      return;
    }
  }, [theme]);

  useEffect(() => {
    const ids = ['research', 'projects', 'architecture', 'engagement'];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const openAegisTwin = () => {
    const aegis = PROJECTS.find((p) => p.id === 'aegis-05m');
    if (aegis) {
      setSelectedProjectState({ project: aegis, tab: 'lab' });
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-body)] transition-colors duration-300">
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="fixed inset-x-0 top-0 z-[60] h-[2px] bg-gradient-to-r from-[#38BDF8] via-[#818CF8] to-[#2DD4BF]"
      />

      <Navbar theme={theme} onToggleTheme={toggleTheme} activeSection={activeSection} />

      <main>
        <HeroSection
          theme={theme}
          activeRole={activeRole}
          onSelectRole={setActiveRole}
          onOpenPreprint={() => setPreprintOpen(true)}
        />
        <PreprintSpotlight
          onReadPreprint={() => setPreprintOpen(true)}
          onOpenDigitalTwin={openAegisTwin}
        />
        <ProjectsSection
          activeRole={activeRole}
          onSelectRole={setActiveRole}
          onSelectProject={(project, initialTab = 'architecture') =>
            setSelectedProjectState({ project, tab: initialTab })
          }
        />
        <TechnicalMatrixSection activeRole={activeRole} />
        <EngagementTimelineSection />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProjectState?.project ?? null}
        initialTab={selectedProjectState?.tab ?? 'architecture'}
        onClose={() => setSelectedProjectState(null)}
      />

      <PreprintModal
        open={preprintOpen}
        onClose={() => setPreprintOpen(false)}
        onLaunchTwin={openAegisTwin}
      />
    </div>
  );
}

export default App;

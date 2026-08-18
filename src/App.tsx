import { useState, useEffect } from 'react';
import { BackgroundCanvas } from './components/BackgroundCanvas';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ImpactMetrics } from './components/ImpactMetrics';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { AiMlLab } from './components/AiMlLab';
import { SkillsConstellation } from './components/SkillsConstellation';
import { CodingStats } from './components/CodingStats';
import { Achievements } from './components/Achievements';
import { GithubActivity } from './components/GithubActivity';
import { Contact } from './components/Contact';
import { TerminalModal } from './components/TerminalModal';
import { ResumeModal } from './components/ResumeModal';
import type { ThemeAccent } from './components/ThemeSwitcher';

export function App() {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeAccent>('violet');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className={`relative min-h-screen bg-[#060709] text-slate-100 selection:bg-purple-600 selection:text-white font-sans overflow-x-hidden theme-${theme}`}>
      <BackgroundCanvas />
      <CustomCursor />
      <Navbar
        onOpenTerminal={() => setTerminalOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
        currentTheme={theme}
        onThemeChange={(newTheme) => setTheme(newTheme)}
      />

      <main className="relative z-10">
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <ImpactMetrics />
        <About />
        <Experience />
        <Projects />
        <AiMlLab />
        <SkillsConstellation />
        <div id="coding-stats">
          <CodingStats />
        </div>
        <Achievements />
        <GithubActivity />
        <Contact />
      </main>

      <TerminalModal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />

      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
}

export default App;

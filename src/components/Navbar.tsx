import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Menu, X, Mail, FileText } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { PROFILE_DATA } from '../data/profileData';
import { ThemeSwitcher } from './ThemeSwitcher';
import type { ThemeAccent } from './ThemeSwitcher';
import { soundFX } from '../utils/audioSynth';

interface NavbarProps {
  onOpenTerminal: () => void;
  onOpenResume: () => void;
  currentTheme: ThemeAccent;
  onThemeChange: (theme: ThemeAccent) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenTerminal,
  onOpenResume,
  currentTheme,
  onThemeChange
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'AI/ML Lab', href: '#aiml-lab' },
    { label: 'Skills', href: '#skills' },
    { label: 'DSA', href: '#coding-stats' },
    { label: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = navItems.map(item => item.href.substring(1));
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'py-3 bg-[#060709]/85 backdrop-blur-xl border-b border-white/10 shadow-2xl' : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo / Name */}
          <a
            href="#hero"
            onMouseEnter={() => soundFX.playHover()}
            onClick={() => soundFX.playClick()}
            className="flex items-center gap-2 group"
            data-cursor-text="HOME"
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-400 p-[1px] shadow-lg shadow-purple-500/20 group-hover:shadow-purple-500/40 transition-all">
              <div className="w-full h-full bg-[#08090C] rounded-[7px] flex items-center justify-center font-display font-extrabold text-sm text-white">
                PT
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-base tracking-tight text-white group-hover:text-purple-300 transition-colors">
                Pranjul Tiwari
              </span>
              <span className="text-[10px] font-mono text-purple-400/80 -mt-1 tracking-widest uppercase">
                Software Dev & AI/ML
              </span>
            </div>
          </a>

          {/* Desktop Nav Items */}
          <nav className="hidden xl:flex items-center gap-1 glass-panel px-4 py-1.5 rounded-full shadow-inner border border-white/10">
            {navItems.map(item => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onMouseEnter={() => soundFX.playHover()}
                  onClick={() => soundFX.playClick()}
                  data-cursor-text="GOTO"
                  className={`relative px-3 py-1.5 text-xs font-medium tracking-wide transition-colors rounded-full ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-gradient-to-r from-purple-600/30 to-indigo-600/30 rounded-full border border-purple-500/40"
                      transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Theme & Audio Switcher */}
            <ThemeSwitcher currentTheme={currentTheme} onThemeChange={onThemeChange} />

            {/* Resume Trigger */}
            <button
              onClick={() => { soundFX.playClick(); onOpenResume(); }}
              onMouseEnter={() => soundFX.playHover()}
              data-cursor-text="RESUME"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-purple-500/40 text-slate-300 hover:text-white text-xs font-mono transition-all shadow-sm"
              title="View Official Resume"
            >
              <FileText className="w-3.5 h-3.5 text-cyan-400" />
              <span>Resume</span>
            </button>

            {/* Terminal Launcher Trigger */}
            <button
              onClick={() => { soundFX.playTerminal(); onOpenTerminal(); }}
              onMouseEnter={() => soundFX.playHover()}
              data-cursor-text="CLI"
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 hover:border-purple-500/50 text-slate-300 hover:text-white text-xs font-mono transition-all shadow-sm"
              title="Open CLI Terminal (Ctrl+K)"
            >
              <Terminal className="w-3.5 h-3.5 text-purple-400" />
              <span>CLI</span>
              <kbd className="hidden lg:inline-block px-1.5 py-0.5 text-[9px] bg-slate-800 border border-slate-700 text-slate-400 rounded">
                Ctrl K
              </kbd>
            </button>

            {/* Social Icons */}
            <a
              href={PROFILE_DATA.github}
              target="_blank"
              rel="noreferrer"
              onMouseEnter={() => soundFX.playHover()}
              onClick={() => soundFX.playClick()}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800/60 rounded-lg transition-colors"
              title="GitHub Profile"
            >
              <GithubIcon className="w-4 h-4" />
            </a>

            <a
              href={PROFILE_DATA.linkedin}
              target="_blank"
              rel="noreferrer"
              onMouseEnter={() => soundFX.playHover()}
              onClick={() => soundFX.playClick()}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800/60 rounded-lg transition-colors"
              title="LinkedIn Profile"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <ThemeSwitcher currentTheme={currentTheme} onThemeChange={onThemeChange} />
            <button
              onClick={() => { soundFX.playTerminal(); onOpenTerminal(); }}
              className="p-2 text-purple-400 bg-slate-900 border border-slate-800 rounded-lg"
            >
              <Terminal className="w-4 h-4" />
            </button>
            <button
              onClick={() => { soundFX.playClick(); setMobileMenuOpen(!mobileMenuOpen); }}
              className="p-2 text-slate-300 hover:text-white bg-slate-900 border border-slate-800 rounded-lg"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#08090C]/95 backdrop-blur-2xl border-b border-white/10 px-4 pt-4 pb-6"
          >
            <div className="flex flex-col gap-3">
              {navItems.map(item => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => { soundFX.playClick(); setMobileMenuOpen(false); }}
                  className="px-4 py-2.5 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
                >
                  {item.label}
                </a>
              ))}

              <button
                onClick={() => { soundFX.playClick(); setMobileMenuOpen(false); onOpenResume(); }}
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-mono text-cyan-400 bg-cyan-500/10 border border-cyan-500/20"
              >
                <FileText className="w-4 h-4" /> View Resume PDF
              </button>

              <div className="flex items-center justify-around pt-4 border-t border-slate-800">
                <a
                  href={PROFILE_DATA.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-xs font-mono text-slate-300"
                >
                  <GithubIcon className="w-4 h-4 text-purple-400" /> GitHub
                </a>
                <a
                  href={PROFILE_DATA.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-xs font-mono text-slate-300"
                >
                  <LinkedinIcon className="w-4 h-4 text-purple-400" /> LinkedIn
                </a>
                <a
                  href={`mailto:${PROFILE_DATA.email}`}
                  className="flex items-center gap-2 text-xs font-mono text-cyan-400"
                >
                  <Mail className="w-4 h-4" /> Email
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

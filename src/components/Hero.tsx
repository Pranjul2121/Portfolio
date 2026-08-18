import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Cpu,
  ArrowRight,
  Sparkles,
  Zap,
  Layers,
  FileText
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { PROFILE_DATA } from '../data/profileData';
import { soundFX } from '../utils/audioSynth';

interface HeroProps {
  onOpenResume?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / 25;
    const y = (e.clientY - rect.top - rect.height / 2) / 25;
    setMousePos({ x, y });
  };

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden bg-radial-purple"
    >
      <div className="glow-aura top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px]" />
      <div className="glow-aura top-1/3 left-1/4 w-[350px] h-[350px] bg-indigo-600/15 rounded-full blur-[100px]" />
      <div className="glow-aura top-1/3 right-1/4 w-[350px] h-[350px] bg-cyan-600/15 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        
        <div className="flex justify-center mb-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/80 border border-purple-500/30 text-xs font-mono text-slate-300 backdrop-blur-md shadow-xl"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="w-2 h-2 rounded-full bg-emerald-400 -ml-4" />
            <span>Open for Software Engineer / SDE Intern Roles</span>
            <span className="text-purple-400 ml-1">@ SRM IST</span>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-4 text-center lg:text-left order-2 lg:order-1"
          >
            <p className="text-sm font-mono text-purple-400 uppercase tracking-widest mb-2 flex items-center justify-center lg:justify-start gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" /> Hello, I'm
            </p>
            
            <h1 className="font-display text-5xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-white mb-4 leading-none">
              Pranjul <br />
              <span className="text-gradient-purple">Tiwari</span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base font-normal leading-relaxed mb-6 max-w-md mx-auto lg:mx-0">
              Computer Science undergraduate constructing robust backend microservices, intelligent AI/ML models, and production Android apps.
            </p>

            <div className="flex flex-wrap gap-2 justify-center lg:justify-start mb-8">
              {['Java', 'Python', 'ASP.NET Core', 'TensorFlow', 'Android', 'SQL Server'].map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 text-[11px] font-mono rounded-md bg-white/5 border border-white/10 text-slate-300 hover:border-purple-500/40 hover:text-white transition-all"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <a
                href="#projects"
                onMouseEnter={() => soundFX.playHover()}
                onClick={() => soundFX.playClick()}
                data-cursor-text="EXPLORE"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 text-white font-medium text-sm flex items-center gap-2 shadow-lg shadow-purple-600/30 hover:shadow-purple-600/50 hover:scale-105 transition-all"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              {onOpenResume && (
                <button
                  onClick={() => { soundFX.playClick(); onOpenResume(); }}
                  onMouseEnter={() => soundFX.playHover()}
                  data-cursor-text="RESUME"
                  className="px-5 py-3 rounded-xl glass-panel text-cyan-300 hover:text-white font-medium text-sm flex items-center gap-2 hover:bg-white/10 transition-all border border-cyan-500/30"
                >
                  <FileText className="w-4 h-4 text-cyan-400" />
                  <span>Resume PDF</span>
                </button>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="lg:col-span-4 flex justify-center order-1 lg:order-2 relative"
          >
            <motion.div
              style={{
                transform: `rotateY(${mousePos.x * 0.8}deg) rotateX(${-mousePos.y * 0.8}deg)`,
              }}
              className="relative w-72 sm:w-80 lg:w-84 aspect-[4/5] rounded-3xl p-1 group perspective-1000 transition-transform duration-200 ease-out"
            >
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-purple-600 via-indigo-500 to-cyan-400 opacity-60 blur-md group-hover:opacity-100 transition-opacity" />

              <div className="relative w-full h-full rounded-[22px] overflow-hidden bg-[#0A0C12] border border-white/10 flex items-end justify-center">
                
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-tr from-purple-600 to-indigo-500 rounded-full blur-[60px] opacity-70 group-hover:scale-110 transition-transform duration-500" />

                <img
                  src="/profile-portrait.png"
                  alt="Pranjul Tiwari"
                  className="relative z-10 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />

                <div className="absolute bottom-4 left-3 right-3 z-20 glass-panel p-3 rounded-xl border border-white/15 backdrop-blur-md flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-purple-500/20 border border-purple-500/30 flex items-center justify-center">
                      <Zap className="w-4 h-4 text-purple-300 animate-pulse" />
                    </div>
                    <div>
                      <p className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Sub-200ms</p>
                      <p className="text-xs font-bold text-white">API Response Latency</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">AI Accuracy</p>
                    <p className="text-xs font-bold text-cyan-400">85% Precision</p>
                  </div>
                </div>

              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-4 text-center lg:text-left order-3"
          >
            <p className="text-sm font-mono text-cyan-400 uppercase tracking-widest mb-2 flex items-center justify-center lg:justify-start gap-2">
              <Cpu className="w-4 h-4 text-purple-400" /> Full Stack & AI/ML
            </p>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 leading-tight">
              Software <br />
              <span className="text-gradient-purple">Developer</span> & <br />
              AI/ML Engineer
            </h2>

            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">
              Empowered by <strong className="text-white">Java, Python, C#, ASP.NET Core & TensorFlow</strong>. Experienced across 4 internships building 15+ production REST APIs, AI career engines, and native mobile apps.
            </p>

            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="glass-panel p-3 rounded-xl border border-white/10">
                <div className="flex items-center gap-1.5 text-purple-400 text-xs font-mono mb-1">
                  <Layers className="w-3.5 h-3.5" /> Full Stack Mobile
                </div>
                <p className="text-xs text-slate-300">10+ Android XML screens with ASP.NET Core APIs</p>
              </div>

              <div className="glass-panel p-3 rounded-xl border border-white/10">
                <div className="flex items-center gap-1.5 text-cyan-400 text-xs font-mono mb-1">
                  <Cpu className="w-3.5 h-3.5" /> Google AI-ML Track
                </div>
                <p className="text-xs text-slate-300">AICTE Grade 'O' Outstanding TensorFlow models</p>
              </div>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-3">
              <span className="text-xs font-mono text-slate-400 uppercase mr-2">Profiles:</span>
              <a
                href={PROFILE_DATA.github}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => soundFX.playHover()}
                onClick={() => soundFX.playClick()}
                data-cursor-text="GITHUB"
                className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 hover:border-purple-500/50 flex items-center justify-center text-slate-300 hover:text-white transition-all shadow-sm"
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
                data-cursor-text="LINKEDIN"
                className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 hover:border-purple-500/50 flex items-center justify-center text-slate-300 hover:text-white transition-all shadow-sm"
                title="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>

              <a
                href={PROFILE_DATA.leetcode}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => soundFX.playHover()}
                onClick={() => soundFX.playClick()}
                data-cursor-text="LEETCODE"
                className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 hover:border-purple-500/50 flex items-center justify-center text-slate-300 hover:text-white transition-all shadow-sm font-mono text-xs font-bold"
                title="LeetCode Profile"
              >
                LC
              </a>

              <a
                href={PROFILE_DATA.hackerrank}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => soundFX.playHover()}
                onClick={() => soundFX.playClick()}
                data-cursor-text="HACKERRANK"
                className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 hover:border-purple-500/50 flex items-center justify-center text-slate-300 hover:text-white transition-all shadow-sm font-mono text-xs font-bold"
                title="HackerRank Profile"
              >
                HR
              </a>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, ChevronRight, Sparkles, Terminal } from 'lucide-react';
import { PROFILE_DATA } from '../data/profileData';

export const Experience: React.FC = () => {
  const [activeExp, setActiveExp] = useState(0);

  return (
    <section id="experience" className="py-24 relative z-10 bg-[#07080D]/50 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-mono text-cyan-300 mb-3">
            <Terminal className="w-3.5 h-3.5" /> 02 // WORK EXPERIENCE
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Industry <span className="text-gradient-purple">Internships & Leadership</span>
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mt-2">
            Real-world software engineering across Android app development, backend APIs, Google AI/ML, and campus developer leadership.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full mt-4" />
        </div>

        {/* Desktop / Responsive Layout: Tabs + Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Experience Selector List */}
          <div className="lg:col-span-4 space-y-3">
            {PROFILE_DATA.experiences.map((exp, idx) => {
              const isSelected = activeExp === idx;
              return (
                <button
                  key={exp.company + exp.role}
                  onClick={() => setActiveExp(idx)}
                  data-cursor-text="VIEW"
                  className={`w-full text-left p-4 rounded-2xl transition-all duration-300 border flex items-center justify-between group ${
                    isSelected
                      ? 'bg-gradient-to-r from-purple-900/40 to-indigo-900/40 border-purple-500/50 shadow-lg shadow-purple-900/20'
                      : 'glass-panel border-white/10 hover:border-purple-500/30 hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs ${
                      isSelected ? 'bg-purple-500 text-white' : 'bg-slate-800 text-slate-400 group-hover:text-white'
                    }`}>
                      0{idx + 1}
                    </div>
                    <div>
                      <h3 className={`font-bold text-sm leading-tight transition-colors ${
                        isSelected ? 'text-white' : 'text-slate-300 group-hover:text-white'
                      }`}>
                        {exp.company}
                      </h3>
                      <p className="text-xs font-mono text-purple-400 mt-0.5">{exp.role}</p>
                    </div>
                  </div>

                  <ChevronRight className={`w-4 h-4 transition-transform ${
                    isSelected ? 'text-cyan-400 translate-x-1' : 'text-slate-600 group-hover:text-slate-400'
                  }`} />
                </button>
              );
            })}
          </div>

          {/* Right Column: Detailed Experience Panel */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {PROFILE_DATA.experiences.map((exp, idx) => {
                if (idx !== activeExp) return null;
                return (
                  <motion.div
                    key={exp.company + exp.role}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.4 }}
                    className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 relative overflow-hidden"
                  >
                    {/* Top Impact Metric Ribbon */}
                    {exp.impactMetric && (
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-500/30 text-xs font-mono text-cyan-300 mb-4">
                        <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
                        <span>Key Impact: {exp.impactMetric}</span>
                      </div>
                    )}

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                      <div>
                        <h3 className="font-display text-2xl font-extrabold text-white">
                          {exp.role}
                        </h3>
                        <p className="text-sm font-semibold text-purple-300">{exp.company}</p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
                        <span className="flex items-center gap-1 bg-slate-900 px-3 py-1 rounded-lg border border-slate-800">
                          <Calendar className="w-3.5 h-3.5 text-purple-400" />
                          {exp.period}
                        </span>
                        {exp.location && (
                          <span className="flex items-center gap-1 bg-slate-900 px-3 py-1 rounded-lg border border-slate-800">
                            <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                            {exp.location}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Bullet Highlights */}
                    <div className="space-y-3 mb-6">
                      <p className="text-xs font-mono text-slate-400 uppercase tracking-widest">
                        Responsibilities & Achievements:
                      </p>
                      {exp.highlights.map((highlight, hIdx) => (
                        <div key={hIdx} className="flex items-start gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0 shadow-[0_0_6px_#38bdf8]" />
                          <p className="text-sm text-slate-300 leading-relaxed">
                            {highlight}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Tech Pills */}
                    <div>
                      <p className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-2">
                        Technologies Used:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((t) => (
                          <span
                            key={t}
                            className="px-3 py-1 text-xs font-mono rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-200"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
};

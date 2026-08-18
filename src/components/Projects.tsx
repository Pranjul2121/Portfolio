import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Sparkles, Terminal, X } from 'lucide-react';
import { GithubIcon } from './Icons';
import { PROFILE_DATA } from '../data/profileData';
import type { Project } from '../data/profileData';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState<'All' | 'AI / ML' | 'Backend Systems' | 'Mobile'>('All');

  const filteredProjects = filter === 'All'
    ? PROFILE_DATA.projects
    : PROFILE_DATA.projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-mono text-purple-300 mb-3">
            <Terminal className="w-3.5 h-3.5" /> 03 // PROJECT SHOWCASE
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Featured <span className="text-gradient-purple">Engineering Work</span>
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mt-2">
            Real solutions designed for production scalability, AI intelligence, and performance efficiency.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full mt-4" />
        </div>

        {/* Filter Bar */}
        <div className="flex justify-center mb-12">
          <div className="glass-panel p-1.5 rounded-full border border-white/10 flex flex-wrap justify-center gap-1">
            {['All', 'AI / ML', 'Backend Systems', 'Mobile'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat as any)}
                data-cursor-text="FILTER"
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                  filter === cat
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-600/30'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-panel-interactive rounded-3xl border border-white/10 overflow-hidden flex flex-col justify-between group relative"
            >
              {/* Top Card Banner */}
              <div className="p-6 sm:p-8 pb-4">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-bold text-purple-400 bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/20">
                    0{idx + 1} // {project.category}
                  </span>
                  
                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors"
                        title="View GitHub Repository"
                      >
                        <GithubIcon className="w-4 h-4" />
                      </a>
                    )}
                    <button
                      onClick={() => setSelectedProject(project)}
                      data-cursor-text="DETAILS"
                      className="p-2 rounded-lg bg-purple-600/20 border border-purple-500/30 text-purple-300 hover:text-white transition-colors"
                      title="Project Details"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <h3 className="font-display text-2xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                  {project.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                  {project.shortDesc}
                </p>

                {/* Metrics Pill Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 my-4">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric}
                      className="px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[11px] font-mono text-cyan-300 flex items-center gap-1.5"
                    >
                      <Sparkles className="w-3 h-3 text-purple-400" />
                      <span>{metric}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer Tech Stack */}
              <div className="p-6 sm:p-8 pt-4 border-t border-white/10 bg-slate-950/40 flex flex-col gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-[11px] font-mono rounded-md bg-purple-500/10 text-purple-300 border border-purple-500/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => setSelectedProject(project)}
                  data-cursor-text="EXPAND"
                  className="w-full mt-2 py-2.5 rounded-xl bg-slate-900 hover:bg-purple-900/30 border border-slate-800 hover:border-purple-500/40 text-xs font-mono text-slate-200 hover:text-white transition-all flex items-center justify-center gap-2"
                >
                  <span>Read Architecture & Impact Story</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Project Deep Dive Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-panel w-full max-w-3xl rounded-3xl border border-white/15 overflow-hidden p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-6">
                <span className="text-xs font-mono font-bold text-purple-400 uppercase tracking-widest bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/20">
                  {selectedProject.category}
                </span>
                <h2 className="font-display text-3xl font-extrabold text-white mt-3 mb-2">
                  {selectedProject.title}
                </h2>
                <p className="text-slate-300 text-sm">{selectedProject.description}</p>
              </div>

              {/* Problem vs Impact Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20">
                  <h4 className="text-xs font-mono font-bold text-red-300 uppercase tracking-wider mb-1">
                    Problem Targeted
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {selectedProject.problem}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
                  <h4 className="text-xs font-mono font-bold text-emerald-300 uppercase tracking-wider mb-1">
                    Measured Engineering Impact
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {selectedProject.impact}
                  </p>
                </div>
              </div>

              {/* Tech Stack */}
              <div className="mb-6">
                <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Technologies & Libraries
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map(t => (
                    <span key={t} className="px-3 py-1 text-xs font-mono rounded-lg bg-purple-500/10 border border-purple-500/30 text-purple-200">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-medium text-xs flex items-center gap-2 shadow-lg shadow-purple-600/30"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>View GitHub Source</span>
                  </a>
                )}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white text-xs font-medium"
                >
                  Close Window
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

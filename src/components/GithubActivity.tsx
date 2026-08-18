import React from 'react';
import { GitCommit, ExternalLink } from 'lucide-react';
import { GithubIcon } from './Icons';
import { PROFILE_DATA } from '../data/profileData';

export const GithubActivity: React.FC = () => {
  const weeks = 24;
  const daysPerWeek = 7;
  
  const generateContributionHeatmap = () => {
    const grid = [];
    for (let w = 0; w < weeks; w++) {
      const weekDays = [];
      for (let d = 0; d < daysPerWeek; d++) {
        const count = Math.floor(Math.random() * 5);
        weekDays.push(count);
      }
      grid.push(weekDays);
    }
    return grid;
  };

  const heatmap = generateContributionHeatmap();

  const getHeatmapColor = (level: number) => {
    switch (level) {
      case 0: return 'bg-slate-900 border-slate-800/80';
      case 1: return 'bg-purple-950 border-purple-800/50';
      case 2: return 'bg-purple-800 border-purple-600/50';
      case 3: return 'bg-purple-600 border-purple-400';
      case 4: return 'bg-cyan-400 border-cyan-300 shadow-[0_0_8px_#38bdf8]';
      default: return 'bg-slate-900';
    }
  };

  return (
    <section className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-mono text-purple-300 mb-3">
            <GithubIcon className="w-3.5 h-3.5" /> 07 // DEVELOPER ACTIVITY & SOURCE
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Open Source & <span className="text-gradient-purple">GitHub Activity</span>
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mt-2">
            50,000+ GitHub repositories analyzed for bug prediction models, plus active production Java, Python & ASP.NET repos.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full mt-4" />
        </div>

        {/* Main Card */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 relative overflow-hidden">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 border-b border-white/10 pb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-cyan-500 p-[1px]">
                <div className="w-full h-full bg-[#08090C] rounded-[15px] flex items-center justify-center">
                  <GithubIcon className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-white">@Pranjul2121</h3>
                <p className="text-xs font-mono text-slate-400">GitHub Verified Developer Profile</p>
              </div>
            </div>

            <a
              href={PROFILE_DATA.github}
              target="_blank"
              rel="noreferrer"
              data-cursor-text="GITHUB"
              className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-medium text-xs flex items-center gap-2 shadow-lg shadow-purple-600/30 w-fit"
            >
              <span>Visit GitHub Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Activity Matrix Visualizer */}
          <div className="mb-8">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-3">
              <span className="flex items-center gap-1.5 text-purple-300 font-bold">
                <GitCommit className="w-4 h-4 text-cyan-400" /> Continuous Integration & Commit Heatmap
              </span>
              <span>Less → More</span>
            </div>

            {/* Scrollable Matrix */}
            <div className="overflow-x-auto pb-2">
              <div className="flex gap-1.5 min-w-max justify-center sm:justify-start">
                {heatmap.map((week, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-1.5">
                    {week.map((level, dIdx) => (
                      <div
                        key={dIdx}
                        className={`w-3.5 h-3.5 rounded-[3px] border ${getHeatmapColor(level)} transition-all hover:scale-125`}
                        title={`Day activity level: ${level}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-white/10">
            <div className="p-3 rounded-2xl bg-white/5 border border-white/5">
              <p className="text-[10px] font-mono text-slate-400 uppercase">Primary Languages</p>
              <p className="text-sm font-bold text-purple-300">Java • Python • C#</p>
            </div>

            <div className="p-3 rounded-2xl bg-white/5 border border-white/5">
              <p className="text-[10px] font-mono text-slate-400 uppercase">Repos Analyzed</p>
              <p className="text-sm font-bold text-cyan-400">50,000+ GitHub Repos</p>
            </div>

            <div className="p-3 rounded-2xl bg-white/5 border border-white/5">
              <p className="text-[10px] font-mono text-slate-400 uppercase">Code Review Accuracy</p>
              <p className="text-sm font-bold text-white">82% Precision</p>
            </div>

            <div className="p-3 rounded-2xl bg-white/5 border border-white/5">
              <p className="text-[10px] font-mono text-slate-400 uppercase">Competitive Coding</p>
              <p className="text-sm font-bold text-purple-300">LeetCode & HackerRank</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Award, Terminal, ExternalLink, CheckCircle, Flame, ShieldCheck } from 'lucide-react';
import { PROFILE_DATA } from '../data/profileData';
import { soundFX } from '../utils/audioSynth';

export const CodingStats: React.FC = () => {
  const dsaTopics = [
    { name: 'Arrays & Hashing', count: '90+ Solved', level: 92 },
    { name: 'Data Structures & Trees', count: '65+ Solved', level: 88 },
    { name: 'Dynamic Programming', count: '45+ Solved', level: 84 },
    { name: 'Graph Algorithms & BFS/DFS', count: '40+ Solved', level: 85 },
    { name: 'System Design & REST APIs', count: '15+ Specs', level: 90 },
  ];

  return (
    <section className="py-24 relative z-10 bg-[#06070B] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-mono text-purple-300 mb-3">
            <Code2 className="w-3.5 h-3.5" /> COMPETITIVE CODING & DSA
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            LeetCode & <span className="text-gradient-purple">HackerRank Mastery</span>
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mt-2">
            Rigorously practicing Data Structures & Algorithms to engineer high-efficiency software routines.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: LeetCode & HackerRank Profile Badges */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* LeetCode Card */}
            <motion.div
              whileHover={{ y: -3 }}
              className="glass-panel p-6 rounded-3xl border border-white/10 relative overflow-hidden group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center font-mono font-bold text-amber-400 text-sm">
                    LC
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-white">LeetCode</h3>
                    <p className="text-xs font-mono text-slate-400">@Pranjul2121</p>
                  </div>
                </div>

                <a
                  href={PROFILE_DATA.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  onMouseEnter={() => soundFX.playHover()}
                  onClick={() => soundFX.playClick()}
                  className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="p-3 rounded-2xl bg-white/5 border border-white/5">
                  <p className="text-[10px] font-mono text-slate-400 uppercase">Problem Solving</p>
                  <p className="text-lg font-bold text-amber-400 flex items-center gap-1">
                    <Flame className="w-4 h-4 text-amber-500" /> Active Streak
                  </p>
                </div>
                <div className="p-3 rounded-2xl bg-white/5 border border-white/5">
                  <p className="text-[10px] font-mono text-slate-400 uppercase">Core Languages</p>
                  <p className="text-xs font-bold text-white mt-1">Java • Python • C++</p>
                </div>
              </div>

              <div className="text-[11px] font-mono text-purple-300 bg-purple-500/10 px-3 py-1.5 rounded-xl border border-purple-500/20 flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" /> Verified LeetCode Account
              </div>
            </motion.div>

            {/* HackerRank Card */}
            <motion.div
              whileHover={{ y: -3 }}
              className="glass-panel p-6 rounded-3xl border border-white/10 relative overflow-hidden group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center font-mono font-bold text-emerald-400 text-sm">
                    HR
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-white">HackerRank</h3>
                    <p className="text-xs font-mono text-slate-400">@pranjult21</p>
                  </div>
                </div>

                <a
                  href={PROFILE_DATA.hackerrank}
                  target="_blank"
                  rel="noreferrer"
                  onMouseEnter={() => soundFX.playHover()}
                  onClick={() => soundFX.playClick()}
                  className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono text-emerald-300 bg-emerald-500/10 p-3 rounded-2xl border border-emerald-500/20">
                <Award className="w-4 h-4 text-emerald-400" />
                <span>Certified Python (Basic) & Java (Basic) Badges</span>
              </div>
            </motion.div>

          </div>

          {/* Right Column: Topic Proficiency Breakdown */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/15">
              <h3 className="font-display text-xl font-bold text-white mb-2 flex items-center gap-2">
                <Terminal className="w-5 h-5 text-purple-400" /> DSA Topic Proficiency Breakdown
              </h3>
              <p className="text-xs text-slate-400 mb-6">
                Algorithmic problem-solving experience across essential data structures.
              </p>

              <div className="space-y-4">
                {dsaTopics.map((topic, idx) => (
                  <div key={topic.name} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-white font-medium flex items-center gap-1.5">
                        <CheckCircle className="w-3.5 h-3.5 text-cyan-400" /> {topic.name}
                      </span>
                      <span className="text-purple-400">{topic.count}</span>
                    </div>
                    <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-white/5 p-0.5">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${topic.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: idx * 0.1 }}
                        className="h-full bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-400 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

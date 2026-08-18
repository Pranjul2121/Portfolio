import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Code, Cpu, Database, Layers, Wrench, Sparkles } from 'lucide-react';
import { PROFILE_DATA } from '../data/profileData';

export const SkillsConstellation: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Languages');

  const categoryIcons: Record<string, any> = {
    Languages: Code,
    'Backend & Web': Layers,
    'Mobile & Databases': Database,
    'AI / ML & Computer Vision': Cpu,
    'Tools & DevOps': Wrench,
  };

  return (
    <section id="skills" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-mono text-purple-300 mb-3">
            <Terminal className="w-3.5 h-3.5" /> 05 // TECH STACK & SKILLS
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Categorized <span className="text-gradient-purple">Skill Constellation</span>
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mt-2">
            Organized proficiency across programming languages, backend frameworks, mobile tools, and AI ecosystems.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full mt-4" />
        </div>

        {/* Category Selector Tabs */}
        <div className="flex justify-center flex-wrap gap-2 mb-12">
          {PROFILE_DATA.skillCategories.map((cat) => {
            const Icon = categoryIcons[cat.category] || Code;
            const isSelected = selectedCategory === cat.category;
            return (
              <button
                key={cat.category}
                onClick={() => setSelectedCategory(cat.category)}
                data-cursor-text="SKILL"
                className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-mono transition-all border ${
                  isSelected
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 border-purple-400 text-white shadow-lg shadow-purple-600/30'
                    : 'glass-panel border-white/10 text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-4 h-4 text-cyan-300" />
                <span>{cat.category}</span>
              </button>
            );
          })}
        </div>

        {/* Active Category Skill Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROFILE_DATA.skillCategories
            .find(c => c.category === selectedCategory)
            ?.skills.map((skill, idx) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className={`glass-panel-interactive p-6 rounded-3xl border ${
                  skill.highlight
                    ? 'border-purple-500/40 bg-purple-950/20'
                    : 'border-white/10'
                } relative group overflow-hidden`}
              >
                {skill.highlight && (
                  <div className="absolute top-3 right-3 flex items-center gap-1 text-[10px] font-mono text-cyan-300 bg-cyan-500/10 px-2 py-0.5 rounded-full border border-cyan-500/20">
                    <Sparkles className="w-3 h-3 text-purple-400" /> Core
                  </div>
                )}

                <h3 className="font-display font-bold text-xl text-white mb-3 group-hover:text-cyan-300 transition-colors">
                  {skill.name}
                </h3>

                {/* Animated Level Bar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono text-slate-400">
                    <span>Proficiency</span>
                    <span className="text-purple-400 font-bold">{skill.level}%</span>
                  </div>

                  <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-white/5 p-0.5">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 0.8, delay: idx * 0.05 }}
                      className="h-full bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-400 rounded-full"
                    />
                  </div>
                </div>

              </motion.div>
            ))}
        </div>

      </div>
    </section>
  );
};

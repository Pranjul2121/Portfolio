import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Cpu, Clock, TrendingUp, Users } from 'lucide-react';
import { PROFILE_DATA } from '../data/profileData';

export const ImpactMetrics: React.FC = () => {
  const icons = [ShieldCheck, Cpu, Clock, TrendingUp, Users];

  return (
    <section className="py-12 relative z-10 border-y border-white/5 bg-[#08090E]/60 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
          {PROFILE_DATA.stats.map((stat, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-panel-interactive p-4 rounded-2xl border border-white/10 flex flex-col justify-between group"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest">
                    METRIC 0{idx + 1}
                  </span>
                  <div className="w-7 h-7 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Icon className="w-3.5 h-3.5 text-purple-300" />
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-1 group-hover:text-cyan-400 transition-colors">
                    {stat.value}
                  </h3>
                  <p className="text-xs font-semibold text-slate-200 mb-0.5">
                    {stat.label}
                  </p>
                  <p className="text-[11px] font-mono text-slate-400">
                    {stat.detail}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

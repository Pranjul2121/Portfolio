import React from 'react';
import { motion } from 'framer-motion';
import { Award, ShieldCheck } from 'lucide-react';
import { PROFILE_DATA } from '../data/profileData';

export const Achievements: React.FC = () => {
  return (
    <section className="py-24 relative z-10 bg-[#07080E]/60 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-mono text-cyan-300 mb-3">
            <Award className="w-3.5 h-3.5" /> 06 // CERTIFICATIONS & CREDENTIALS
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Verified <span className="text-gradient-purple">Certifications & Honors</span>
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mt-2">
            Industry credentials in Artificial Intelligence, Python, Node.js, and Java engineering.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full mt-4" />
        </div>

        {/* Grid of Certifications */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROFILE_DATA.certifications.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="glass-panel-interactive p-6 rounded-3xl border border-white/10 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Award className="w-5 h-5 text-purple-300" />
                  </div>
                  {cert.grade && (
                    <span className="text-[10px] font-mono font-bold text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
                      {cert.grade}
                    </span>
                  )}
                </div>

                <h3 className="font-display font-bold text-lg text-white mb-1 group-hover:text-cyan-300 transition-colors">
                  {cert.title}
                </h3>
                <p className="text-xs font-mono text-purple-400 mb-4">{cert.issuer}</p>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-slate-400 pt-3 border-t border-white/5 font-mono">
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                <span>Verified Credential</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

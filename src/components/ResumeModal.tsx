import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer, Copy, Check, GraduationCap, Briefcase, Terminal } from 'lucide-react';
import { PROFILE_DATA } from '../data/profileData';
import { soundFX } from '../utils/audioSynth';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  const handlePrint = () => {
    soundFX.playClick();
    window.print();
  };

  const handleCopyText = () => {
    soundFX.playSuccess();
    const text = `
PRANJUL TIWARI
${PROFILE_DATA.headline}
Email: ${PROFILE_DATA.email} | Location: ${PROFILE_DATA.location}
LinkedIn: ${PROFILE_DATA.linkedin} | GitHub: ${PROFILE_DATA.github}

SUMMARY
${PROFILE_DATA.about.summary}

EXPERIENCE
${PROFILE_DATA.experiences.map(e => `${e.role} @ ${e.company} (${e.period})\n- ${e.highlights.join('\n- ')}`).join('\n\n')}

EDUCATION
${PROFILE_DATA.about.education.map(e => `${e.degree} - ${e.institution} (${e.period})`).join('\n')}
    `;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-2xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="glass-panel w-full max-w-4xl max-h-[88vh] overflow-y-auto rounded-3xl border border-white/15 p-6 sm:p-8 relative shadow-2xl"
        >
          {/* Header Controls */}
          <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-purple-500/20 border border-purple-500/30 flex items-center justify-center">
                <Terminal className="w-4 h-4 text-purple-300" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-white">Pranjul Tiwari — Official Resume</h3>
                <p className="text-xs font-mono text-purple-300">Verified Technical Profile Document</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-mono transition-all shadow"
              >
                <Printer className="w-3.5 h-3.5" /> Print / PDF
              </button>

              <button
                onClick={handleCopyText}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono transition-all border border-slate-700"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-cyan-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy Text'}</span>
              </button>

              <button
                onClick={() => { soundFX.playClick(); onClose(); }}
                className="p-1.5 rounded-lg bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Printable Resume Content Container */}
          <div className="space-y-6 text-slate-200 font-sans">
            
            {/* Title Banner */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-purple-900/30 to-indigo-900/30 border border-purple-500/20">
              <h1 className="font-display text-3xl font-extrabold text-white mb-1">{PROFILE_DATA.name}</h1>
              <p className="text-sm font-semibold text-purple-300 mb-3">{PROFILE_DATA.headline}</p>
              <div className="flex flex-wrap gap-4 text-xs font-mono text-slate-400">
                <span>📍 {PROFILE_DATA.location}</span>
                <span>✉️ {PROFILE_DATA.email}</span>
                <span>🔗 github.com/Pranjul2121</span>
                <span>🔗 linkedin.com/in/pranjult</span>
              </div>
            </div>

            {/* Summary */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
              <h4 className="text-xs font-mono font-bold text-purple-400 uppercase tracking-widest mb-2">SUMMARY</h4>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-300">{PROFILE_DATA.about.summary}</p>
            </div>

            {/* Impact Highlights Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {PROFILE_DATA.stats.slice(0, 4).map(s => (
                <div key={s.label} className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-center">
                  <p className="font-display text-xl font-bold text-cyan-300">{s.value}</p>
                  <p className="text-[10px] font-mono text-slate-300">{s.label}</p>
                </div>
              ))}
            </div>

            {/* Experience */}
            <div>
              <h4 className="text-xs font-mono font-bold text-purple-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                <Briefcase className="w-4 h-4 text-cyan-400" /> WORK EXPERIENCE & INTERNSHIPS
              </h4>
              <div className="space-y-4">
                {PROFILE_DATA.experiences.map((exp, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/5">
                    <div className="flex justify-between items-start mb-1">
                      <h5 className="font-bold text-sm text-white">{exp.role} <span className="text-purple-300">@ {exp.company}</span></h5>
                      <span className="text-[11px] font-mono text-purple-400">{exp.period}</span>
                    </div>
                    <ul className="list-disc list-inside space-y-1 text-xs text-slate-300 mt-2">
                      {exp.highlights.map((h, idx) => (
                        <li key={idx}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <h4 className="text-xs font-mono font-bold text-purple-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-cyan-400" /> EDUCATION
              </h4>
              <div className="space-y-2">
                {PROFILE_DATA.about.education.map((edu, i) => (
                  <div key={i} className="p-3 rounded-xl bg-white/5 border border-white/5 flex justify-between items-center text-xs">
                    <div>
                      <p className="font-bold text-white">{edu.institution}</p>
                      <p className="text-slate-400">{edu.degree}</p>
                    </div>
                    <span className="font-mono text-purple-400">{edu.period}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          <div className="mt-8 pt-4 border-t border-white/10 flex justify-end">
            <button
              onClick={() => { soundFX.playClick(); onClose(); }}
              className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-medium border border-slate-800"
            >
              Close Resume Modal
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};

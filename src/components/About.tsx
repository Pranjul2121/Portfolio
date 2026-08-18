import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, CheckCircle2, Terminal, Code2, Cpu, Database, Server } from 'lucide-react';
import { PROFILE_DATA } from '../data/profileData';

export const About: React.FC = () => {
  const pillars = [
    {
      icon: Server,
      title: "Backend & Systems",
      desc: "Architecting ASP.NET Core & FastAPI REST services delivering sub-200ms API response latency and database operations.",
      tech: "ASP.NET Core • REST APIs • C# • SQL Server • PostgreSQL"
    },
    {
      icon: Cpu,
      title: "AI / ML & Vision",
      desc: "Training TensorFlow models for NLP resume parsing & bug prediction, plus TensorFlow Lite object detection on Android.",
      tech: "TensorFlow • TensorFlow Lite • Keras • OpenCV • NLP"
    },
    {
      icon: Code2,
      title: "Full Stack Android",
      desc: "Engineering production-grade Android Studio apps (Java/XML) with 10+ responsive screens & 8+ backend API integrations.",
      tech: "Android (Java/XML) • CRUD • Authentication • Postman"
    },
    {
      icon: Database,
      title: "Databases & DSA",
      desc: "Designing normalized SQL relational schemas and applying rigorous Data Structures & Algorithms to solve practical problems.",
      tech: "SQL Server • MySQL • MongoDB • LeetCode / HackerRank"
    }
  ];

  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-mono text-purple-300 mb-3">
            <Terminal className="w-3.5 h-3.5" /> 01 // ABOUT ME
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Engineering <span className="text-gradient-purple">Scalable Systems</span> & Intelligent Tech
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Story & Summary */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />

              <h3 className="text-xl font-display font-bold text-white mb-4 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-purple-400" />
                Who I Am & What I Do
              </h3>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-4">
                {PROFILE_DATA.about.summary}
              </p>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                I enjoy working across the complete software development lifecycle — from understanding user requirements and designing solutions to development, API integration, testing, debugging, and deployment support.
              </p>

              {/* Core Strengths Checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-white/10">
                {[
                  '15+ Production REST APIs Implemented',
                  '10+ Android Native Screens Engineered',
                  'AICTE Google AI-ML Grade O Awardee',
                  'Sub-200ms Backend Latency Standards',
                  '5+ Tech Events Led as GDG Core Member',
                  'Active Practice in DSA & Systems Design'
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-xs font-medium text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Education Cards */}
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10">
              <h3 className="text-lg font-display font-bold text-white mb-4 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-cyan-400" />
                Academic Background
              </h3>

              <div className="space-y-4">
                {PROFILE_DATA.about.education.map((edu) => (
                  <div key={edu.institution} className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-purple-500/30 transition-all">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                      <h4 className="font-bold text-sm text-white">{edu.institution}</h4>
                      <span className="text-[11px] font-mono text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded-full border border-purple-500/20 w-fit">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 mb-1">{edu.degree}</p>
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                      Status: {edu.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </motion.div>

          {/* Right Column: 4 Engineering Pillars */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 grid grid-cols-1 gap-4"
          >
            <div className="text-xs font-mono text-purple-400 uppercase tracking-widest mb-1">
              ENGINEERING PILLARS
            </div>

            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="glass-panel-interactive p-5 rounded-2xl border border-white/10 group"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600/20 to-indigo-600/20 border border-purple-500/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5 text-purple-300" />
                    </div>
                    <h4 className="font-display font-bold text-base text-white group-hover:text-cyan-300 transition-colors">
                      {pillar.title}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed mb-3">
                    {pillar.desc}
                  </p>
                  <div className="text-[11px] font-mono text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded-md border border-purple-500/20">
                    {pillar.tech}
                  </div>
                </div>
              );
            })}
          </motion.div>

        </div>

      </div>
    </section>
  );
};

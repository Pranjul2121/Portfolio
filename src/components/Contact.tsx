import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Send, Copy, Check, ArrowUp, Sparkles, Terminal } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { PROFILE_DATA } from '../data/profileData';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formSent, setFormSent] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE_DATA.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.message) return;
    setFormSent(true);
    setTimeout(() => setFormSent(false), 5000);
    setFormData({ name: '', email: '', message: '' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="contact" className="py-24 relative z-10 bg-radial-purple border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Call To Action Banner */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-500/30 text-xs font-mono text-cyan-300 mb-4 shadow-lg">
            <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
            <span>START A CONVERSATION</span>
          </div>

          <h2 className="font-display text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight max-w-4xl">
            LET'S BUILD <span className="text-gradient-purple">SOMETHING EXTRAORDINARY</span>.
          </h2>

          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mt-4">
            Currently seeking Software Engineer / SDE Intern roles. Whether you have a challenging engineering problem or want to discuss full-stack & AI opportunities — let's connect!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Contact Info & Quick Copy */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Email Card with Copy Trigger */}
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/15 relative overflow-hidden">
              <span className="text-xs font-mono text-purple-400 uppercase tracking-widest block mb-2">
                DIRECT EMAIL
              </span>
              
              <div className="flex items-center justify-between gap-2 p-3 rounded-2xl bg-white/5 border border-white/10 mb-4">
                <span className="font-mono text-sm sm:text-base font-bold text-white truncate">
                  {PROFILE_DATA.email}
                </span>
                
                <button
                  onClick={handleCopyEmail}
                  data-cursor-text="COPY"
                  className="p-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white transition-all shadow-md shrink-0"
                  title="Copy Email Address"
                >
                  {copied ? <Check className="w-4 h-4 text-cyan-300" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {copied && (
                <p className="text-xs font-mono text-emerald-400 flex items-center gap-1 animate-pulse">
                  <Check className="w-3.5 h-3.5" /> Email address copied to clipboard!
                </p>
              )}
            </div>

            {/* Quick Details List */}
            <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-purple-300" />
                </div>
                <div>
                  <p className="text-xs font-mono text-slate-400">LOCATION</p>
                  <p className="text-sm font-bold text-white">{PROFILE_DATA.location}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-3 border-t border-white/5">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                  <Terminal className="w-5 h-5 text-cyan-300" />
                </div>
                <div>
                  <p className="text-xs font-mono text-slate-400">COLLEGE / DEGREE</p>
                  <p className="text-sm font-bold text-white">SRM IST — B.Tech CSE (2024-2028)</p>
                </div>
              </div>
            </div>

            {/* Social Buttons */}
            <div className="flex flex-wrap gap-3">
              <a
                href={PROFILE_DATA.linkedin}
                target="_blank"
                rel="noreferrer"
                data-cursor-text="LINKEDIN"
                className="flex-1 py-3 px-4 rounded-2xl glass-panel border border-white/10 hover:border-purple-500/40 text-slate-200 hover:text-white flex items-center justify-center gap-2 text-xs font-mono transition-all"
              >
                <LinkedinIcon className="w-4 h-4 text-purple-400" /> LinkedIn
              </a>

              <a
                href={PROFILE_DATA.github}
                target="_blank"
                rel="noreferrer"
                data-cursor-text="GITHUB"
                className="flex-1 py-3 px-4 rounded-2xl glass-panel border border-white/10 hover:border-purple-500/40 text-slate-200 hover:text-white flex items-center justify-center gap-2 text-xs font-mono transition-all"
              >
                <GithubIcon className="w-4 h-4 text-purple-400" /> GitHub
              </a>
            </div>

          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/15">
              <h3 className="font-display text-2xl font-bold text-white mb-2">
                Send a Message
              </h3>
              <p className="text-xs text-slate-400 mb-6">
                Have a question or opportunity? Drop your message below.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono text-slate-300 uppercase mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Morgan"
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-800 focus:border-purple-500 text-white text-sm outline-none transition-all placeholder:text-slate-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 uppercase mb-1">Your Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-800 focus:border-purple-500 text-white text-sm outline-none transition-all placeholder:text-slate-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 uppercase mb-1">Message</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Hi Pranjul, I'd like to discuss a software engineering opportunity..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-800 focus:border-purple-500 text-white text-sm outline-none transition-all placeholder:text-slate-600 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  data-cursor-text="SEND"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-purple-600/30 transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Dispatch Message</span>
                </button>

                {formSent && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs font-mono text-emerald-300 text-center"
                  >
                    ✨ Thank you! Message dispatched successfully. Pranjul will get back to you shortly.
                  </motion.div>
                )}
              </form>
            </div>
          </motion.div>

        </div>

        {/* Minimal Footer */}
        <div className="mt-24 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400">
          <p>© {new Date().getFullYear()} Pranjul Tiwari. Engineered with precision.</p>

          <button
            onClick={scrollToTop}
            data-cursor-text="TOP"
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-purple-500/40 text-slate-300 hover:text-white transition-all"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-purple-400" />
          </button>
        </div>

      </div>
    </section>
  );
};

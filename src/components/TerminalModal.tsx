import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, X, CornerDownLeft } from 'lucide-react';
import { PROFILE_DATA } from '../data/profileData';

interface TerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CommandLog {
  cmd: string;
  output: React.ReactNode;
}

export const TerminalModal: React.FC<TerminalModalProps> = ({ isOpen, onClose }) => {
  const [inputVal, setInputVal] = useState('');
  const [logs, setLogs] = useState<CommandLog[]>([
    {
      cmd: 'init',
      output: (
        <div className="space-y-1 text-xs font-mono text-purple-300">
          <p className="text-cyan-400 font-bold">⚡ Pranjul Tiwari CLI Developer Terminal v2.4</p>
          <p>Type <span className="text-emerald-400 font-bold">'help'</span> to see available commands or <span className="text-emerald-400 font-bold">'matrix'</span> for a secret stream.</p>
        </div>
      )
    }
  ]);
  const [matrixActive, setMatrixActive] = useState(false);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCmd = inputVal.trim().toLowerCase();
    if (!cleanCmd) return;

    let responseNode: React.ReactNode = null;

    switch (cleanCmd) {
      case 'help':
        responseNode = (
          <div className="space-y-1 text-xs font-mono text-slate-300">
            <p className="text-purple-400 font-bold">AVAILABLE COMMANDS:</p>
            <p><span className="text-cyan-400 font-bold">whoami</span> — Summary of Pranjul Tiwari</p>
            <p><span className="text-cyan-400 font-bold">skills</span> — Key programming languages & frameworks</p>
            <p><span className="text-cyan-400 font-bold">projects</span> — Key project impact statistics</p>
            <p><span className="text-cyan-400 font-bold">experience</span> — Internships & leadership history</p>
            <p><span className="text-cyan-400 font-bold">contact</span> — Direct email & social links</p>
            <p><span className="text-cyan-400 font-bold">hire</span> — Executive summary for recruiters</p>
            <p><span className="text-cyan-400 font-bold">matrix</span> — Toggle cyber code stream</p>
            <p><span className="text-cyan-400 font-bold">clear</span> — Clear screen log</p>
          </div>
        );
        break;

      case 'whoami':
        responseNode = (
          <div className="text-xs font-mono text-slate-300 space-y-1">
            <p><strong className="text-white">Name:</strong> {PROFILE_DATA.name}</p>
            <p><strong className="text-white">Role:</strong> Software Developer & AI/ML Engineer</p>
            <p><strong className="text-white">Education:</strong> SRM Institute of Science and Technology (B.Tech CSE 2024-2028)</p>
            <p><strong className="text-white">Location:</strong> {PROFILE_DATA.location}</p>
          </div>
        );
        break;

      case 'skills':
        responseNode = (
          <div className="text-xs font-mono text-slate-300 space-y-1">
            <p className="text-purple-400 font-bold">CORE SKILLSET:</p>
            <p>• Languages: Java, Python, C++, C#, SQL, C</p>
            <p>• Backend: ASP.NET Core, REST APIs, FastAPI, React.js, WebSockets</p>
            <p>• Mobile & DB: Android (Java/XML), SQL Server, PostgreSQL, MongoDB</p>
            <p>• AI/ML: TensorFlow, TensorFlow Lite, Keras, OpenCV, Computer Vision</p>
          </div>
        );
        break;

      case 'projects':
        responseNode = (
          <div className="text-xs font-mono text-slate-300 space-y-2">
            {PROFILE_DATA.projects.map(p => (
              <div key={p.id}>
                <p className="text-cyan-400 font-bold">[{p.category}] {p.title}</p>
                <p className="text-slate-400">Impact: {p.impact}</p>
              </div>
            ))}
          </div>
        );
        break;

      case 'experience':
        responseNode = (
          <div className="text-xs font-mono text-slate-300 space-y-2">
            {PROFILE_DATA.experiences.map((exp, i) => (
              <div key={i}>
                <p className="text-purple-300 font-bold">{exp.role} @ {exp.company}</p>
                <p className="text-slate-400">{exp.period} ({exp.type})</p>
              </div>
            ))}
          </div>
        );
        break;

      case 'contact':
        responseNode = (
          <div className="text-xs font-mono text-slate-300 space-y-1">
            <p><strong className="text-white">Email:</strong> {PROFILE_DATA.email}</p>
            <p><strong className="text-white">LinkedIn:</strong> {PROFILE_DATA.linkedin}</p>
            <p><strong className="text-white">GitHub:</strong> {PROFILE_DATA.github}</p>
          </div>
        );
        break;

      case 'hire':
        responseNode = (
          <div className="text-xs font-mono text-emerald-300 space-y-1 p-2 rounded bg-emerald-500/10 border border-emerald-500/20">
            <p className="font-bold">WHY HIRE PRANJUL TIWARI?</p>
            <p>1. Proven production experience across 4 software internships.</p>
            <p>2. Sub-200ms REST API latency standards with ASP.NET Core & SQL Server.</p>
            <p>3. AICTE Grade 'O' Outstanding score in Google AI-ML track.</p>
            <p>4. Strong problem solver in Data Structures & Algorithms.</p>
          </div>
        );
        break;

      case 'matrix':
        setMatrixActive(!matrixActive);
        responseNode = (
          <p className="text-xs font-mono text-cyan-400">
            Matrix stream state toggled to {!matrixActive ? 'ACTIVE' : 'INACTIVE'}.
          </p>
        );
        break;

      case 'clear':
        setLogs([]);
        setInputVal('');
        return;

      default:
        responseNode = (
          <p className="text-xs font-mono text-red-400">
            Command not recognized: '{cleanCmd}'. Type 'help' for available CLI commands.
          </p>
        );
    }

    setLogs(prev => [...prev, { cmd: cleanCmd, output: responseNode }]);
    setInputVal('');
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-2xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-3xl h-[520px] bg-[#07090E] rounded-2xl border border-purple-500/30 overflow-hidden flex flex-col shadow-2xl shadow-purple-950/60 relative"
        >
          {/* Terminal Window Bar */}
          <div className="px-4 py-3 bg-[#0D1017] border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80 cursor-pointer" onClick={onClose} />
              <span className="w-3 h-3 rounded-full bg-amber-500/80" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
              <span className="text-xs font-mono text-slate-300 ml-2 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-purple-400" /> pranjul-tiwari@dev-cli:~
              </span>
            </div>

            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white p-1 rounded hover:bg-white/5"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Matrix Background Effect when triggered */}
          {matrixActive && (
            <div className="absolute inset-0 top-10 pointer-events-none opacity-20 overflow-hidden text-[10px] font-mono text-cyan-400 leading-tight">
              {Array.from({ length: 40 }).map((_, i) => (
                <div key={i} className="whitespace-nowrap animate-pulse">
                  0101010010101010101001010101010101010101010101010101010100101010101
                </div>
              ))}
            </div>
          )}

          {/* Terminal Output Log Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 relative z-10 font-mono">
            {logs.map((log, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span className="text-purple-400 font-bold">$</span>
                  <span className="text-white font-bold">{log.cmd}</span>
                </div>
                <div className="pl-4">{log.output}</div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Command Prompt Input Bar */}
          <form
            onSubmit={handleCommand}
            className="p-3 bg-[#0B0E15] border-t border-white/10 flex items-center gap-2 relative z-10"
          >
            <span className="text-purple-400 font-mono font-bold text-sm">$</span>
            <input
              ref={inputRef}
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Type 'help', 'whoami', 'skills', 'projects', 'hire'..."
              className="flex-1 bg-transparent border-none outline-none font-mono text-xs text-white placeholder:text-slate-600"
            />
            <button
              type="submit"
              className="p-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs"
            >
              <CornerDownLeft className="w-3.5 h-3.5" />
            </button>
          </form>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};

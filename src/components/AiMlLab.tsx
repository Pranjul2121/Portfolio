import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Eye, Network, Brain, Activity, CheckCircle, Play, RefreshCw } from 'lucide-react';
import { soundFX } from '../utils/audioSynth';

export const AiMlLab: React.FC = () => {
  const [activeModule, setActiveModule] = useState(0);
  const [simulating, setSimulating] = useState(false);
  const [simProgress, setSimProgress] = useState(0);
  const [simOutput, setSimOutput] = useState<string[]>([]);

  const modules = [
    {
      title: "Computer Vision & Image Recognition",
      icon: Eye,
      tag: "OpenCV • TensorFlow • Image Classification",
      description: "Building neural image recognition pipelines for Android & desktop. Completed specialized AI Image Recognition projects and Google AI-ML track.",
      capabilities: [
        "TensorFlow Lite Android On-Device Model Deployment",
        "OpenCV Real-Time Video & Image Pre-processing",
        "Custom Object Detection & Neural Feature Extraction",
        "Grade 'O' (Outstanding) Google AI-ML Virtual Internship"
      ],
      codeSnippet: `import tensorflow as tf
from PIL import Image

# TensorFlow Lite Model Execution for Android
interpreter = tf.lite.Interpreter(model_path="model.tflite")
interpreter.allocate_tensors()

input_details = interpreter.get_input_details()
output_details = interpreter.get_output_details()
interpreter.set_tensor(input_details[0]['index'], processed_img)
interpreter.invoke()`
    },
    {
      title: "Natural Language Processing & Career AI",
      icon: Brain,
      tag: "NLP • Resume Parsing • Semantic Matching",
      description: "Engineered AI Career Intelligence Engine extracting developer candidate profiles with 85% accuracy and 30% higher job match relevance.",
      capabilities: [
        "Structured Resume Data Extraction (85% Accuracy)",
        "TF-IDF & Vector Similarity Job Matching Algorithm",
        "NLP Entity Extraction for Technical Skill Graphs",
        "Sub-250ms High-Throughput Inference Service"
      ],
      codeSnippet: `# Career AI Semantic Matcher
def compute_match_relevance(resume_vector, job_vector):
    similarity = np.dot(resume_vector, job_vector) / (
        np.linalg.norm(resume_vector) * np.linalg.norm(job_vector)
    )
    return float(similarity * 100)`
    },
    {
      title: "Intelligent Bug Prediction Engine",
      icon: Network,
      tag: "50K+ GitHub Repos • Deep Learning • Code Review",
      description: "Trained deep neural networks across 50,000+ GitHub repositories to predict software bugs and automate static code reviews with 82% accuracy.",
      capabilities: [
        "Trained on 50,000+ Open-Source GitHub Repositories",
        "82% Prediction Accuracy for Pre-merge Bug Detection",
        "60% Reduction in Manual Code Review Labor Effort",
        "AST Parsing & Syntax Tree Feature Engineering"
      ],
      codeSnippet: `# Deep Learning Bug Risk Assessor
model = tf.keras.Sequential([
    tf.keras.layers.Embedding(input_dim=VOCAB_SIZE, output_dim=128),
    tf.keras.layers.Bidirectional(tf.keras.layers.LSTM(64)),
    tf.keras.layers.Dense(32, activation='relu'),
    tf.keras.layers.Dense(1, activation='sigmoid')
])`
    }
  ];

  const handleRunSimulation = () => {
    soundFX.playClick();
    setSimulating(true);
    setSimProgress(0);
    setSimOutput([
      `[SYS_INIT] Loading ${modules[activeModule].title}...`,
      `[TENSORFLOW] Allocating device memory & weights...`
    ]);

    let step = 0;
    const interval = setInterval(() => {
      step += 25;
      setSimProgress(step);

      if (step === 25) {
        setSimOutput(prev => [...prev, `[PROCESSING] Computing feature matrix embeddings...`]);
      } else if (step === 50) {
        setSimOutput(prev => [...prev, `[INFERENCE] Forward pass through neural layers...`]);
      } else if (step === 75) {
        setSimOutput(prev => [...prev, `[VALIDATION] Calculating loss & precision score...`]);
      } else if (step >= 100) {
        clearInterval(interval);
        setSimulating(false);
        soundFX.playSuccess();
        setSimOutput(prev => [
          ...prev,
          `[SUCCESS] Inference completed in 184ms. Accuracy: 85.4% | Status: OPTIMAL`
        ]);
      }
    }, 400);
  };

  return (
    <section id="aiml-lab" className="py-24 relative z-10 bg-[#06070B] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-mono text-cyan-300 mb-3">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" /> 04 // AI / ML RESEARCH & LAB
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Intelligent <span className="text-gradient-purple">AI & Machine Learning</span> Infrastructure
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mt-2">
            Combining TensorFlow, OpenCV, Keras, and TensorFlow Lite for computer vision, NLP, and predictive software analysis.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full mt-4" />
        </div>

        {/* AI Lab Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Module Tabs */}
          <div className="lg:col-span-5 space-y-4">
            {modules.map((mod, idx) => {
              const Icon = mod.icon;
              const isSelected = activeModule === idx;
              return (
                <button
                  key={mod.title}
                  onClick={() => {
                    soundFX.playClick();
                    setActiveModule(idx);
                    setSimOutput([]);
                  }}
                  onMouseEnter={() => soundFX.playHover()}
                  data-cursor-text="MODULE"
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 group ${
                    isSelected
                      ? 'bg-gradient-to-r from-purple-900/50 to-indigo-900/40 border-purple-500/60 shadow-xl shadow-purple-950/40'
                      : 'glass-panel border-white/10 hover:border-purple-500/30'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      isSelected ? 'bg-purple-500 text-white' : 'bg-slate-800 text-purple-400'
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-base text-white group-hover:text-cyan-300 transition-colors">
                        {mod.title}
                      </h3>
                      <p className="text-[11px] font-mono text-purple-300">{mod.tag}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Module Deep-Dive Interactive Window */}
          <div className="lg:col-span-7">
            <motion.div
              key={activeModule}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/15 relative overflow-hidden"
            >
              <div className="flex flex-wrap items-center justify-between border-b border-white/10 pb-4 mb-4 gap-2">
                <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
                  <Activity className="w-4 h-4 animate-pulse" />
                  <span>AI_LAB_ENGINE // MODEL_0{activeModule + 1}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleRunSimulation}
                    disabled={simulating}
                    className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 text-white text-xs font-mono shadow-md hover:scale-105 transition-all disabled:opacity-50"
                  >
                    {simulating ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
                    <span>{simulating ? 'Simulating...' : 'Run Simulation'}</span>
                  </button>

                  <span className="text-[10px] font-mono bg-purple-500/10 border border-purple-500/20 text-purple-300 px-2.5 py-1 rounded-full">
                    TensorFlow Active
                  </span>
                </div>
              </div>

              <h3 className="font-display text-2xl font-bold text-white mb-2">
                {modules[activeModule].title}
              </h3>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                {modules[activeModule].description}
              </p>

              {/* Capabilities List */}
              <div className="space-y-2 mb-6">
                <p className="text-xs font-mono text-slate-400 uppercase tracking-widest">
                  Key Technical Capabilities:
                </p>
                {modules[activeModule].capabilities.map((cap) => (
                  <div key={cap} className="flex items-center gap-2 text-xs text-slate-200">
                    <CheckCircle className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>{cap}</span>
                  </div>
                ))}
              </div>

              {/* Live Interactive Simulation Progress Bar */}
              {simProgress > 0 && (
                <div className="mb-4 space-y-1">
                  <div className="flex justify-between text-[11px] font-mono text-cyan-300">
                    <span>Model Execution Progress</span>
                    <span>{simProgress}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-purple-500 to-cyan-400 transition-all duration-300" style={{ width: `${simProgress}%` }} />
                  </div>
                </div>
              )}

              {/* Simulated Code Terminal Box */}
              <div className="rounded-2xl bg-[#07090E] border border-slate-800 p-4 font-mono text-xs overflow-x-auto text-slate-300">
                <div className="flex items-center gap-1.5 mb-2 text-[10px] text-slate-500">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 font-mono text-slate-400">python_execution.py</span>
                </div>

                {simOutput.length > 0 ? (
                  <div className="space-y-1 text-emerald-400 text-[11px]">
                    {simOutput.map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                ) : (
                  <pre className="text-purple-300 text-[11px] leading-relaxed">
                    <code>{modules[activeModule].codeSnippet}</code>
                  </pre>
                )}
              </div>

            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
};

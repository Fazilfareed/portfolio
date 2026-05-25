import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Database, Cpu, ShieldAlert, ArrowRight } from 'lucide-react';
export const Research: React.FC = () => {
  return (
    <section id="research" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          className="mb-12">
          
          <h2 className="font-display text-3xl md:text-4xl font-bold text-text-primary flex items-center gap-4">
            <span className="text-accent-cyan font-mono text-xl">03.</span>
            Featured Research
            <div className="h-px bg-border flex-grow ml-4 max-w-xs" />
          </h2>
        </motion.div>

        <motion.div
          initial={{
            opacity: 0,
            y: 30
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          className="relative rounded-2xl bg-bg-card border border-accent-cyan/30 p-1 overflow-hidden group">
          
          {/* Glowing border effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-accent-cyan via-accent-violet to-accent-cyan opacity-20 group-hover:opacity-40 transition-opacity duration-500" />

          <div className="relative bg-bg-secondary rounded-xl p-6 md:p-10 h-full z-10 flex flex-col lg:flex-row gap-10 items-center">
            {/* Content */}
            <div className="flex-1 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 text-sm font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                </span>
                In Progress — 2025–Present
              </div>

              <h3 className="font-display text-2xl md:text-3xl font-bold text-text-primary">
                PSO-Enhanced Hybrid ML/DL Intrusion Detection System for IoT
                Networks
              </h3>

              <p className="text-text-secondary leading-relaxed">
                Designing a hybrid IDS combining traditional ML (Random Forest)
                and deep learning (CNN, LSTM) optimized via Particle Swarm
                Optimization (PSO) to secure resource-constrained IoT
                environments against modern cyber threats.
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {[
                '#MachineLearning',
                '#DeepLearning',
                '#IoTSecurity',
                '#PSO',
                '#CyberSecurity',
                '#CNN',
                '#LSTM',
                '#RandomForest'].
                map((tag) =>
                <span
                  key={tag}
                  className="text-xs font-mono text-accent-violet bg-accent-violet/10 px-2 py-1 rounded">
                  
                    {tag}
                  </span>
                )}
              </div>
            </div>

            {/* Architecture Diagram */}
            <div className="w-full lg:w-1/2 bg-bg-card rounded-xl p-6 border border-border relative overflow-hidden">
              <div className="absolute inset-0 bg-grid-pattern opacity-30" />

              <div className="relative z-10 flex flex-col items-center space-y-6">
                {/* IoT Devices */}
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-bg-secondary border border-border flex flex-col items-center">
                    <Activity className="text-accent-cyan mb-1" size={24} />
                    <span className="text-xs text-text-secondary">
                      IoT Nodes
                    </span>
                  </div>
                  <motion.div
                    animate={{
                      x: [0, 10, 0]
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity
                    }}>
                    
                    <ArrowRight className="text-border" />
                  </motion.div>
                  <div className="p-3 rounded-lg bg-bg-secondary border border-border flex flex-col items-center">
                    <Database className="text-accent-violet mb-1" size={24} />
                    <span className="text-xs text-text-secondary">
                      Data Stream
                    </span>
                  </div>
                </div>

                {/* Flow Line */}
                <div className="h-8 w-px bg-gradient-to-b from-border to-accent-cyan relative">
                  <motion.div
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-accent-cyan shadow-[0_0_10px_var(--accent-cyan)]"
                    animate={{
                      top: ['0%', '100%']
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'linear'
                    }} />
                  
                </div>

                {/* Core Model */}
                <div className="w-full p-4 rounded-xl border border-accent-cyan/50 bg-accent-cyan/5 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent-cyan to-transparent opacity-50" />
                  <div className="text-center text-sm font-medium text-accent-cyan mb-3">
                    Hybrid Model Core
                  </div>
                  <div className="flex justify-center gap-3">
                    <div className="px-3 py-1.5 rounded bg-bg-card border border-border text-xs">
                      Random Forest
                    </div>
                    <div className="px-3 py-1.5 rounded bg-bg-card border border-border text-xs">
                      +
                    </div>
                    <div className="px-3 py-1.5 rounded bg-bg-card border border-border text-xs">
                      CNN
                    </div>
                    <div className="px-3 py-1.5 rounded bg-bg-card border border-border text-xs">
                      +
                    </div>
                    <div className="px-3 py-1.5 rounded bg-bg-card border border-border text-xs">
                      LSTM
                    </div>
                  </div>
                </div>

                {/* Flow Line */}
                <div className="h-8 w-px bg-gradient-to-b from-accent-cyan to-accent-pink relative">
                  <motion.div
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-accent-pink shadow-[0_0_10px_var(--accent-pink)]"
                    animate={{
                      top: ['0%', '100%']
                    }}
                    transition={{
                      duration: 2,
                      delay: 1,
                      repeat: Infinity,
                      ease: 'linear'
                    }} />
                  
                </div>

                {/* Optimizer & Output */}
                <div className="flex items-center gap-4 w-full justify-center">
                  <div className="p-3 rounded-lg bg-bg-secondary border border-accent-pink/30 flex flex-col items-center relative group">
                    <div className="absolute inset-0 bg-accent-pink/10 rounded-lg animate-pulse" />
                    <Cpu
                      className="text-accent-pink mb-1 relative z-10"
                      size={24} />
                    
                    <span className="text-xs text-text-secondary relative z-10">
                      PSO Optimizer
                    </span>
                  </div>
                  <motion.div
                    animate={{
                      x: [0, 10, 0]
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: 0.5
                    }}>
                    
                    <ArrowRight className="text-border" />
                  </motion.div>
                  <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 flex flex-col items-center">
                    <ShieldAlert className="text-red-500 mb-1" size={24} />
                    <span className="text-xs text-red-500 font-medium">
                      Intrusion Alert
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>);

};
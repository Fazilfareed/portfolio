import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, ArrowRight, Cpu } from 'lucide-react';
import { RESEARCH } from '../data/portfolioData';
import { SectionHeader, SpotlightCard } from './MotionPrimitives';

export const Research: React.FC = () => {
  return (
    <section id="research" className="py-24 border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow="Research"
          title="Featured Undergraduate Research"
        />

        <SpotlightCard className="p-6 sm:p-8 lg:p-10">
          <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
              <div className="space-y-3 max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-subtle border border-accent-primary/25 text-accent-primary text-xs font-mono">
                  <Cpu size={13} />
                  {RESEARCH.status}
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-text-primary leading-snug">
                  {RESEARCH.title}
                </h3>
                <p className="text-xs font-mono text-text-muted">
                  {RESEARCH.institution}
                </p>
              </div>

              <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-bg-secondary/80 border border-border text-xs font-medium text-text-secondary shrink-0">
                <ShieldCheck size={16} className="text-accent-tertiary" />
                IoT Cyber Defense
              </div>
            </div>

            <p className="text-sm sm:text-base text-text-secondary leading-relaxed max-w-4xl">
              {RESEARCH.abstract}
            </p>

            {/* 4-Stage Architecture Pipeline with kinetic stagger */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
              {RESEARCH.pipeline.map((stage, idx) => (
                <motion.div
                  key={stage.step}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ delay: idx * 0.08, duration: 0.45 }}
                  whileHover={{ y: -4 }}
                  className="relative p-5 rounded-xl bg-bg-secondary/70 border border-border hover:border-accent-primary/40 transition-colors flex flex-col justify-between gap-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-accent-primary font-semibold">
                      STEP {stage.step}
                    </span>
                    {idx < RESEARCH.pipeline.length - 1 && (
                      <motion.div
                        animate={{ x: [0, 4, 0] }}
                        transition={{
                          duration: 1.8,
                          repeat: Infinity,
                          delay: idx * 0.25,
                        }}
                      >
                        <ArrowRight
                          size={14}
                          className="hidden lg:block text-accent-secondary"
                        />
                      </motion.div>
                    )}
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-sm text-text-primary mb-1">
                      {stage.title}
                    </h4>
                    <p className="text-xs text-text-secondary leading-relaxed">
                      {stage.detail}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
              {RESEARCH.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-md bg-bg-secondary/80 border border-border text-xs font-mono text-text-secondary"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
};
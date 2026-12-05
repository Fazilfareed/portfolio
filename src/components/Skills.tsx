import React from 'react';
import { motion } from 'framer-motion';
import { SKILL_GROUPS } from '../data/portfolioData';
import { SectionHeader, SpotlightCard } from './MotionPrimitives';

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          eyebrow="Technical Matrix"
          title="Skills & Technologies"
          description="Core languages, frameworks, AI/ML tooling, simulators, and infrastructure platforms used across research and production builds."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_GROUPS.map((group, idx) => (
            <SpotlightCard
              key={group.title}
              tilt
              delay={idx * 0.05}
              className="p-6"
            >
              <div className="space-y-4">
                <h3 className="font-display text-base font-semibold text-text-primary flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-accent-primary to-accent-secondary" />
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <motion.span
                      key={item}
                      whileHover={{ y: -2 }}
                      className="px-2.5 py-1 rounded-lg bg-bg-secondary/80 border border-border text-xs font-medium text-text-secondary hover:text-text-primary hover:border-accent-primary/50 transition-colors"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
};
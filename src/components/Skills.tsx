import React from 'react';
import { motion } from 'framer-motion';
import { SKILL_GROUPS } from '../data/portfolioData';

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          className="mb-12"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-accent-primary">
            06 / Technical Matrix
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-text-primary mt-2">
            Skills &amp; Technologies
          </h2>
          <p className="text-sm sm:text-base text-text-secondary mt-2 max-w-2xl">
            Core languages, frameworks, AI/ML tooling, simulators, and
            infrastructure platforms used across research and production builds.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: idx * 0.05 }}
              className="p-6 rounded-2xl bg-bg-card border border-border space-y-4"
            >
              <h3 className="font-display text-base font-semibold text-text-primary">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 rounded-lg bg-bg-secondary border border-border text-xs font-medium text-text-secondary hover:text-text-primary hover:border-accent-primary/40 transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
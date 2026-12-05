import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Award, BadgeCheck } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS } from '../data/portfolioData';

export const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-20 border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          className="mb-12"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-accent-primary">
            05 / Recognition
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-text-primary mt-2">
            Awards, Contests &amp; Certifications
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Awards & Competitive Programming */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-text-muted mb-2">
              <Trophy size={14} className="text-accent-primary" />
              Awards, Hackathons &amp; Workshops
            </div>

            <div className="rounded-2xl bg-bg-card border border-border divide-y divide-border">
              {ACHIEVEMENTS.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ delay: idx * 0.04 }}
                  className="p-4 sm:p-5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${
                        item.highlight ? 'bg-accent-primary' : 'bg-text-muted/50'
                      }`}
                    />
                    <div>
                      <h3 className="font-display text-sm sm:text-base font-semibold text-text-primary">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-text-secondary">
                        {item.category}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-text-muted shrink-0">
                    {item.year}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-text-muted mb-2">
              <Award size={14} className="text-accent-secondary" />
              Certifications &amp; E-Learning
            </div>

            <div className="space-y-3">
              {CERTIFICATIONS.map((cert, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ delay: idx * 0.06 }}
                  className="p-5 rounded-2xl bg-bg-card border border-border flex items-start justify-between gap-4 hover:border-accent-secondary/50 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-bg-secondary border border-border flex items-center justify-center shrink-0">
                      <BadgeCheck size={18} className="text-accent-secondary" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-text-primary">
                        {cert.title}
                      </h3>
                      <p className="text-sm text-text-secondary">{cert.issuer}</p>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-text-muted shrink-0">
                    {cert.year}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

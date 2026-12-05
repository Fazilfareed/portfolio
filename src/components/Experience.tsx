import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, HeartHandshake } from 'lucide-react';
import { EXPERIENCE, VOLUNTEERING } from '../data/portfolioData';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          className="mb-12"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-accent-primary">
            04 / Roles &amp; Leadership
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-text-primary mt-2">
            Experience &amp; Volunteering
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Work Experience */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-text-muted mb-2">
              <Briefcase size={14} className="text-accent-primary" />
              Academic &amp; Teaching Experience
            </div>

            {EXPERIENCE.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: idx * 0.06 }}
                className="p-6 rounded-2xl bg-bg-card border border-border space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-mono text-accent-primary">
                    {item.period}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-bg-secondary border border-border text-[11px] font-mono text-text-secondary">
                    {item.badge}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-text-primary">
                    {item.role}
                  </h3>
                  <div className="text-sm font-medium text-text-secondary mt-0.5">
                    {item.organization}
                  </div>
                </div>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Volunteering & Leadership */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-text-muted mb-2">
              <HeartHandshake size={14} className="text-accent-secondary" />
              Volunteering &amp; Leadership
            </div>

            <div className="rounded-2xl bg-bg-card border border-border divide-y divide-border">
              {VOLUNTEERING.map((vol, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ delay: idx * 0.06 }}
                  className="p-5 flex items-start justify-between gap-4"
                >
                  <div className="space-y-1">
                    <h3 className="font-display text-base font-semibold text-text-primary">
                      {vol.role}
                    </h3>
                    <p className="text-sm text-text-secondary">
                      {vol.organization}
                    </p>
                  </div>
                  <span className="text-xs font-mono text-text-muted shrink-0 pt-0.5">
                    {vol.period}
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
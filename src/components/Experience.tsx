import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, HeartHandshake } from 'lucide-react';
import { EXPERIENCE, VOLUNTEERING } from '../data/portfolioData';
import { SectionHeader, SpotlightCard } from './MotionPrimitives';

export const Experience: React.FC = () => {
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 80%', 'end 60%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="py-24 border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          eyebrow="Roles & Leadership"
          title="Experience & Volunteering"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Work Experience with Scroll-Driven Progress Spine */}
          <div ref={listRef} className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-text-muted mb-2">
              <Briefcase size={14} className="text-accent-primary" />
              Academic &amp; Teaching Experience
            </div>

            <div className="relative pl-6 space-y-4">
              {/* Static track */}
              <div className="absolute left-1.5 top-2 bottom-2 w-0.5 bg-border rounded-full" />
              {/* Scroll-animated gradient line */}
              <motion.div
                style={{ scaleY: lineScaleY, originY: 0 }}
                className="absolute left-1.5 top-2 bottom-2 w-0.5 bg-gradient-to-b from-accent-primary via-accent-secondary to-accent-tertiary rounded-full"
              />

              {EXPERIENCE.map((item, idx) => (
                <div key={idx} className="relative">
                  <span className="absolute -left-[22px] top-6 w-2.5 h-2.5 rounded-full bg-accent-primary ring-4 ring-bg-primary" />
                  <SpotlightCard delay={idx * 0.08} className="p-6">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-mono text-accent-primary">
                          {item.period}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-accent-subtle border border-accent-primary/20 text-[11px] font-mono text-accent-primary">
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
                    </div>
                  </SpotlightCard>
                </div>
              ))}
            </div>
          </div>

          {/* Volunteering & Leadership */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-text-muted mb-2">
              <HeartHandshake size={14} className="text-accent-secondary" />
              Volunteering &amp; Leadership
            </div>

            <SpotlightCard delay={0.1}>
              <div className="divide-y divide-border">
                {VOLUNTEERING.map((vol, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: 12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ delay: idx * 0.06 }}
                    className="p-5 flex items-start justify-between gap-4 hover:bg-bg-secondary/40 transition-colors"
                  >
                    <div className="space-y-1">
                      <h3 className="font-display text-base font-semibold text-text-primary">
                        {vol.role}
                      </h3>
                      <p className="text-sm text-text-secondary">
                        {vol.organization}
                      </p>
                    </div>
                    <span className="text-xs font-mono text-accent-secondary shrink-0 pt-0.5">
                      {vol.period}
                    </span>
                  </motion.div>
                ))}
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
};
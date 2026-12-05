import React from 'react';
import { GraduationCap, Globe } from 'lucide-react';
import { EDUCATION, PROFILE } from '../data/portfolioData';
import { SectionHeader, SpotlightCard } from './MotionPrimitives';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="Background"
          title="About & Academic Foundation"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Portrait & Bio Card */}
          <SpotlightCard className="lg:col-span-7 p-6 sm:p-8" delay={0.05}>
            <div className="flex flex-col justify-between gap-6 h-full">
              <div className="flex flex-col sm:flex-row gap-6 items-start">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-gradient-to-b from-accent-primary/25 via-accent-secondary/10 to-bg-secondary border border-border overflow-hidden shrink-0">
                  <img
                    src="/front_view_profile.png"
                    alt="Mohomad Fazil"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="space-y-3 text-text-secondary text-sm sm:text-base leading-relaxed">
                  {PROFILE.bio.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {/* Languages Bar */}
              <div className="pt-5 border-t border-border flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-text-muted">
                  <Globe size={14} className="text-accent-primary" />
                  Languages
                </div>
                <div className="flex flex-wrap gap-2">
                  {PROFILE.languages.map((lang) => (
                    <span
                      key={lang.name}
                      className="px-3 py-1 rounded-lg bg-bg-secondary/80 border border-border text-xs font-medium text-text-primary"
                    >
                      {lang.name}{' '}
                      <span className="text-text-muted">· {lang.level}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Education Cards */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {EDUCATION.map((edu, idx) => (
              <SpotlightCard
                key={edu.degree}
                tilt
                delay={0.1 + idx * 0.08}
                className="p-5 sm:p-6 flex-1"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-accent-primary">
                      <GraduationCap size={14} />
                      {edu.period}
                    </span>
                    <span className="text-xs font-mono text-text-muted">
                      {edu.institution}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-text-primary">
                    {edu.degree}
                  </h3>
                  <div className="inline-block px-2.5 py-0.5 rounded-md bg-accent-subtle border border-accent-primary/20 text-xs font-mono font-medium text-accent-primary">
                    {edu.highlights}
                  </div>
                  <p className="text-xs sm:text-sm text-text-secondary leading-relaxed pt-1">
                    {edu.details}
                  </p>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

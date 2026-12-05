import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Globe,
  UserCheck,
  ChevronDown,
  Mail,
  Phone,
} from 'lucide-react';
import { EDUCATION, PROFILE, REFEREES } from '../data/portfolioData';

export const About: React.FC = () => {
  const [showReferees, setShowReferees] = useState(false);

  return (
    <section id="about" className="py-20 border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          className="mb-12"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-accent-primary">
            01 / Background
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-text-primary mt-2">
            About &amp; Academic Foundation
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Portrait & Bio Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-bg-card border border-border flex flex-col justify-between gap-6"
          >
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-gradient-to-b from-accent-primary/20 to-bg-secondary border border-border overflow-hidden shrink-0">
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
                    className="px-3 py-1 rounded-lg bg-bg-secondary border border-border text-xs font-medium text-text-primary"
                  >
                    {lang.name}{' '}
                    <span className="text-text-muted">· {lang.level}</span>
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Education & Referees Bento Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: 0.08 }}
            className="lg:col-span-5 flex flex-col gap-4"
          >
            {EDUCATION.map((edu) => (
              <div
                key={edu.degree}
                className="p-5 sm:p-6 rounded-2xl bg-bg-card border border-border space-y-2"
              >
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
                <div className="text-xs font-medium text-accent-secondary">
                  {edu.highlights}
                </div>
                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                  {edu.details}
                </p>
              </div>
            ))}

            {/* Academic Referees Accordion */}
            <div className="rounded-2xl bg-bg-card border border-border overflow-hidden">
              <button
                type="button"
                onClick={() => setShowReferees((v) => !v)}
                className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-bg-secondary/50 transition-colors"
              >
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-text-primary">
                  <UserCheck size={16} className="text-accent-primary" />
                  Academic Referees ({REFEREES.length})
                </span>
                <ChevronDown
                  size={16}
                  className={`text-text-muted transition-transform ${
                    showReferees ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {showReferees && (
                <div className="px-5 pb-5 pt-2 border-t border-border space-y-4">
                  {REFEREES.map((ref) => (
                    <div key={ref.email} className="space-y-1 text-xs">
                      <div className="font-semibold text-text-primary text-sm">
                        {ref.name}
                      </div>
                      <div className="text-text-secondary">
                        {ref.role}, {ref.institution}
                      </div>
                      <div className="flex flex-wrap gap-4 pt-1 text-text-muted font-mono">
                        <a
                          href={`mailto:${ref.email}`}
                          className="inline-flex items-center gap-1 hover:text-accent-primary transition-colors"
                        >
                          <Mail size={12} />
                          {ref.email}
                        </a>
                        <a
                          href={`tel:${ref.phone}`}
                          className="inline-flex items-center gap-1 hover:text-accent-primary transition-colors"
                        >
                          <Phone size={12} />
                          {ref.phone}
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

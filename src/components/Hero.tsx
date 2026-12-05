import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { FOCUS_AREAS, PROFILE } from '../data/portfolioData';

export const Hero: React.FC = () => {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden"
    >
      {/* Subtle modern radial ambience */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-40 -z-10 flex justify-center overflow-hidden"
      >
        <div className="h-[420px] w-[820px] rounded-full bg-gradient-to-tr from-accent-primary/15 via-accent-secondary/10 to-transparent blur-3xl opacity-70" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-bg-card border border-border text-xs font-medium text-text-secondary">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              {PROFILE.availability}
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary tracking-tight leading-[1.08]">
                Hi, I&apos;m{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-primary to-accent-secondary">
                  {PROFILE.name}
                </span>
                .
              </h1>
              <p className="text-lg sm:text-xl font-medium text-text-primary/90">
                {PROFILE.headline}
              </p>
            </div>

            <p className="text-base sm:text-lg text-text-secondary max-w-2xl leading-relaxed">
              {PROFILE.heroSummary}
            </p>

            {/* Quick Location & University */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-text-muted font-mono">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles size={14} className="text-accent-primary" />
                {PROFILE.university} · CGPA {PROFILE.cgpa}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} className="text-accent-secondary" />
                {PROFILE.shortLocation}
              </span>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => scrollTo('#projects')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent-primary text-bg-primary font-semibold text-sm hover:opacity-90 transition-all shadow-sm"
              >
                Explore Projects
                <ArrowRight size={16} />
              </button>

              <a
                href={PROFILE.cvUrl}
                download
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-bg-card border border-border text-text-primary font-medium text-sm hover:border-accent-primary/60 transition-colors"
              >
                <Download size={16} className="text-accent-primary" />
                Download CV
              </a>

              <div className="flex items-center gap-2 pl-1">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-10 h-10 rounded-xl bg-bg-card border border-border flex items-center justify-center text-text-secondary hover:text-text-primary hover:border-accent-primary/50 transition-colors"
                >
                  <Github size={18} />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 rounded-xl bg-bg-card border border-border flex items-center justify-center text-text-secondary hover:text-text-primary hover:border-accent-primary/50 transition-colors"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Email"
                  className="w-10 h-10 rounded-xl bg-bg-card border border-border flex items-center justify-center text-text-secondary hover:text-text-primary hover:border-accent-primary/50 transition-colors"
                >
                  <Mail size={18} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Studio Portrait & Focus Bento */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl bg-bg-card border border-border overflow-hidden shadow-sm">
              {/* Studio Portrait Frame */}
              <div className="relative h-72 sm:h-80 bg-gradient-to-b from-accent-primary/15 via-bg-secondary to-bg-card flex items-end justify-center overflow-hidden border-b border-border">
                <div className="absolute inset-0 bg-dot-grid opacity-40" />
                <img
                  src="/side_view_profile.png"
                  alt="Mohomad Fazil"
                  className="relative z-10 h-full w-auto object-contain object-bottom pt-4 select-none"
                />
              </div>

              {/* Focus Highlights */}
              <div className="p-5 space-y-3">
                <div className="text-[11px] font-mono uppercase tracking-wider text-text-muted">
                  Current Focus
                </div>
                <div className="space-y-2.5">
                  {FOCUS_AREAS.map((area) => (
                    <div
                      key={area.title}
                      className="flex items-start gap-2.5 text-sm"
                    >
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent-primary shrink-0" />
                      <div>
                        <span className="font-semibold text-text-primary">
                          {area.title}:{' '}
                        </span>
                        <span className="text-text-secondary">{area.detail}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4"
        >
          {PROFILE.metrics.map((metric) => (
            <div
              key={metric.label}
              className="p-4 sm:p-5 rounded-2xl bg-bg-card border border-border"
            >
              <div className="font-display text-2xl sm:text-3xl font-bold text-text-primary">
                {metric.value}
                <span className="text-accent-primary text-lg sm:text-xl font-semibold">
                  {metric.suffix}
                </span>
              </div>
              <div className="text-xs sm:text-sm text-text-secondary mt-1">
                {metric.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

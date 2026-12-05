import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  ChevronDown,
} from 'lucide-react';
import { FOCUS_AREAS, PROFILE } from '../data/portfolioData';
import { SpotlightCard } from './MotionPrimitives';

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const leftY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const rightY = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-[94vh] flex items-center pt-24 pb-16 lg:pt-28 lg:pb-20 overflow-hidden"
    >
      {/* Ambient Aurora Mesh */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-32 left-1/4 h-[460px] w-[620px] rounded-full bg-accent-primary/15 blur-[120px]" />
        <div className="absolute top-20 right-1/6 h-[380px] w-[520px] rounded-full bg-accent-secondary/15 blur-[120px]" />
      </div>

      <motion.div
        style={{ opacity: heroOpacity }}
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div
            style={{ y: leftY }}
            className="lg:col-span-7 space-y-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-surface border border-border text-xs font-medium text-text-secondary"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-tertiary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-tertiary" />
              </span>
              {PROFILE.availability}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="space-y-3"
            >
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary tracking-tight leading-[1.06]">
                Building intelligent{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-primary via-accent-secondary to-accent-tertiary">
                  AI &amp; Full-Stack
                </span>{' '}
                systems.
              </h1>
              <p className="text-lg sm:text-xl font-medium text-text-primary/90">
                {PROFILE.name} — {PROFILE.headline}
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="text-base sm:text-lg text-text-secondary max-w-2xl leading-relaxed"
            >
              {PROFILE.heroSummary}
            </motion.p>

            {/* Metadata Pills */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22 }}
              className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-mono text-text-secondary"
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass-surface border border-border">
                <Sparkles size={14} className="text-accent-primary" />
                {PROFILE.university} · CGPA {PROFILE.cgpa}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass-surface border border-border">
                <MapPin size={14} className="text-accent-secondary" />
                {PROFILE.shortLocation}
              </span>
            </motion.div>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <motion.button
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollTo('#projects')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-accent-primary to-accent-secondary text-white font-semibold text-sm shadow-lg shadow-accent-primary/20 transition-all"
              >
                Explore Projects
                <ArrowRight size={16} />
              </motion.button>

              <motion.a
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                href={PROFILE.cvUrl}
                download
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass-surface border border-border text-text-primary font-medium text-sm hover:border-accent-primary/60 transition-colors"
              >
                <Download size={16} className="text-accent-primary" />
                Download CV
              </motion.a>

              <div className="flex items-center gap-2 pl-1">
                {[
                  { icon: Github, href: PROFILE.github, label: 'GitHub' },
                  { icon: Linkedin, href: PROFILE.linkedin, label: 'LinkedIn' },
                  {
                    icon: Mail,
                    href: `mailto:${PROFILE.email}`,
                    label: 'Email',
                  },
                ].map((s) => {
                  const Icon = s.icon;
                  return (
                    <motion.a
                      key={s.label}
                      whileHover={{ y: -2, scale: 1.05 }}
                      href={s.href}
                      target={s.label === 'Email' ? undefined : '_blank'}
                      rel={
                        s.label === 'Email' ? undefined : 'noopener noreferrer'
                      }
                      aria-label={s.label}
                      className="w-10 h-10 rounded-xl glass-surface border border-border flex items-center justify-center text-text-secondary hover:text-accent-primary hover:border-accent-primary/50 transition-colors"
                    >
                      <Icon size={17} />
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: 3D Tilt Spotlight Portrait Card */}
          <motion.div style={{ y: rightY }} className="lg:col-span-5">
            <SpotlightCard tilt className="shadow-2xl shadow-black/20">
              <div className="relative h-72 sm:h-80 bg-gradient-to-b from-accent-primary/20 via-accent-secondary/10 to-transparent flex items-end justify-center overflow-hidden border-b border-border">
                <div className="absolute inset-0 bg-dot-grid opacity-50" />
                {/* Subtle radial backlight behind cutout */}
                <div className="absolute bottom-0 w-56 h-56 rounded-full bg-accent-primary/25 blur-3xl" />
                <motion.img
                  initial={{ opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  src="/side_view_profile.png"
                  alt="Mohomad Fazil"
                  className="relative z-10 h-full w-auto object-contain object-bottom pt-4 select-none drop-shadow-[0_12px_24px_rgba(0,0,0,0.35)]"
                />
              </div>

              <div className="p-5 sm:p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-accent-primary">
                    Active Focus Areas
                  </span>
                  <span className="text-[11px] font-mono text-text-muted">
                    73 Credits · Honors
                  </span>
                </div>
                <div className="space-y-2.5">
                  {FOCUS_AREAS.map((area) => (
                    <div
                      key={area.title}
                      className="flex items-start gap-2.5 text-sm"
                    >
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-accent-primary to-accent-tertiary shrink-0" />
                      <div>
                        <span className="font-semibold text-text-primary">
                          {area.title}:{' '}
                        </span>
                        <span className="text-text-secondary">
                          {area.detail}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>

        {/* Metrics Strip */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {PROFILE.metrics.map((metric, idx) => (
            <SpotlightCard key={metric.label} tilt delay={0.1 + idx * 0.05}>
              <div className="p-4 sm:p-5">
                <div className="font-display text-2xl sm:text-3xl font-bold text-text-primary">
                  {metric.value}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-primary to-accent-secondary text-lg sm:text-xl font-semibold">
                    {metric.suffix}
                  </span>
                </div>
                <div className="text-xs sm:text-sm text-text-secondary mt-1">
                  {metric.label}
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.button
        type="button"
        onClick={() => scrollTo('#about')}
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        aria-label="Scroll to About"
        className="hidden md:flex absolute bottom-5 left-1/2 -translate-x-1/2 text-text-muted hover:text-accent-primary transition-colors"
      >
        <ChevronDown size={22} />
      </motion.button>
    </section>
  );
};

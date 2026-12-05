import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Github,
  ExternalLink,
  Search,
  X,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Layers,
} from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
} from '../data/portfolioData';
import { SectionHeader, SpotlightCard } from './MotionPrimitives';

export const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCat =
        activeCategory === 'All' || project.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.tech.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, searchQuery]);

  const isDefaultAllView =
    activeCategory === 'All' && searchQuery.trim() === '' && !showAll;
  const visibleProjects = isDefaultAllView
    ? filteredProjects.slice(0, 9)
    : filteredProjects;

  return (
    <section id="projects" className="py-24 border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-2">
          <SectionHeader
            index="03"
            eyebrow="Selected & Complete Work"
            title={`Projects (${PROJECTS.length})`}
            description="Production web portals, AI & voice automation, network infrastructure, mobile apps, and hardware prototypes built across academic & independent work."
          />

          {/* Search Bar */}
          <div className="relative w-full md:w-64 mb-12">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tech or project..."
              aria-label="Search projects"
              className="w-full pl-9 pr-8 py-2.5 rounded-xl glass-surface border border-border text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-primary transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary"
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Animated Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {PROJECT_CATEGORIES.map((category) => {
            const count =
              category === 'All'
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === category).length;
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-colors border ${
                  active
                    ? 'text-white border-transparent font-semibold'
                    : 'glass-surface border-border text-text-secondary hover:text-text-primary hover:border-accent-primary/40'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-accent-primary to-accent-secondary -z-10"
                  />
                )}
                {category}
                <span
                  className={`ml-1.5 font-mono text-[11px] ${
                    active ? 'opacity-85' : 'text-text-muted'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Grid */}
        {visibleProjects.length === 0 ? (
          <div className="p-12 rounded-2xl glass-surface border border-border text-center space-y-2">
            <p className="text-text-primary font-medium">
              No projects match &ldquo;{searchQuery}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('All');
              }}
              className="text-xs font-mono text-accent-primary hover:underline"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, idx) => (
                <SpotlightCard
                  key={project.id}
                  tilt
                  delay={Math.min(idx * 0.04, 0.24)}
                  onClick={() => setSelectedProject(project)}
                  className="cursor-pointer p-6 flex flex-col"
                >
                  <div className="flex flex-col justify-between gap-5 h-full">
                    <div className="space-y-3">
                      {/* Top Row */}
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-mono text-accent-primary">
                          {project.year} · {project.category}
                        </span>
                        <div
                          className="flex items-center gap-2"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.title} GitHub`}
                              className="text-text-muted hover:text-accent-primary transition-colors p-1"
                            >
                              <Github size={16} />
                            </a>
                          )}
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.title} Live Link`}
                              className="text-text-muted hover:text-accent-primary transition-colors p-1"
                            >
                              <ExternalLink size={16} />
                            </a>
                          )}
                        </div>
                      </div>

                      {/* Title */}
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-lg font-semibold text-text-primary group-hover:text-accent-primary transition-colors leading-snug">
                          {project.title}
                        </h3>
                        <ArrowUpRight
                          size={16}
                          className="text-text-muted group-hover:text-accent-primary shrink-0 mt-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </div>

                      {/* Summary */}
                      <p className="text-sm text-text-secondary leading-relaxed line-clamp-3">
                        {project.summary}
                      </p>
                    </div>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-border">
                      {project.tech.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-md bg-bg-secondary/80 border border-border text-[11px] font-mono text-text-secondary"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.tech.length > 4 && (
                        <span className="px-2 py-0.5 rounded-md bg-bg-secondary/80 text-[11px] font-mono text-text-muted">
                          +{project.tech.length - 4}
                        </span>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Expand / Collapse All Button */}
        {activeCategory === 'All' &&
          searchQuery.trim() === '' &&
          filteredProjects.length > 9 && (
            <div className="mt-10 flex justify-center">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl glass-surface border border-border text-sm font-medium text-text-primary hover:border-accent-primary/60 transition-colors"
              >
                {showAll ? (
                  <>
                    Show Fewer Projects
                    <ChevronUp size={16} />
                  </>
                ) : (
                  <>
                    View All {filteredProjects.length} Projects
                    <ChevronDown size={16} />
                  </>
                )}
              </motion.button>
            </div>
          )}
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-2xl glass-surface border border-border p-6 sm:p-8 shadow-2xl max-h-[85vh] overflow-y-auto space-y-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-accent-primary">
                    <span>{selectedProject.year}</span>
                    <span>·</span>
                    <span>{selectedProject.category}</span>
                    {selectedProject.role && (
                      <>
                        <span>·</span>
                        <span className="text-text-muted">
                          {selectedProject.role}
                        </span>
                      </>
                    )}
                  </div>
                  <h3 className="font-display text-2xl font-bold text-text-primary">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="w-9 h-9 rounded-lg bg-bg-secondary border border-border flex items-center justify-center text-text-secondary hover:text-text-primary shrink-0"
                  aria-label="Close modal"
                >
                  <X size={18} />
                </button>
              </div>

              <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                {selectedProject.description}
              </p>

              {selectedProject.highlights.length > 0 && (
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-text-muted">
                    <Layers size={14} className="text-accent-primary" />
                    Architecture &amp; Highlights
                  </div>
                  <ul className="space-y-2">
                    {selectedProject.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-text-secondary"
                      >
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-accent-primary to-accent-secondary shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="space-y-2">
                <div className="text-xs font-mono uppercase tracking-wider text-text-muted">
                  Tech Stack
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-lg bg-bg-secondary/80 border border-border text-xs font-mono text-text-primary"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {(selectedProject.github || selectedProject.liveUrl) && (
                <div className="pt-4 border-t border-border flex flex-wrap gap-3">
                  {selectedProject.github && (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-accent-primary to-accent-secondary text-white text-sm font-semibold hover:opacity-90 transition-opacity"
                    >
                      <Github size={16} />
                      View Repository
                    </a>
                  )}
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-bg-secondary border border-border text-sm font-medium text-text-primary hover:border-accent-primary/50"
                    >
                      <ExternalLink size={16} />
                      Live Preview
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

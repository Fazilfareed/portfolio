import React from "react";
import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  return (
    <footer className="relative border-t border-border bg-bg-secondary/50 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          {/* Logo */}

          <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg shadow-brand-cyan/20 group-hover:shadow-brand-cyan/40 transition-all overflow-hidden">
            <img
              src="/FF_logo_mohomad_fazil.svg"
              alt="FF Logo"
              className="w-10 h-10 object-contain"
            />
          </div>
          {/* Mini Nav */}
          <div className="flex flex-wrap justify-center gap-6 text-sm font-medium text-text-secondary">
            <a
              href="#about"
              className="hover:text-accent-cyan transition-colors"
            >
              About
            </a>
            <a
              href="#projects"
              className="hover:text-accent-cyan transition-colors"
            >
              Projects
            </a>
            <a
              href="#experience"
              className="hover:text-accent-cyan transition-colors"
            >
              Experience
            </a>
            <a
              href="#contact"
              className="hover:text-accent-cyan transition-colors"
            >
              Contact
            </a>
          </div>
        </div>

        <div className="h-px w-full bg-border mb-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-text-secondary">
          <p>
            Designed & Built by{" "}
            <span className="text-text-primary font-medium">Mohomad Fazil</span>{" "}
            · 2026
          </p>
        </div>
      </div>

      {/* Back to top button */}
      <motion.button
        initial={{
          opacity: 0,
        }}
        whileInView={{
          opacity: 1,
        }}
        viewport={{
          margin: "0px 0px -200px 0px",
        }}
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-12 h-12 rounded-full bg-bg-card border border-border flex items-center justify-center text-text-secondary hover:text-accent-cyan hover:border-accent-cyan hover:shadow-glow transition-all z-50 group"
        aria-label="Back to top"
      >
        <ArrowUp
          size={24}
          className="group-hover:-translate-y-1 transition-transform"
        />
      </motion.button>
    </footer>
  );
};

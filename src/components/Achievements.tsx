import React from "react";
import { motion } from "framer-motion";
import { Trophy, Award, Medal, Star, Laptop, Users } from "lucide-react";
const ACHIEVEMENTS = [
  {
    title: "First Runner-Up",
    event: "UOJ Coders v4.0",
    year: "2025",
    icon: Trophy,
  },
  {
    title: "Champions (Team)",
    event: "Inter-Faculty Carrom",
    year: "2023",
    icon: Medal,
  },
];

const PARTICIPATION = [
  {
    title: "Participant",
    event: "IEEE Xtreme 19.0",
    year: "2025",
    icon: Star,
  },
  {
    title: "Participant",
    event: "IEEE Xtreme 17.0",
    year: "2023",
    icon: Star,
  },
  {
    title: "Participant",
    event: "YarlITHub Coding Competition",
    year: "2024",
    icon: Star,
  },
];

const WORKSHOPS = [
  {
    title: "Participant",
    event: "Yarl Insight 2.0 (MERN Stack Summer School)",
    year: "2025",
    icon: Star,
  },
  {
    title: "Participant",
    event: "SL Student Workshop in CS",
    year: "2023 & 2025",
    icon: Star,
  },
];

const CERTIFICATIONS = [
  {
    title: "IT Essentials",
    issuer: "Cisco Networking Academy",
    year: "2025",
  },
  {
    title: "Ethical Hacking",
    issuer: "Hacking.lk",
    year: "2026",
  },
  {
    title: "AI/ML for Beginners",
    issuer: "SLIIT",
    year: "2026",
  },
];

export const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          className="mb-12"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-text-primary flex items-center gap-4">
            <span className="text-accent-cyan font-mono text-xl">06.</span>
            Achievements & Certifications
            <div className="h-px bg-border flex-grow ml-4 max-w-xs" />
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Achievements */}
          <div>
            <h3 className="font-display text-2xl font-bold text-text-primary mb-6 flex items-center gap-3">
              <Trophy className="text-accent-yellow-500" />
              Achievements
            </h3>
            <div className="space-y-4">
              {ACHIEVEMENTS.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{
                      opacity: 0,
                      x: -20,
                    }}
                    whileInView={{
                      opacity: 1,
                      x: 0,
                    }}
                    viewport={{
                      once: true,
                    }}
                    transition={{
                      delay: index * 0.1,
                    }}
                    className="flex items-center gap-4 p-4 rounded-xl bg-bg-card border border-border hover:border-accent-cyan/70 hover:shadow-glow transition-all group"
                  >
                    <div className="w-12 h-12 rounded-full bg-bg-secondary flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className="text-accent-cyan" size={20} />
                    </div>
                    <div className="flex-grow">
                      <h4 className="font-bold text-text-primary group-hover:text-accent-cyan transition-colors">
                        {item.title}
                      </h4>
                      <div className="text-sm text-text-secondary">
                        {item.event}
                      </div>
                    </div>
                    <div className="text-xs font-mono text-text-secondary/50">
                      {item.year}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <h3 className="font-display text-2xl font-bold text-text-primary mt-12 mb-6 flex items-center gap-3">
              <Users className="text-accent-green" />
              Participation
            </h3>
            <div className="space-y-4">
              {PARTICIPATION.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{
                      opacity: 0,
                      x: -20,
                    }}
                    whileInView={{
                      opacity: 1,
                      x: 0,
                    }}
                    viewport={{
                      once: true,
                    }}
                    transition={{
                      delay: index * 0.1,
                    }}
                    className="flex items-center gap-4 p-4 rounded-xl bg-bg-card border border-border hover:border-accent-violet/50 hover:shadow-[0_0_15px_var(--accent-violet)] transition-all group"
                  >
                    <div className="w-12 h-12 rounded-full bg-bg-secondary flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className="text-accent-green" size={20} />
                    </div>
                    <div className="flex-grow">
                      <h4 className="font-bold text-text-primary group-hover:text-accent-green transition-colors">
                        {item.title}
                      </h4>
                      <div className="text-sm text-text-secondary"></div>
                      {item.event}
                    </div>
                    <div className="text-xs font-mono text-text-secondary/50">
                      {item.year}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right: Certifications */}
          <div>
            <h3 className="font-display text-2xl font-bold text-text-primary mb-6 flex items-center gap-3">
              <Award className="text-accent-violet" />
              Certifications
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CERTIFICATIONS.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    delay: index * 0.1,
                  }}
                  className="p-6 rounded-xl bg-bg-card border border-border relative overflow-hidden group hover:border-accent-violet/50 hover:shadow-[0_0_15px_var(--accent-violet)] transition-all"
                >
                  <div className="absolute top-0 right-0 w-16 h-16 bg-accent-violet/10 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-150" />
                  <Award
                    className="text-accent-violet mb-4 relative z-10"
                    size={28}
                  />

                  <h4 className="font-bold text-text-primary mb-2 relative z-10">
                    {cert.title}
                  </h4>
                  <div className="text-sm text-text-secondary relative z-10">
                    {cert.issuer}
                  </div>
                  <div className="mt-4 text-xs font-mono text-accent-violet relative z-10">
                    {cert.year}
                  </div>
                </motion.div>
              ))}
            </div>

            <h3 className="font-display text-2xl font-bold text-text-primary mt-12 mb-6 flex items-center gap-3">
              <Laptop className="text-accent-blue" />
              Workshops & Training
            </h3>
            <div className="space-y-4">
              {WORKSHOPS.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{
                      opacity: 0,
                      x: -20,
                    }}
                    whileInView={{
                      opacity: 1,
                      x: 0,
                    }}
                    viewport={{
                      once: true,
                    }}
                    transition={{
                      delay: index * 0.1,
                    }}
                    // p-6 rounded-xl bg-bg-card border border-border relative overflow-hidden hover:border-accent-cyan/50 hover:shadow-glow
                    className="flex items-center gap-4 p-4 rounded-xl bg-bg-card border border-border group hover:border-accent-cyan/50 hover:shadow-glow transition-all"
                  >
                    <div className="w-12 h-12 rounded-full bg-bg-secondary flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className="text-accent-blue" size={20} />
                    </div>
                    <div className="flex-grow">
                      <h4 className="font-bold text-text-primary group-hover:text-accent-cyan transition-colors">
                        {item.title}
                      </h4>
                      <div className="text-sm text-text-secondary"></div>
                      {item.event}
                    </div>
                    <div className="text-xs font-mono text-text-secondary/50">
                      {item.year}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
const STATS = [
  {
    label: "CGPA",
    value: 3.78,
    suffix: " / 4.0",
    icon: "🎓",
    isFloat: true,
  },
  {
    label: "Projects Built",
    value: 8,
    suffix: "+",
    icon: "📦",
    isFloat: false,
  },
  {
    label: "First Runner-Up",
    value: 1,
    suffix: "",
    icon: "🏆",
    isFloat: false,
  },
  {
    label: "Python Mentor",
    value: 2,
    suffix: "×",
    icon: "👨‍🏫",
    isFloat: false,
  },
];

const CountUp: React.FC<{
  end: number;
  isFloat?: boolean;
  duration?: number;
}> = ({ end, isFloat = false, duration = 2 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "-50px",
  });
  useEffect(() => {
    if (!isInView) return;
    let startTime: number;
    let animationFrame: number;
    const updateCount = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      // Ease out quad
      const easeProgress = progress * (2 - progress);
      const currentCount = easeProgress * end;
      setCount(currentCount);
      if (progress < 1) {
        animationFrame = requestAnimationFrame(updateCount);
      } else {
        setCount(end);
      }
    };
    animationFrame = requestAnimationFrame(updateCount);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, isInView]);
  return (
    <span ref={ref}>{isFloat ? count.toFixed(2) : Math.floor(count)}</span>
  );
};
export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative">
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
            margin: "-100px",
          }}
          className="mb-16"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-text-primary flex items-center gap-4">
            <span className="text-accent-cyan font-mono text-xl">01.</span>
            About Me
            <div className="h-px bg-border flex-grow ml-4 max-w-xs" />
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Image & Status */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{
              once: true,
            }}
            className="lg:col-span-4 flex flex-col items-center"
          >
            <div className="relative group">
              {/* Hexagon Frame */}
              <div
                className="w-65 h-95 bg-bg-secondary relative z-10 flex items-center justify-center overflow-hidden transition-transform duration-500 group-hover:scale-105"
                style={{
                  clipPath:
                    "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/20 to-accent-violet/20 z-20 mix-blend-overlay group-hover:opacity-0 transition-opacity duration-500" />
                <img
                  src="/front view profile.png"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Glowing background outline */}
              <div
                className="absolute inset-[-4px] bg-gradient-to-br from-accent-cyan to-accent-violet z-0 opacity-50 blur-md group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  clipPath:
                    "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                }}
              />
            </div>

            <div className="mt-8 px-4 py-2 rounded-full bg-bg-card border border-border shadow-glow flex items-center gap-2 text-sm font-medium">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              Open to Opportunities
            </div>
          </motion.div>

          {/* Right: Bio & Stats */}
          <div className="lg:col-span-8 space-y-8">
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
              className="text-text-secondary text-lg leading-relaxed space-y-4"
            >
              <p>
                I'm a Computer Science undergraduate passionate about building
                systems that think — from hybrid ML/DL intrusion detection
                models for IoT networks to full-stack finance applications.
              </p>
              <p>
                I mentor students, compete in coding contests, and lead teams.
                My approach combines academic rigor with practical engineering
                to solve complex problems efficiently.
              </p>

              <div className="pt-2">
                <p className="text-sm text-text-secondary mb-2">Languages</p>

                <div className="flex flex-wrap gap-3">
                  <span className="px-3 py-1 rounded-full bg-bg-card border border-border text-sm">
                    English • Fluent
                  </span>
                  <span className="px-3 py-1 rounded-full bg-bg-card border border-border text-sm">
                    Sinhala • Native
                  </span>
                  <span className="px-3 py-1 rounded-full bg-bg-card border border-border text-sm">
                    Tamil • Conversational
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Stat Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
              {STATS.map((stat, index) => (
                <motion.div
                  key={stat.label}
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
                  className="p-4 rounded-xl bg-bg-card border border-border hover:border-accent-cyan/50 hover:shadow-glow transition-all group"
                >
                  <div className="text-2xl mb-2 group-hover:scale-110 transition-transform origin-left">
                    {stat.icon}
                  </div>
                  <div className="font-display text-2xl font-bold text-text-primary">
                    <CountUp end={stat.value} isFloat={stat.isFloat} />
                    <span className="text-accent-cyan">{stat.suffix}</span>
                  </div>
                  <div className="text-xs text-text-secondary mt-1">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

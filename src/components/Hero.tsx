import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Download, ArrowRight, ChevronDown } from "lucide-react";
const ROLES = [
  "CS Researcher",
  "Software Engineer",
  "Full-Stack Developer",
  "ML Engineer",
  "Competitive Programmer",
  "Python Mentor",
  "Quality Assurance Enthusiast",
];

// Simple Canvas Particle Background for the "circuit nodes" effect
const ParticleBackground: React.FC = () => {
  useEffect(() => {
    const canvas = document.getElementById("hero-canvas") as HTMLCanvasElement;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
    }[] = [];
    let animationFrameId: number;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };
    const initParticles = () => {
      particles = [];
      const numParticles = Math.min(Math.floor(window.innerWidth / 15), 100);
      for (let i = 0; i < numParticles; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          radius: Math.random() * 1.5 + 0.5,
        });
      }
    };
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      // Get CSS variable color for particles
      const isDark = document.documentElement.classList.contains("dark");
      const color = isDark ? "rgba(0, 245, 255, " : "rgba(8, 145, 178, ";
      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${color}0.5)`;
        ctx.fill();
        // Connect nodes
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `${color}${0.2 * (1 - dist / 150)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });
      animationFrameId = requestAnimationFrame(draw);
    };
    window.addEventListener("resize", resize);
    resize();
    draw();
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);
  return (
    <canvas id="hero-canvas" className="absolute inset-0 z-0 opacity-50" />
  );
};
export const Hero: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  // Typewriter effect logic
  useEffect(() => {
    const currentRole = ROLES[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;
    if (!isDeleting && displayedRole === currentRole) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayedRole === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    } else {
      const nextStr = isDeleting
        ? currentRole.substring(0, displayedRole.length - 1)
        : currentRole.substring(0, displayedRole.length + 1);
      timeout = setTimeout(
        () => setDisplayedRole(nextStr),
        isDeleting ? 50 : 100,
      );
    }
    return () => clearTimeout(timeout);
  }, [displayedRole, isDeleting, roleIndex]);
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      <ParticleBackground />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div
          initial={{
            opacity: 0,
            y: 50,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
          }}
          className="flex flex-col items-start space-y-6"
        >
          <div className="inline-block px-4 py-1.5 rounded-full border border-border bg-bg-secondary/50 backdrop-blur-sm text-accent-cyan font-mono text-sm">
            Hello Aliens, I'm
          </div>

          <h1 className="font-display text-5xl md:text-7xl font-bold text-text-primary tracking-tight">
            MOHOMAD <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-accent-violet drop-shadow-[0_0_15px_rgba(0,245,255,0.5)]">
              FAZIL
            </span>
          </h1>

          <div className="h-8 text-xl md:text-2xl font-medium text-text-secondary flex items-center">
            <span className="mr-2">&gt;</span>
            <span className="text-accent-pink">{displayedRole}</span>
            <span className="w-0.5 h-6 bg-accent-pink ml-1 animate-pulse" />
          </div>

          <p className="text-text-secondary text-lg max-w-xl leading-relaxed">
            Building intelligent systems at the intersection of Machine
            Learning, IoT Security, and Full-Stack Development.
            <br />
            <span className="text-text-primary font-medium mt-2 block">
              University of Jaffna · CGPA 3.78/4.0
            </span>
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href="/Mohomad_Fazil_CV.pdf"
              download
              className="flex items-center gap-2 px-6 py-3 rounded-lg bg-accent-cyan text-bg-primary font-semibold hover:shadow-[0_0_20px_var(--accent-cyan)] transition-all hover:-translate-y-1"
            >
              <Download size={20} />
              Download CV
            </a>

            <button
              onClick={() => scrollTo("#projects")}
              className="flex items-center gap-2 px-6 py-3 rounded-lg border border-border bg-bg-card/50 backdrop-blur-sm text-text-primary hover:border-accent-violet hover:shadow-[0_0_15px_var(--accent-violet)] transition-all hover:-translate-y-1"
            >
              View My Work
              <ArrowRight size={20} />
            </button>
            <button
              onClick={() => scrollTo("#contact")}
              className="flex items-center gap-2 px-6 py-3 rounded-lg text-text-secondary hover:text-accent-cyan transition-colors"
            >
              Let's Connect
            </button>
          </div>
        </motion.div>

        {/* Right Content - Orbiting Avatar */}
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.8,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 1,
            delay: 0.2,
          }}
          className="hidden lg:flex justify-center items-center relative h-[500px]"
        >
          {/* Central Avatar Ring */}
          <div className="relative w-100 h-100 rounded-full border-2 border-accent-cyan/30 flex items-center justify-center shadow-[inset_0_0_50px_rgba(0,245,255,0.2),0_0_50px_rgba(0,245,255,0.2)]">
            <div className="w-90 h-90 rounded-full overflow-hidden border-2 border-accent-violet/50 bg-bg-secondary flex items-center justify-center">
              {/* Placeholder for actual image */}
              <img
                src="/front_view_profile.png"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Orbiting Icons */}
            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-[-40px] rounded-full border border-border border-dashed"
            >
              {/* Python */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-bg-card rounded-full flex items-center justify-center border border-border shadow-glow">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg"
                  alt="Python"
                  className="w-6 h-6"
                />
              </div>
              {/* React */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-12 h-12 bg-bg-card rounded-full flex items-center justify-center border border-border shadow-glow">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
                  alt="React"
                  className="w-6 h-6"
                />
              </div>
              {/* Docker */}
              <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-bg-card rounded-full flex items-center justify-center border border-border shadow-glow">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg"
                  alt="Docker"
                  className="w-6 h-6"
                />
              </div>
              {/* MongoDB */}
              <div className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-bg-card rounded-full flex items-center justify-center border border-border shadow-glow">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg"
                  alt="MongoDB"
                  className="w-6 h-6"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{
          y: [0, 10, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-text-secondary cursor-pointer hover:text-accent-cyan transition-colors"
        onClick={() => scrollTo("#about")}
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
};

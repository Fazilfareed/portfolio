import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, Folder } from "lucide-react";
const CATEGORIES = [
  "All",
  "ML/AI",
  "Web/Full-Stack",
  "Mobile",
  "IoT/Hardware",
  "Systems",
];

const PROJECTS = [
  {
    id: 1,
    title: "PSO-Enhanced Hybrid IDS for IoT",
    year: "2025–Present",
    category: "ML/AI",
    description:
      "Designing a hybrid IDS combining traditional ML (Random Forest) and deep learning (CNN, LSTM) optimized via Particle Swarm Optimization (PSO).",
    tech: ["Random Forest", "CNN", "LSTM", "PSO"],
    featured: true,
    // github: "#",
  },
  {
    id: 2,
    title: "Bandwidth Optimization via Data Caching",
    year: "2026",
    category: "Systems",
    description:
      "Developed a local cache server for a lab network to optimize bandwidth usage and reduce latency for frequently accessed resources.",
    tech: ["Networking", "Caching", "Linux"],
    github:
      "https://github.com/Fazilfareed/Bandwidth-Optimization-Through-Data-Caching.git",
  },
  {
    id: 3,
    title: "PaySync – Finance Management System",
    year: "2025",
    category: "Web/Full-Stack",
    description:
      "A comprehensive finance management system built as a full-stack developer, enabling users to track expenses and manage budgets.",
    tech: ["MERN Stack", "React Native"],
    github:
      "https://github.com/Fazilfareed/backend-PaySync-MicroService-Finance.git",
    // demo: "#",
  },
  {
    id: 4,
    title: "Inventory Management System",
    year: "2024",
    category: "Web/Full-Stack",
    description:
      "Web-based inventory management solution with PDF reporting capabilities for tracking stock levels and generating invoices.",
    tech: ["PHP", "MySQL", "JavaScript", "FPDF"],
    github: "https://github.com/Fazilfareed/InventoryManagementSystem-DCS.git",
  },
  {
    id: 5,
    title: "To-Do Mobile Application",
    year: "2024",
    category: "Mobile",
    description:
      "A cross-platform mobile application for task management with local storage and intuitive UI.",
    tech: ["React Native"],
    github: "https://github.com/Fazilfareed/ToDoAppTest.git",
  },
  {
    id: 6,
    title: "IoT Defected Cookie Detection System",
    year: "2024",
    category: "IoT/Hardware",
    description:
      "An AI-powered edge computing system that identifies defective cookies on a production line using machine learning.",
    tech: ["ML", "Edge Computing", "Docker", "Ubuntu WSL"],
    // github: "#",
  },
  {
    id: 7,
    title: "Bluetooth RC Car",
    year: "2023",
    category: "IoT/Hardware",
    description:
      "Designed and built a Bluetooth-controlled remote car using Arduino, initially simulated in TinkerCAD.",
    tech: ["Arduino", "Bluetooth", "TinkerCAD"],
    // github: "#",
  },
  {
    id: 8,
    title: "Tic Tac Toe Desktop App",
    year: "2023",
    category: "Systems",
    description:
      "A classic Tic Tac Toe game built as a desktop application focusing on Object-Oriented Programming principles.",
    tech: ["Java", "Eclipse", "OOP"],
    github: "https://github.com/Fazilfareed/Tic-Tac-Toe.git",
  },
];

const getCategoryColor = (category: string) => {
  switch (category) {
    case "ML/AI":
      return "bg-accent-violet";
    case "Web/Full-Stack":
      return "bg-accent-cyan";
    case "Mobile":
      return "bg-accent-pink";
    case "IoT/Hardware":
      return "bg-green-500";
    case "Systems":
      return "bg-yellow-500";
    default:
      return "bg-border";
  }
};
export const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const filteredProjects = PROJECTS.filter(
    (project) => activeFilter === "All" || project.category === activeFilter,
  );
  return (
    <section id="projects" className="py-24 relative">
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
            <span className="text-accent-cyan font-mono text-xl">04.</span>
            Projects
            <div className="h-px bg-border flex-grow ml-4 max-w-xs" />
          </h2>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-12">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${activeFilter === category ? "bg-accent-cyan text-bg-primary shadow-[0_0_15px_var(--accent-cyan)]" : "bg-bg-card border border-border text-text-secondary hover:text-text-primary hover:border-accent-cyan/50"}`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{
                  opacity: 0,
                  scale: 0.9,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.9,
                }}
                transition={{
                  duration: 0.3,
                }}
                className="group relative flex flex-col h-full rounded-xl bg-bg-card border border-border overflow-hidden hover:-translate-y-2 transition-transform duration-300"
              >
                {/* Top Border Color */}
                <div
                  className={`h-1 w-full ${getCategoryColor(project.category)}`}
                />

                {/* Hover Glow */}
                <div className="absolute inset-0 bg-gradient-to-b from-accent-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div className="p-6 flex flex-col flex-grow relative z-10">
                  <div className="flex justify-between items-start mb-4">
                    <Folder className="text-accent-cyan" size={32} />
                    <div className="flex gap-3">
                      {project.github && (
                        <a
                          href={project.github}
                          className="text-text-secondary hover:text-accent-cyan transition-colors"
                          aria-label="GitHub Repository"
                        >
                          <Github size={20} />
                        </a>
                      )}
                      {/* {project.demo && (
                        <a
                          href={project.demo}
                          className="text-text-secondary hover:text-accent-cyan transition-colors"
                          aria-label="Live Demo"
                        >
                          <ExternalLink size={20} />
                        </a>
                      )} */}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-display text-xl font-bold text-text-primary group-hover:text-accent-cyan transition-colors">
                      {project.title}
                    </h3>
                    {project.featured && (
                      <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-accent-violet/20 text-accent-violet rounded border border-accent-violet/30">
                        Featured
                      </span>
                    )}
                  </div>

                  <div className="text-xs font-mono text-text-secondary mb-4">
                    {project.year} · {project.category}
                  </div>

                  <p className="text-text-secondary text-sm mb-6 flex-grow">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono text-text-secondary bg-bg-secondary px-2 py-1 rounded border border-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

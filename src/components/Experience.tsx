import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GraduationCap, Briefcase } from 'lucide-react';
const TIMELINE_DATA = [
{
  id: 1,
  type: 'education',
  title: 'G.C.E. A/L',
  institution: 'Badulla Central College',
  date: '2020',
  details: 'Mathematics Stream · 1A 2C · Z-score: 1.0644',
  icon: GraduationCap
},
{
  id: 2,
  type: 'education',
  title: 'BSc (Hons) Computer Science',
  institution: 'University of Jaffna',
  date: 'Jun 2022 – Present',
  details: 'CGPA: 3.78/4.0 · 73 Credits completed',
  icon: GraduationCap
},
{
  id: 3,
  type: 'experience',
  title: 'Python Practical Assistant',
  institution: 'UoJ CS Dept',
  date: 'Feb – Apr 2025',
  details: 'Mentored students in Python for problem solving',
  icon: Briefcase
},
{
  id: 4,
  type: 'experience',
  title: 'Python Practical Assistant',
  institution: 'UoJ CS Dept',
  date: 'Feb – May 2026',
  details: 'Second appointment — continued mentoring role',
  icon: Briefcase
}];

export const Experience: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center']
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          className="mb-16">
          
          <h2 className="font-display text-3xl md:text-4xl font-bold text-text-primary flex items-center gap-4">
            <span className="text-accent-cyan font-mono text-xl">05.</span>
            Experience & Education
            <div className="h-px bg-border flex-grow ml-4 max-w-xs" />
          </h2>
        </motion.div>

        <div ref={containerRef} className="relative max-w-4xl mx-auto">
          {/* Central Line (Desktop) / Left Line (Mobile) */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2" />

          {/* Animated Glowing Line */}
          <motion.div
            className="absolute left-8 md:left-1/2 top-0 w-px bg-gradient-to-b from-accent-cyan via-accent-violet to-accent-cyan -translate-x-1/2 shadow-[0_0_10px_var(--accent-cyan)]"
            style={{
              height: lineHeight
            }} />
          

          <div className="space-y-12">
            {TIMELINE_DATA.map((item, index) => {
              const isEven = index % 2 === 0;
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className="relative flex items-center md:justify-between flex-col md:flex-row">
                  
                  {/* Timeline Node */}
                  <motion.div
                    initial={{
                      scale: 0,
                      opacity: 0
                    }}
                    whileInView={{
                      scale: 1,
                      opacity: 1
                    }}
                    viewport={{
                      once: true,
                      margin: '-100px'
                    }}
                    className="absolute left-8 md:left-1/2 w-10 h-10 rounded-full bg-bg-secondary border-2 border-accent-cyan flex items-center justify-center -translate-x-1/2 z-10 shadow-glow">
                    
                    <Icon size={18} className="text-accent-cyan" />
                    {/* Pulsing ring */}
                    <div className="absolute inset-0 rounded-full border border-accent-cyan animate-ping opacity-50" />
                  </motion.div>

                  {/* Content Card */}
                  <motion.div
                    initial={{
                      opacity: 0,
                      x: isEven ? -50 : 50,
                      y: 20
                    }}
                    whileInView={{
                      opacity: 1,
                      x: 0,
                      y: 0
                    }}
                    viewport={{
                      once: true,
                      margin: '-50px'
                    }}
                    className={`w-full md:w-[calc(50%-3rem)] pl-20 md:pl-0 ${isEven ? 'md:pr-12 md:text-right' : 'md:pl-12 md:ml-auto'}`}>
                    
                    <div className="p-6 rounded-xl bg-bg-card border border-border hover:border-accent-cyan/50 hover:shadow-glow transition-all relative group overflow-hidden">
                      {/* Hover gradient */}
                      <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                      <div className="relative z-10">
                        <span className="text-accent-cyan font-mono text-sm mb-2 block">
                          {item.date}
                        </span>
                        <h3 className="font-display text-xl font-bold text-text-primary mb-1">
                          {item.title}
                        </h3>
                        <div className="text-text-secondary font-medium mb-3">
                          {item.institution}
                        </div>
                        <p className="text-text-secondary/80 text-sm">
                          {item.details}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </div>);

            })}
          </div>
        </div>
      </div>
    </section>);

};
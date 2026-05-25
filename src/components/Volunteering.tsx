import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Users, Calendar, HeartHandshake } from 'lucide-react';
const VOLUNTEERING = [
{
  role: 'Membership Development Committee',
  organization: 'IEEE Student Branch',
  date: 'Feb 2023 – Feb 2024',
  icon: Users,
  color: 'var(--accent-cyan)'
},
{
  role: 'Volunteer',
  organization: 'Career Fair 2025',
  date: '2025',
  icon: Calendar,
  color: 'var(--accent-violet)'
},
{
  role: 'Team Lead – Decoration Team',
  organization: 'DCS Got Talent 2025',
  date: '2025',
  icon: HeartHandshake,
  color: 'var(--accent-pink)'
}];

export const Volunteering: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  return (
    <section className="py-24 relative bg-bg-secondary/30 border-y border-border">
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
          className="mb-12">
          
          <h2 className="font-display text-3xl md:text-4xl font-bold text-text-primary flex items-center gap-4">
            <span className="text-accent-cyan font-mono text-xl">07.</span>
            Volunteering & Leadership
            <div className="h-px bg-border flex-grow ml-4 max-w-xs" />
          </h2>
        </motion.div>

        {/* Horizontal Scroll Container */}
        <div
          ref={scrollRef}
          className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory hide-scrollbar"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none'
          }}>
          
          {VOLUNTEERING.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  scale: 0.9
                }}
                whileInView={{
                  opacity: 1,
                  scale: 1
                }}
                viewport={{
                  once: true
                }}
                transition={{
                  delay: index * 0.1
                }}
                className="min-w-[300px] md:min-w-[400px] snap-center flex-shrink-0 p-8 rounded-2xl bg-bg-card border border-border relative overflow-hidden group hover:shadow-glow transition-all"
                style={
                {
                  '--hover-color': item.color
                } as React.CSSProperties
                }>
                
                {/* Background Gradient */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(circle at top right, ${item.color}, transparent 70%)`
                  }} />
                

                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 bg-bg-secondary border border-border group-hover:scale-110 transition-transform"
                  style={{
                    color: item.color,
                    borderColor: `color-mix(in srgb, ${item.color} 30%, transparent)`
                  }}>
                  
                  <Icon size={28} />
                </div>

                <h3 className="font-display text-xl font-bold text-text-primary mb-2">
                  {item.role}
                </h3>
                <div className="text-text-secondary font-medium mb-4">
                  {item.organization}
                </div>
                <div className="text-xs font-mono text-text-secondary/60">
                  {item.date}
                </div>
              </motion.div>);

          })}
        </div>
      </div>
    </section>);

};
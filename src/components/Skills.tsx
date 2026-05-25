import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
const SKILL_CATEGORIES = [
'All',
'Languages',
'Frameworks',
'Tools',
'Databases',
'OS & Simulators',
'Soft Skills'];

const SKILLS_DATA = [
// Languages
{
  name: 'Python',
  category: 'Languages',
  icon: 'python/python-original.svg',
  rating: 5
},
{
  name: 'Java',
  category: 'Languages',
  icon: 'java/java-original.svg',
  rating: 4
},
{
  name: 'JavaScript',
  category: 'Languages',
  icon: 'javascript/javascript-original.svg',
  rating: 4
},
{
  name: 'C++',
  category: 'Languages',
  icon: 'cplusplus/cplusplus-original.svg',
  rating: 3
},
// Frameworks
{
  name: 'React',
  category: 'Frameworks',
  icon: 'react/react-original.svg',
  rating: 4
},
{
  name: 'Node.js',
  category: 'Frameworks',
  icon: 'nodejs/nodejs-original.svg',
  rating: 4
},
{
  name: 'Express',
  category: 'Frameworks',
  icon: 'express/express-original.svg',
  rating: 4
},
// Databases
{
  name: 'MongoDB',
  category: 'Databases',
  icon: 'mongodb/mongodb-original.svg',
  rating: 4
},
{
  name: 'MySQL',
  category: 'Databases',
  icon: 'mysql/mysql-original.svg',
  rating: 4
},
// Tools
{
  name: 'VS Code',
  category: 'Tools',
  icon: 'vscode/vscode-original.svg',
  rating: 5
},
{
  name: 'Docker',
  category: 'Tools',
  icon: 'docker/docker-original.svg',
  rating: 3
},
{
  name: 'Git',
  category: 'Tools',
  icon: 'git/git-original.svg',
  rating: 4
},
{
  name: 'GitHub',
  category: 'Tools',
  icon: 'github/github-original.svg',
  rating: 4,
  isDarkInvert: true
},
{
  name: 'Postman',
  category: 'Tools',
  icon: 'postman/postman-original.svg',
  rating: 4
},
// OS & Simulators
{
  name: 'Ubuntu',
  category: 'OS & Simulators',
  icon: 'ubuntu/ubuntu-original.svg',
  rating: 4
},
{
  name: 'Kali Linux',
  category: 'OS & Simulators',
  icon: 'linux/linux-original.svg',
  rating: 3
}];

const SOFT_SKILLS = [
'Problem Solving',
'Critical Thinking',
'Leadership',
'Academic Mentoring',
'Project Management'];

export const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState('All');
  const filteredSkills = SKILLS_DATA.filter(
    (skill) => activeTab === 'All' || skill.category === activeTab
  );
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Subtle floating background elements */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        {[...Array(5)].map((_, i) =>
        <motion.div
          key={i}
          className="absolute text-accent-cyan/20 font-mono text-6xl"
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight
          }}
          animate={{
            y: [null, Math.random() * -100 - 50],
            x: [null, Math.random() * 100 - 50],
            rotate: [0, 360]
          }}
          transition={{
            duration: 20 + Math.random() * 10,
            repeat: Infinity,
            repeatType: 'reverse'
          }}>
          
            {['{}', '<>', '()', '[]', ';'][i]}
          </motion.div>
        )}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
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
            <span className="text-accent-cyan font-mono text-xl">02.</span>
            Skills & Tech Stack
            <div className="h-px bg-border flex-grow ml-4 max-w-xs" />
          </h2>
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-12">
          {SKILL_CATEGORIES.map((category) =>
          <button
            key={category}
            onClick={() => setActiveTab(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${activeTab === category ? 'bg-accent-cyan text-bg-primary shadow-[0_0_15px_var(--accent-cyan)]' : 'bg-bg-card border border-border text-text-secondary hover:text-text-primary hover:border-accent-cyan/50'}`}>
            
              {category}
            </button>
          )}
        </div>

        {/* Tech Skills Grid */}
        {activeTab !== 'Soft Skills' &&
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          
            <AnimatePresence mode="popLayout">
              {filteredSkills.map((skill) =>
            <motion.div
              key={skill.name}
              layout
              initial={{
                opacity: 0,
                scale: 0.8
              }}
              animate={{
                opacity: 1,
                scale: 1
              }}
              exit={{
                opacity: 0,
                scale: 0.8
              }}
              transition={{
                duration: 0.3
              }}
              className="group relative flex flex-col items-center p-6 rounded-xl bg-bg-card border border-border hover:border-accent-cyan hover:shadow-glow transition-all">
              
                  <div className="w-12 h-12 mb-4 flex items-center justify-center">
                    <img
                  src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${skill.icon}`}
                  alt={skill.name}
                  className={`w-full h-full object-contain ${skill.isDarkInvert ? 'dark:invert' : ''} group-hover:scale-110 transition-transform`} />
                
                  </div>
                  <span className="text-sm font-medium text-text-primary">
                    {skill.name}
                  </span>

                  {/* Tooltip */}
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1 bg-bg-secondary border border-border rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20 shadow-lg flex gap-1">
                    {[...Array(5)].map((_, i) =>
                <span
                  key={i}
                  className={
                  i < skill.rating ?
                  'text-accent-cyan' :
                  'text-text-secondary/30'
                  }>
                  
                        ★
                      </span>
                )}
                  </div>
                </motion.div>
            )}
            </AnimatePresence>
          </motion.div>
        }

        {/* Soft Skills */}
        {(activeTab === 'All' || activeTab === 'Soft Skills') &&
        <motion.div
          layout
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          className="mt-12">
          
            {activeTab === 'All' &&
          <h3 className="text-xl font-display font-semibold mb-6 text-text-primary">
                Soft Skills
              </h3>
          }
            <div className="flex flex-wrap gap-4">
              {SOFT_SKILLS.map((skill, index) =>
            <motion.div
              key={skill}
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
              transition={{
                delay: index * 0.1
              }}
              className="px-6 py-3 rounded-lg bg-bg-card border border-border text-text-primary font-medium hover:border-accent-violet hover:shadow-[0_0_15px_var(--accent-violet)] transition-all flex items-center gap-2"
              style={{
                clipPath: 'polygon(10% 0, 100% 0, 90% 100%, 0% 100%)'
              }}>
              
                  <span className="w-2 h-2 rounded-full bg-accent-violet animate-pulse" />
                  {skill}
                </motion.div>
            )}
            </div>
          </motion.div>
        }
      </div>
    </section>);

};
import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Phone } from 'lucide-react';
const SOCIAL_LINKS = [
{
  icon: Github,
  href: 'https://github.com/Fazilfareed',
  label: 'GitHub'
},
{
  icon: Linkedin,
  href: 'https://linkedin.com/in/mohomad-fazil',
  label: 'LinkedIn'
},
{
  icon: Mail,
  href: 'mailto:fazilfrd9@gmail.com',
  label: 'Email'
},
{
  icon: Phone,
  href: 'tel:+94729755982',
  label: 'Phone'
}];

export const SocialSidebar: React.FC = () => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        x: -50
      }}
      animate={{
        opacity: 1,
        x: 0
      }}
      transition={{
        delay: 1.5,
        duration: 0.8
      }}
      className="hidden lg:flex fixed left-6 bottom-0 flex-col items-center z-40">
      
      <div className="flex flex-col space-y-6 mb-6">
        {SOCIAL_LINKS.map((link, index) => {
          const Icon = link.icon;
          return (
            <motion.a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-secondary hover:text-accent-cyan transition-colors relative group"
              whileHover={{
                y: -5,
                scale: 1.1
              }}
              aria-label={link.label}>
              
              <Icon
                size={24}
                className="group-hover:drop-shadow-[0_0_8px_var(--accent-cyan)]" />
              
              <span className="absolute left-full ml-4 px-2 py-1 bg-bg-card border border-border rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                {link.label}
              </span>
            </motion.a>);

        })}
      </div>
      <div className="w-px h-24 bg-gradient-to-b from-border to-transparent" />
    </motion.div>);

};
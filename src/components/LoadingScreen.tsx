import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
export const LoadingScreen: React.FC<{
  onComplete: () => void;
}> = ({ onComplete }) => {
  const [isVisible, setIsVisible] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 800); // Wait for exit animation
    }, 1500);
    return () => clearTimeout(timer);
  }, [onComplete]);
  return (
    <AnimatePresence>
      {isVisible &&
      <motion.div
        initial={{
          opacity: 1
        }}
        exit={{
          opacity: 0
        }}
        transition={{
          duration: 0.8,
          ease: 'easeInOut'
        }}
        className="fixed inset-0 z-[99999] flex items-center justify-center bg-bg-primary">
        
          <motion.div
          initial={{
            scale: 0.8,
            opacity: 0
          }}
          animate={{
            scale: [0.8, 1.1, 1],
            opacity: 1,
            textShadow: [
            '0 0 0px var(--accent-cyan)',
            '0 0 40px var(--accent-cyan)',
            '0 0 20px var(--accent-cyan)']

          }}
          transition={{
            duration: 1.2,
            ease: 'easeOut'
          }}
          className="font-display text-7xl md:text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-accent-violet">
          
            MF
          </motion.div>
        </motion.div>
      }
    </AnimatePresence>);

};
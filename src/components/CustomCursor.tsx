import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
interface Point {
  x: number;
  y: number;
  id: number;
}
export const CustomCursor: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({
    x: 0,
    y: 0
  });
  const [trail, setTrail] = useState<Point[]>([]);
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    // Only show on desktop
    if (window.innerWidth < 768) return;
    setIsVisible(true);
    let pointId = 0;
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY
      });
      setTrail((prevTrail) => {
        const newTrail = [
        ...prevTrail,
        {
          x: e.clientX,
          y: e.clientY,
          id: pointId++
        }];

        if (newTrail.length > 15) {
          return newTrail.slice(newTrail.length - 15);
        }
        return newTrail;
      });
    };
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
      target.tagName.toLowerCase() === 'a' ||
      target.tagName.toLowerCase() === 'button' ||
      target.closest('a') ||
      target.closest('button') ||
      target.closest('.cursor-pointer'))
      {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };
    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);
  useEffect(() => {
    if (!isVisible) return;
    const interval = setInterval(() => {
      setTrail((prevTrail) => {
        if (prevTrail.length > 0) {
          return prevTrail.slice(1);
        }
        return prevTrail;
      });
    }, 50);
    return () => clearInterval(interval);
  }, [isVisible]);
  if (!isVisible) return null;
  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-4 h-4 rounded-full bg-accent-cyan pointer-events-none z-[9999] mix-blend-difference"
        style={{
          boxShadow: '0 0 10px var(--accent-cyan), 0 0 20px var(--accent-cyan)'
        }}
        animate={{
          x: mousePosition.x - 8,
          y: mousePosition.y - 8,
          scale: isHovering ? 2 : 1
        }}
        transition={{
          type: 'spring',
          stiffness: 500,
          damping: 28,
          mass: 0.5
        }} />
      
      <AnimatePresence>
        {trail.map((point, index) =>
        <motion.div
          key={point.id}
          className="fixed top-0 left-0 w-2 h-2 rounded-full bg-accent-violet pointer-events-none z-[9998]"
          initial={{
            opacity: 0.8,
            scale: 1
          }}
          animate={{
            opacity: 0,
            scale: 0
          }}
          exit={{
            opacity: 0,
            scale: 0
          }}
          transition={{
            duration: 0.5
          }}
          style={{
            x: point.x - 4,
            y: point.y - 4,
            boxShadow: '0 0 5px var(--accent-violet)'
          }} />

        )}
      </AnimatePresence>
    </>);

};
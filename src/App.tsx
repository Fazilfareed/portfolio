import { useEffect, useState, createElement } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Research } from './components/Research';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Achievements } from './components/Achievements';
import { Volunteering } from './components/Volunteering';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgress } from './components/ScrollProgress';
import { LoadingScreen } from './components/LoadingScreen';
import { SocialSidebar } from './components/SocialSidebar';
export function App() {
  const [isLoading, setIsLoading] = useState(true);
  // Konami Code Easter Egg
  useEffect(() => {
    const konamiCode = [
    'ArrowUp',
    'ArrowUp',
    'ArrowDown',
    'ArrowDown',
    'ArrowLeft',
    'ArrowRight',
    'ArrowLeft',
    'ArrowRight',
    'b',
    'a'];

    let konamiIndex = 0;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
          triggerEasterEgg();
          konamiIndex = 0;
        }
      } else {
        konamiIndex = 0;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);
  const triggerEasterEgg = () => {
    // Simple alert for now since we can't easily import canvas-confetti without package.json changes
    // In a real environment, we'd use canvas-confetti and sonner here
    alert('🏆 Carrom Champion! Konami Code Activated!');
    // Create a simple CSS confetti effect
    const colors = ['#00f5ff', '#8b5cf6', '#f472b6', '#eab308'];
    for (let i = 0; i < 100; i++) {
      const confetti = document.createElement('div');
      confetti.style.position = 'fixed';
      confetti.style.left = Math.random() * 100 + 'vw';
      confetti.style.top = '-10px';
      confetti.style.width = '10px';
      confetti.style.height = '10px';
      confetti.style.backgroundColor =
      colors[Math.floor(Math.random() * colors.length)];
      confetti.style.zIndex = '99999';
      confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
      document.body.appendChild(confetti);
      const animation = confetti.animate(
        [
        {
          transform: `translate3d(0,0,0) rotate(0deg)`,
          opacity: 1
        },
        {
          transform: `translate3d(${Math.random() * 200 - 100}px, 100vh, 0) rotate(${Math.random() * 720}deg)`,
          opacity: 0
        }],

        {
          duration: Math.random() * 2000 + 1000,
          easing: 'cubic-bezier(.37,0,.63,1)'
        }
      );
      animation.onfinish = () => confetti.remove();
    }
  };
  return (
    <div className="relative min-h-screen bg-bg-primary text-text-primary selection:bg-accent-cyan/30 selection:text-accent-cyan">
      {isLoading ?
      <LoadingScreen onComplete={() => setIsLoading(false)} /> :

      <>
          <CustomCursor />
          <ScrollProgress />
          <Navbar />
          <SocialSidebar />

          <main>
            <Hero />
            <About />
            <Skills />
            <Research />
            <Projects />
            <Experience />
            <Achievements />
            <Volunteering />
            <Contact />
          </main>

          <Footer />
        </>
      }
    </div>);

}
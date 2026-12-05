import { Navbar } from './components/Navbar';
import { ScrollProgress } from './components/ScrollProgress';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Research } from './components/Research';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Achievements } from './components/Achievements';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary selection:bg-accent-subtle selection:text-accent-primary">
      <ScrollProgress />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Research />
        <Projects />
        <Experience />
        <Achievements />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
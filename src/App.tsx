import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Skills } from './components/Skills';
import { About } from './components/About';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Recognition } from './components/Recognition';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ScrollProgress } from './components/ScrollProgress';
import { CustomCursor } from './components/CustomCursor';
import { FloatingBackToTop } from './components/FloatingBackToTop';
import { useActiveSection } from './hooks/useActiveSection';

export function App() {
  const activeSection = useActiveSection();

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <ScrollProgress />
      <CustomCursor />
      <Navbar activeSection={activeSection} />
      <main>
        <Hero />
        <Skills />
        <About />
        <Education />
        <Experience />
        <Projects />
        <Recognition />
        <Contact />
      </main>
      <Footer />
      <FloatingBackToTop />
    </div>
  );
}

export default App;

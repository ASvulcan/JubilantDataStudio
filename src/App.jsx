import { useState, useRef, useEffect, lazy, Suspense } from 'react';
import Navbar from './components/Navbar/Navbar';
import Loader from './components/Loader/Loader';
import Hero from './components/Hero/Hero';
import ScrollProgressBar from './components/ScrollProgressBar/ScrollProgressBar';
import { ScrollContext } from './context/ScrollContext';
import { useViewportHeight } from './hooks/useViewportHeight';
import { useScrollManagement } from './hooks/useScrollManagement';
import { usePerformance } from './hooks/usePerformance';
import './styles/App.css';
import './styles/Performance.css';

// Lazy load components for better performance
const AboutSection = lazy(() => import('./components/aboutus/AboutUs'));
const Vision = lazy(() => import('./components/Vision/Vision'));
const OurProject = lazy(() => import('./components/OurProject/OurProject'));
const ContactUs = lazy(() => import('./components/ContactUs/ContactUs'));

function App() {
  const [loading, setLoading] = useState(true);
  const [currentSection, setCurrentSection] = useState(0);
  const scrollContainerRef = useRef(null);
  const { performanceMode, reduceAnimations, reduceGraphics } = usePerformance();

  useViewportHeight();

  const { scrollToSection, scrollToIndex, lenisRef } = useScrollManagement(
    scrollContainerRef,
    loading,
    currentSection,
    setCurrentSection
  );

  // Add performance class to body
  useEffect(() => {
    if (performanceMode === 'minimal') {
      document.body.classList.add('performance-minimal');
    } else if (performanceMode === 'reduced') {
      document.body.classList.add('performance-reduced');
    }
    return () => {
      document.body.classList.remove('performance-minimal', 'performance-reduced');
    };
  }, [performanceMode]);

  // Loading timeout
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <ScrollContext.Provider value={{ scrollToSection, scrollToIndex, currentSection, scrollContainerRef, lenisRef, reduceAnimations, reduceGraphics }}>
      <div className={`app-container ${performanceMode !== 'full' ? `performance-${performanceMode}` : ''}`}>
        <ScrollProgressBar />
        <Navbar />

        <div
          ref={scrollContainerRef}
          className="scroll-container"
        >
          <section id="home" className="scrollable-section">
            <Hero />
          </section>

          <section id="about" className="scrollable-section">
            <Suspense fallback={<div>Loading...</div>}>
              <AboutSection />
            </Suspense>
          </section>

          <section id="expertise" className="scrollable-section">
            <Suspense fallback={<div>Loading...</div>}>
              <Vision />
            </Suspense>
          </section>

          <section id="project" className="scrollable-section">
            <Suspense fallback={<div>Loading...</div>}>
              <OurProject />
            </Suspense>
          </section>

          <section id="contact" className="scrollable-section">
            <Suspense fallback={<div>Loading...</div>}>
              <ContactUs />
            </Suspense>
          </section>
        </div>
      </div>
    </ScrollContext.Provider>
  );
}

export default App;

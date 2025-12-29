import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useScrollContext } from '../../context/ScrollContext';

export default function ScrollProgressBar() {
  const { scrollContainerRef, lenisRef } = useScrollContext();
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const container = scrollContainerRef?.current;
    if (!container) return;

    const calculateProgress = () => {
      const scrollLeft = container.scrollLeft;
      const scrollWidth = container.scrollWidth;
      const clientWidth = container.clientWidth;
      const maxScroll = scrollWidth - clientWidth;
      
      // Calculate progress as percentage (0 to 100)
      const progress = maxScroll > 0 ? (scrollLeft / maxScroll) * 100 : 0;
      return Math.min(100, Math.max(0, progress));
    };

    const updateFromContainer = () => {
      setScrollProgress(calculateProgress());
    };

    const updateFromLenis = (e) => {
      let progress = 0;
      
      // Use Lenis progress if available
      if (e.progress !== undefined) {
        progress = e.progress * 100;
      } else if (e.scroll !== undefined && e.limit !== undefined) {
        progress = e.limit > 0 ? (e.scroll / e.limit) * 100 : 0;
      }
      
      setScrollProgress(Math.min(100, Math.max(0, progress)));
    };

    // Initial calculation
    updateFromContainer();

    // Always listen to container scroll (works regardless of Lenis)
    container.addEventListener('scroll', updateFromContainer, { passive: true });

    // Also listen to Lenis if available (for smoother updates)
    let lenisCleanup = null;
    const checkLenis = () => {
      const lenis = lenisRef?.current;
      if (lenis && typeof lenis.on === 'function') {
        lenis.on('scroll', updateFromLenis);
        lenisCleanup = () => {
          if (lenis && typeof lenis.off === 'function') {
            lenis.off('scroll', updateFromLenis);
          }
        };
      }
    };

    // Check immediately
    checkLenis();

    // Also check periodically in case Lenis initializes later
    const lenisCheckInterval = setInterval(() => {
      if (!lenisCleanup) {
        checkLenis();
      }
    }, 100);

    // Also listen to resize events
    const handleResize = () => {
      updateFromContainer();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      container.removeEventListener('scroll', updateFromContainer);
      if (lenisCleanup) {
        lenisCleanup();
      }
      clearInterval(lenisCheckInterval);
      window.removeEventListener('resize', handleResize);
    };
  }, [scrollContainerRef, lenisRef]);

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '4px',
        backgroundColor: 'rgba(249, 115, 22, 0.15)',
        zIndex: 1002,
        pointerEvents: 'none',
      }}
      className="scroll-progress-bar-container"
    >
      <motion.div
        style={{
          height: '100%',
          background: 'linear-gradient(90deg, #F97316, #FF6B35)',
          width: `${scrollProgress}%`,
          boxShadow: '0 0 10px rgba(249, 115, 22, 0.5)',
        }}
        initial={{ width: 0 }}
        animate={{ width: `${scrollProgress}%` }}
        transition={{ duration: 0.1, ease: 'linear' }}
        className="scroll-progress-bar-fill"
      />
    </div>
  );
}



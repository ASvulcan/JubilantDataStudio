import { useState, useEffect } from 'react';
import { getPerformanceMode, shouldReduceAnimations, shouldReduceGraphics } from '../utils/performance';

export function usePerformance() {
  const [performanceMode, setPerformanceMode] = useState('full');
  const [reduceAnimations, setReduceAnimations] = useState(false);
  const [reduceGraphics, setReduceGraphics] = useState(false);

  useEffect(() => {
    const updatePerformance = () => {
      const mode = getPerformanceMode();
      setPerformanceMode(mode);
      setReduceAnimations(shouldReduceAnimations());
      setReduceGraphics(shouldReduceGraphics());
    };

    updatePerformance();

    // Listen for changes in reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => updatePerformance();
    
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
    } else {
      // Fallback for older browsers
      mediaQuery.addListener(handleChange);
    }

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', handleChange);
      } else {
        mediaQuery.removeListener(handleChange);
      }
    };
  }, []);

  return {
    performanceMode,
    reduceAnimations,
    reduceGraphics,
  };
}


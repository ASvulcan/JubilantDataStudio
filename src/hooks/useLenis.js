import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { LENIS_CONFIG } from '../utils/sectionConstants';
import { isLowEndDevice } from '../utils/performance';

export function useLenis(containerRef, loading) {
  const lenisRef = useRef(null);
  const rafIdRef = useRef(null);

  useEffect(() => {
    if (loading || !containerRef.current) return;

    const container = containerRef.current;
    const lowEnd = isLowEndDevice();

    // Adjust Lenis config for low-end devices
    const config = lowEnd 
      ? {
          ...LENIS_CONFIG,
          lerp: 0.15, // Less smooth but more performant
          wheelMultiplier: 0.5,
          touchMultiplier: 1.0,
        }
      : LENIS_CONFIG;

    lenisRef.current = new Lenis({
      wrapper: container,
      content: container,
      orientation: 'horizontal',
      gestureOrientation: 'horizontal',
      ...config,
    });

    function raf(time) {
      lenisRef.current?.raf(time);
      rafIdRef.current = requestAnimationFrame(raf);
    }
    rafIdRef.current = requestAnimationFrame(raf);

    return () => {
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [loading, containerRef]);

  return lenisRef;
}


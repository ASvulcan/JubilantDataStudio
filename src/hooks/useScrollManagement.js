import { useEffect, useRef, useCallback } from 'react';
import { useLenis } from './useLenis';
import { SECTION_MAP, SECTIONS_WITH_VERTICAL_SCROLL, SECTION_IDS, LAST_SECTION_INDEX } from '../utils/sectionConstants';
import { 
  createHandleScroll, 
  createHandleWheel, 
  createHandleWheelWithSectionCheck,
  createScrollToIndex,
  createScrollToSection
} from '../utils/scrollHandlers';

export function useScrollManagement(scrollContainerRef, loading, currentSection, setCurrentSection) {
  const lenisRef = useLenis(scrollContainerRef, loading);
  const isScrollingRef = useRef(false);
  const scrollTimeoutRef = useRef(null);
  const currentSectionRef = useRef(currentSection);

  currentSectionRef.current = currentSection;

  const scrollToIndex = useCallback((index) => {
    if (!scrollContainerRef.current) return;
    
    const sectionWidth = window.innerWidth;
    const targetScroll = index * sectionWidth;
    
    const sectionId = SECTION_IDS[index];
    if (sectionId) {
      window.history.pushState(null, '', `#${sectionId}`);
    }
    
    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetScroll, {
        duration: 0.8,
        easing: (t) => 1 - Math.pow(1 - t, 3),
      });
    } else if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({
        left: targetScroll,
        behavior: 'smooth'
      });
    }
    
    setCurrentSection(index);
  }, [scrollContainerRef, lenisRef, setCurrentSection]);

  const scrollToSection = useCallback((sectionId) => {
    const index = SECTION_MAP[sectionId];
    if (index !== undefined) {
      scrollToIndex(index);
    }
  }, [scrollToIndex]);

  // Handle initial hash on load
  useEffect(() => {
    if (loading) return;
    
    const hash = window.location.hash.slice(1);
    if (hash && SECTION_MAP[hash] !== undefined) {
      const index = SECTION_MAP[hash];
      setTimeout(() => {
        scrollToIndex(index);
      }, 100);
    }
  }, [loading, scrollToIndex]);

  // Handle browser back/forward navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1);
      if (hash && SECTION_MAP[hash] !== undefined) {
        const index = SECTION_MAP[hash];
        if (index !== currentSection) {
          scrollToIndex(index);
        }
      }
    };
    
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [currentSection, scrollToIndex]);

  // Setup scroll handlers
  useEffect(() => {
    if (loading || !scrollContainerRef.current) return;

    const container = scrollContainerRef.current;

    const handleScroll = () => {
      if (isScrollingRef.current) return;
      
      const scrollLeft = container.scrollLeft;
      const sectionWidth = window.innerWidth;
      const newSection = Math.round(scrollLeft / sectionWidth);
      
      if (newSection !== currentSectionRef.current && newSection >= 0 && newSection <= LAST_SECTION_INDEX) {
        setCurrentSection(newSection);
        const sectionId = SECTION_IDS[newSection];
        if (sectionId) {
          window.history.replaceState(null, '', `#${sectionId}`);
        }
      }
    };

    const handleWheel = createHandleWheel(
      currentSectionRef,
      lenisRef,
      setCurrentSection,
      isScrollingRef,
      scrollTimeoutRef
    );

    const handleWheelWithSectionCheck = createHandleWheelWithSectionCheck(
      handleWheel,
      currentSectionRef
    );

    container.addEventListener('scroll', handleScroll, { passive: true });
    container.addEventListener('wheel', handleWheelWithSectionCheck, { passive: false, capture: true });

    return () => {
      container.removeEventListener('scroll', handleScroll);
      container.removeEventListener('wheel', handleWheelWithSectionCheck);
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
      isScrollingRef.current = false;
    };
  }, [loading, scrollContainerRef, lenisRef, setCurrentSection]);

  return { scrollToIndex, scrollToSection, lenisRef };
}


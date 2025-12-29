import { SECTION_IDS, SECTIONS_WITH_VERTICAL_SCROLL, SCROLL_THRESHOLD, SCROLL_TIMEOUT, LAST_SECTION_INDEX } from './sectionConstants';

export function createScrollToIndex(lenisRef, scrollContainerRef, setCurrentSection) {
  return (index) => {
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
    } else {
      scrollContainerRef.current.scrollTo({
        left: targetScroll,
        behavior: 'smooth'
      });
    }
    
    setCurrentSection(index);
  };
}

export function createScrollToSection(scrollToIndex, sectionMap) {
  return (sectionId) => {
    const index = sectionMap[sectionId];
    if (index !== undefined) {
      scrollToIndex(index);
    }
  };
}

export function createHandleScroll(setCurrentSection, currentSectionRef) {
  return () => {
    const container = document.querySelector('.scroll-container');
    if (!container) return;
    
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
}

export function createHandleWheel(
  currentSectionRef,
  lenisRef,
  setCurrentSection,
  isScrollingRef,
  scrollTimeoutRef
) {
  return (e) => {
    const current = currentSectionRef.current;
    
    if (SECTIONS_WITH_VERTICAL_SCROLL.includes(current)) {
      const container = document.querySelector('.scroll-container');
      if (container) {
        const sectionElement = container.querySelector(`section:nth-child(${current + 1})`);
        if (sectionElement) {
          const scrollHeight = sectionElement.scrollHeight;
          const clientHeight = sectionElement.clientHeight;
          const scrollTop = sectionElement.scrollTop;
          
          const hasVerticalScroll = scrollHeight > clientHeight;
          
          if (hasVerticalScroll) {
            const isAtTop = scrollTop <= 10;
            const isAtBottom = scrollTop + clientHeight >= scrollHeight - 10;
            
            if ((e.deltaY < 0 && isAtTop) || (e.deltaY > 0 && isAtBottom)) {
              e.preventDefault();
              
              if (isScrollingRef.current) return;
              
              const delta = e.deltaY || e.deltaX;
              
              if (Math.abs(delta) < SCROLL_THRESHOLD) return;
              
              isScrollingRef.current = true;
              
              const direction = delta > 0 ? 1 : -1;
      const newSection = Math.max(0, Math.min(LAST_SECTION_INDEX, current + direction));
              
              if (newSection !== current && lenisRef.current) {
                handleSectionNavigation(newSection, lenisRef, setCurrentSection);
              }
              
              if (scrollTimeoutRef.current) {
                clearTimeout(scrollTimeoutRef.current);
              }
              
              scrollTimeoutRef.current = setTimeout(() => {
                isScrollingRef.current = false;
              }, SCROLL_TIMEOUT);
            } else {
              return;
            }
          }
        }
      }
    }
    
    e.preventDefault();
    
    if (isScrollingRef.current) return;
    
    const delta = e.deltaY || e.deltaX;
    
    if (Math.abs(delta) < SCROLL_THRESHOLD) return;
    
    isScrollingRef.current = true;
    
    const direction = delta > 0 ? 1 : -1;
  const newSection = Math.max(0, Math.min(LAST_SECTION_INDEX, current + direction));
    
    if (newSection !== current && lenisRef.current) {
      handleSectionNavigation(newSection, lenisRef, setCurrentSection);
    }
    
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }
    
    scrollTimeoutRef.current = setTimeout(() => {
      isScrollingRef.current = false;
    }, SCROLL_TIMEOUT);
  };
}

function handleSectionNavigation(newSection, lenisRef, setCurrentSection) {
  const sectionWidth = window.innerWidth;
  const targetScroll = newSection * sectionWidth;
  
  const sectionId = SECTION_IDS[newSection];
  if (sectionId) {
    window.history.pushState(null, '', `#${sectionId}`);
  }
  
  lenisRef.current.scrollTo(targetScroll, {
    duration: 0.8,
    easing: (t) => 1 - Math.pow(1 - t, 3),
  });
  
  setCurrentSection(newSection);
}

export function createHandleWheelWithSectionCheck(handleWheel, currentSectionRef) {
  return (e) => {
    const current = currentSectionRef.current;
    
    if (SECTIONS_WITH_VERTICAL_SCROLL.includes(current)) {
      const container = document.querySelector('.scroll-container');
      if (container) {
        const sectionElement = container.querySelector(`section:nth-child(${current + 1})`);
        if (sectionElement) {
          if (Math.abs(e.deltaY) > Math.abs(e.deltaX) * 2) {
            const scrollHeight = sectionElement.scrollHeight;
            const clientHeight = sectionElement.clientHeight;
            const scrollTop = sectionElement.scrollTop;
            
            const isAtTop = scrollTop <= 10;
            const isAtBottom = scrollTop + clientHeight >= scrollHeight - 10;
            
            if (!((e.deltaY < 0 && isAtTop) || (e.deltaY > 0 && isAtBottom))) {
              e.stopPropagation();
              e.stopImmediatePropagation();
              return false;
            }
          }
        }
      }
    }
    
    handleWheel(e);
  };
}


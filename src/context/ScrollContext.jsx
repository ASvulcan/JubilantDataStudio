import { createContext, useContext } from 'react';

export const ScrollContext = createContext({
  scrollToSection: null,
  scrollToIndex: null,
  currentSection: 0,
  scrollContainerRef: null,
  lenisRef: null,
  reduceAnimations: false,
  reduceGraphics: false,
});

export function useScrollContext() {
  return useContext(ScrollContext);
}


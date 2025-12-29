import Lenis from 'lenis';

let lenisInstance = null;

export function initLenis(scrollContainer) {
  if (lenisInstance) {
    lenisInstance.destroy();
  }

  lenisInstance = new Lenis({
    wrapper: scrollContainer,
    content: scrollContainer,
    orientation: 'horizontal',
    gestureOrientation: 'horizontal',
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 2,
    infinite: false,
    lerp: 0.1,
  });

  function raf(time) {
    lenisInstance.raf(time);
    requestAnimationFrame(raf);
  }

  requestAnimationFrame(raf);

  return lenisInstance;
}

export function getLenis() {
  return lenisInstance;
}

export function scrollToSection(sectionIndex, scrollContainer) {
  if (!scrollContainer) return;
  
  const sectionWidth = window.innerWidth;
  const targetScroll = sectionIndex * sectionWidth;
  
  scrollContainer.scrollTo({
    left: targetScroll,
    behavior: 'smooth'
  });
}

export function destroyLenis() {
  if (lenisInstance) {
    lenisInstance.destroy();
    lenisInstance = null;
  }
}

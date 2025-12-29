export function scrollToSection(sectionId, scrollContainerRef) {
  if (!scrollContainerRef?.current) return;
  
  const sections = {
    'home': 0,
    'about': 1,
    'expertise': 2,
    'contact': 3
  };
  
  const sectionIndex = sections[sectionId];
  if (sectionIndex === undefined) return;
  
  const sectionWidth = window.innerWidth;
  const targetScroll = sectionIndex * sectionWidth;
  
  scrollContainerRef.current.scrollTo({
    left: targetScroll,
    behavior: 'smooth'
  });
}

export function scrollToIndex(index, scrollContainerRef) {
  if (!scrollContainerRef?.current) return;
  
  const sectionWidth = window.innerWidth;
  const targetScroll = index * sectionWidth;
  
  scrollContainerRef.current.scrollTo({
    left: targetScroll,
    behavior: 'smooth'
  });
}

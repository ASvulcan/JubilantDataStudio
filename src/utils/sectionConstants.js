export const SECTION_IDS = ['home', 'about', 'expertise', 'project', 'contact'];
export const LAST_SECTION_INDEX = SECTION_IDS.length - 1;

export const SECTION_MAP = {
  'home': 0,
  'about': 1,
  'expertise': 2,
  'project': 3,
  'contact': 4
};

export const SECTIONS_WITH_VERTICAL_SCROLL = [1, 2, 3, 4]; // about, vision , project, contact

export const SCROLL_THRESHOLD = 30;
export const SCROLL_TIMEOUT = 800;
export const LENIS_CONFIG = {
  smoothWheel: true,
  wheelMultiplier: 0.8,
  touchMultiplier: 1.5,
  infinite: false,
  lerp: 0.08,
};

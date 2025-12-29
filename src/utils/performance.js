// Performance detection utilities
export function isLowEndDevice() {
  // Check for reduced motion preference
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return true;
  }

  // Check hardware concurrency (CPU cores)
  const cores = navigator.hardwareConcurrency || 4;
  if (cores < 4) {
    return true;
  }

  // Check device memory (if available)
  if (navigator.deviceMemory && navigator.deviceMemory < 4) {
    return true;
  }

  // Check connection speed (if available)
  if (navigator.connection) {
    const connection = navigator.connection;
    if (connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g') {
      return true;
    }
  }

  // Check for mobile devices (generally lower performance)
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  if (isMobile) {
    // Additional check for older mobile devices
    const isOldMobile = /Android [1-4]|iPhone OS [1-9]|iPad.*OS [1-9]/i.test(navigator.userAgent);
    if (isOldMobile) {
      return true;
    }
  }

  return false;
}

export function shouldReduceAnimations() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches || isLowEndDevice();
}

export function shouldReduceGraphics() {
  return isLowEndDevice();
}

// Get performance mode
export function getPerformanceMode() {
  if (shouldReduceAnimations() && shouldReduceGraphics()) {
    return 'minimal';
  } else if (shouldReduceAnimations() || shouldReduceGraphics()) {
    return 'reduced';
  }
  return 'full';
}


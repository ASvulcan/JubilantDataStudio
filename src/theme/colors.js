// Color theme - Orange (main color)
export const colors = {
  // Primary colors (Orange)
  primary: '#F97316',      // Orange-500
  primaryLight: '#FB923C',  // Orange-400
  primaryDark: '#EA580C',   // Orange-600
  
  // Secondary colors (Orange shades)
  secondary: '#FF6B35',     // Vibrant orange
  secondaryLight: '#FF8C65', // Light orange
  secondaryDark: '#C2410C',  // Deep orange
  
  // Accent colors (orange variations)
  accent: '#FF6B35',        // Vibrant orange
  accentLight: '#FDBA74',   // Light orange
  
  // Gradient colors (Orange only - no blue)
  gradientStart: '#F97316',  // Orange-500
  gradientEnd: '#FF6B35',    // Vibrant orange
  
  // UI colors
  background: '#FFFFFF',
  backgroundLight: '#F8F9FC',
  text: '#1A1A2E',
  textLight: 'rgba(26, 26, 46, 0.7)',
  textLighter: 'rgba(26, 26, 46, 0.5)',
  
  // Border and shadow colors (orange-based)
  border: 'rgba(249, 115, 22, 0.1)',
  borderLight: 'rgba(249, 115, 22, 0.05)',
  shadow: 'rgba(249, 115, 22, 0.3)',
  shadowLight: 'rgba(249, 115, 22, 0.1)',
  
  // Overlay colors (orange-based)
  overlay: 'rgba(249, 115, 22, 0.08)',
  overlayLight: 'rgba(249, 115, 22, 0.05)',
};

// Helper function to create gradients (orange only)
export const gradients = {
  primary: `linear-gradient(135deg, ${colors.gradientStart}, ${colors.gradientEnd})`,
  primaryHorizontal: `linear-gradient(90deg, ${colors.gradientStart}, ${colors.gradientEnd})`,
  primaryVertical: `linear-gradient(180deg, ${colors.gradientStart}, ${colors.gradientEnd})`,
  orange: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})`,
  overlay: `linear-gradient(135deg, ${colors.overlay} 0%, ${colors.overlayLight} 100%)`,
};


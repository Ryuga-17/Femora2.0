import { Dimensions, Platform } from 'react-native';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

// Responsive breakpoints
export const Breakpoints = {
  xs: 320,    // Small phones
  sm: 375,    // iPhone SE, small Android
  md: 414,    // iPhone Plus, medium Android
  lg: 768,    // Tablets
  xl: 1024,   // Large tablets
} as const;

// Device size detection
export const isSmallDevice = screenWidth < Breakpoints.sm;
export const isMediumDevice = screenWidth >= Breakpoints.sm && screenWidth < Breakpoints.md;
export const isLargeDevice = screenWidth >= Breakpoints.md && screenWidth < Breakpoints.lg;
export const isTablet = screenWidth >= Breakpoints.lg;

// Platform-specific safe area considerations
export const SafeArea = Platform.OS === 'android' ? {
  top: 24,      // Android status bar height
  bottom: 48,   // Android navigation bar height + extra padding
  horizontal: 16, // Side safe area
  navigationBar: 48, // Android navigation bar height
} : {
  top: 44,      // iOS status bar + safe area
  bottom: 34,   // iOS home indicator area
  horizontal: 16, // Side safe area
  navigationBar: 0, // iOS doesn't have system navigation bar
} as const;

// Android-specific spacing adjustments
export const AndroidSpacing = {
  navigationBarPadding: 16, // Extra padding above Android navigation bar
  statusBarPadding: 8,      // Extra padding below Android status bar
  edgePadding: 20,          // Edge padding for Android devices
} as const;

// Spacing scale (8pt grid system)
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
} as const;

// Responsive spacing that adapts to screen size
export const ResponsiveSpacing = {
  xs: isSmallDevice ? Spacing.xs : Spacing.sm,
  sm: isSmallDevice ? Spacing.sm : Spacing.md,
  md: isSmallDevice ? Spacing.md : Spacing.lg,
  lg: isSmallDevice ? Spacing.lg : Spacing.xl,
  xl: isSmallDevice ? Spacing.xl : Spacing.xxl,
  xxl: isSmallDevice ? Spacing.xxl : Spacing.xxxl,
} as const;

// Border radius scale
export const BorderRadius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  full: 9999,
} as const;

// Shadow system for depth and hierarchy
export const Shadows = {
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  sm: {
    shadowColor: 'rgba(0, 0, 0, 0.05)',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: 'rgba(0, 0, 0, 0.08)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: 'rgba(0, 0, 0, 0.12)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 16,
    elevation: 8,
  },
  xl: {
    shadowColor: 'rgba(0, 0, 0, 0.16)',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 1,
    shadowRadius: 24,
    elevation: 12,
  },
  // Colored shadows for brand elements
  brand: {
    shadowColor: 'rgba(210, 170, 247, 0.15)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 6,
  },
  brandLg: {
    shadowColor: 'rgba(210, 170, 247, 0.2)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 10,
  },
} as const;

// Animation configurations
export const Animations = {
  duration: {
    fast: 150,
    normal: 300,
    slow: 500,
  },
  easing: {
    ease: 'ease',
    easeIn: 'ease-in',
    easeOut: 'ease-out',
    easeInOut: 'ease-in-out',
  },
  scale: {
    pressed: 0.95,
    hover: 1.02,
  },
} as const;

// Grid system for consistent layouts
export const Grid = {
  columns: {
    xs: 4,
    sm: 6,
    md: 8,
    lg: 12,
    xl: 16,
  },
  gutter: ResponsiveSpacing.md,
  margin: ResponsiveSpacing.md,
} as const;

// Typography scale with accessibility considerations
export const Typography = {
  // Font sizes that scale with device size
  fontSize: {
    xs: isSmallDevice ? 10 : 12,
    sm: isSmallDevice ? 12 : 14,
    base: isSmallDevice ? 14 : 16,
    lg: isSmallDevice ? 16 : 18,
    xl: isSmallDevice ? 18 : 20,
    '2xl': isSmallDevice ? 20 : 24,
    '3xl': isSmallDevice ? 24 : 28,
    '4xl': isSmallDevice ? 28 : 32,
    '5xl': isSmallDevice ? 32 : 36,
  },
  // Line heights for optimal readability
  lineHeight: {
    tight: 1.2,
    normal: 1.4,
    relaxed: 1.6,
    loose: 1.8,
  },
  // Font weights for hierarchy
  fontWeight: {
    light: '300',
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
  },
} as const;

// Layout utilities
export const Layout = {
  // Container max widths for different screen sizes
  container: {
    xs: screenWidth - (SafeArea.horizontal * 2),
    sm: Math.min(screenWidth - (SafeArea.horizontal * 2), 375),
    md: Math.min(screenWidth - (SafeArea.horizontal * 2), 414),
    lg: Math.min(screenWidth - (SafeArea.horizontal * 2), 768),
    xl: Math.min(screenWidth - (SafeArea.horizontal * 2), 1024),
  },
  // Card dimensions
  card: {
    minHeight: 80,
    maxHeight: screenHeight * 0.8,
  },
  // Button dimensions
  button: {
    minHeight: 44, // Touch target minimum
    minWidth: 88,  // Touch target minimum
  },
} as const;

// Z-index scale for proper layering
export const ZIndex = {
  base: 0,
  card: 1,
  dropdown: 10,
  sticky: 20,
  overlay: 30,
  modal: 40,
  tooltip: 50,
  toast: 60,
  popover: 70,
} as const;

// Accessibility helpers
export const Accessibility = {
  // Minimum touch target size (44x44 points)
  minTouchTarget: 44,
  // Minimum contrast ratios
  contrast: {
    normal: 4.5,    // WCAG AA
    large: 3.0,     // WCAG AA for large text
    enhanced: 7.0,  // WCAG AAA
  },
  // Focus indicators
  focusRing: {
    width: 2,
    color: 'rgba(59, 130, 246, 0.5)',
  },
} as const;

export default {
  Breakpoints,
  SafeArea,
  Spacing,
  ResponsiveSpacing,
  BorderRadius,
  Shadows,
  Animations,
  Grid,
  Typography,
  Layout,
  ZIndex,
  Accessibility,
  isSmallDevice,
  isMediumDevice,
  isLargeDevice,
  isTablet,
};

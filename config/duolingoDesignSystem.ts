import { Dimensions, Platform } from 'react-native';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

// Duolingo-inspired Design System for Femora
export const DuolingoDesign = {
  // 🎨 Color Palette (Inspired by Duolingo's vibrant, friendly approach)
  colors: {
    // Primary Brand Colors (Femora's health-focused palette)
    primary: {
      50: '#FDF2F8',   // Light pink
      100: '#FCE7F3',  // Very light pink
      200: '#FBCFE8',  // Light pink
      300: '#F9A8D4',  // Medium pink
      400: '#F472B6',  // Pink
      500: '#EC4899',  // Main pink
      600: '#DB2777',  // Dark pink
      700: '#BE185D',  // Darker pink
      800: '#9D174D',  // Very dark pink
      900: '#831843',  // Darkest pink
    },
    
    // Secondary Colors (Health & Wellness)
    secondary: {
      50: '#F0FDF4',   // Light green
      100: '#DCFCE7',  // Very light green
      200: '#BBF7D0',  // Light green
      300: '#86EFAC',  // Medium green
      400: '#4ADE80',  // Green
      500: '#22C55E',  // Main green
      600: '#16A34A',  // Dark green
      700: '#15803D',  // Darker green
      800: '#166534',  // Very dark green
      900: '#14532D',  // Darkest green
    },
    
    // Accent Colors (Duolingo-style vibrant accents)
    accent: {
      blue: '#3B82F6',      // Blue for info
      purple: '#8B5CF6',    // Purple for premium
      orange: '#F97316',    // Orange for energy
      yellow: '#EAB308',    // Yellow for achievements
      teal: '#14B8A6',      // Teal for health
      indigo: '#6366F1',    // Indigo for learning
    },
    
    // Neutral Colors (Duolingo's clean approach)
    neutral: {
      50: '#FAFAFA',    // Very light gray
      100: '#F5F5F5',   // Light gray
      200: '#E5E5E5',   // Medium light gray
      300: '#D4D4D4',   // Medium gray
      400: '#A3A3A3',   // Medium dark gray
      500: '#737373',   // Gray
      600: '#525252',   // Dark gray
      700: '#404040',   // Darker gray
      800: '#262626',   // Very dark gray
      900: '#171717',   // Darkest gray
    },
    
    // Status Colors (Duolingo-style feedback)
    status: {
      success: '#10B981',    // Green for success
      warning: '#F59E0B',    // Amber for warning
      error: '#EF4444',      // Red for error
      info: '#3B82F6',       // Blue for info
    },
  },

  // 🎯 Typography (Duolingo's friendly, readable approach)
  typography: {
    // Font sizes that scale with device
    fontSize: {
      xs: screenWidth < 375 ? 10 : 12,      // Caption
      sm: screenWidth < 375 ? 12 : 14,      // Small body
      base: screenWidth < 375 ? 14 : 16,    // Body
      lg: screenWidth < 375 ? 16 : 18,      // Large body
      xl: screenWidth < 375 ? 18 : 20,      // Subtitle
      '2xl': screenWidth < 375 ? 20 : 24,   // Title
      '3xl': screenWidth < 375 ? 24 : 28,   // Large title
      '4xl': screenWidth < 375 ? 28 : 32,   // Hero title
      '5xl': screenWidth < 375 ? 32 : 36,   // Mega title
    },
    
    // Line heights for optimal readability
    lineHeight: {
      tight: 1.2,      // Headings
      normal: 1.4,     // Body text
      relaxed: 1.6,    // Large text
      loose: 1.8,      // Very large text
    },
    
    // Font weights (Duolingo's approach)
    fontWeight: {
      light: '300' as const,
      normal: '400' as const,
      medium: '500' as const,
      semibold: '600' as const,
      bold: '700' as const,
      extrabold: '800' as const,
    },
  },

  // 🎮 Gamification Elements (Duolingo-inspired)
  gamification: {
    // Progress indicators
    progress: {
      height: 8,
      borderRadius: 4,
      backgroundColor: '#E5E7EB',
      activeColor: '#10B981',
      inactiveColor: '#D1D5DB',
    },
    
    // Achievement badges
    badges: {
      size: {
        small: 32,
        medium: 48,
        large: 64,
        xl: 80,
      },
      colors: {
        bronze: '#CD7F32',
        silver: '#C0C0C0',
        gold: '#FFD700',
        diamond: '#B9F2FF',
      },
    },
    
    // Streak counter (Duolingo's famous feature)
    streak: {
      colors: {
        active: '#F59E0B',      // Orange for active streak
        inactive: '#9CA3AF',    // Gray for inactive
        milestone: '#8B5CF6',   // Purple for milestones
      },
      sizes: {
        small: 24,
        medium: 32,
        large: 40,
      },
    },
    
    // Experience points (XP)
    xp: {
      colors: {
        background: '#FEF3C7',  // Light yellow background
        text: '#92400E',        // Dark yellow text
        icon: '#F59E0B',        // Yellow icon
      },
      sizes: {
        small: 20,
        medium: 24,
        large: 32,
      },
    },
  },

  // 🎨 Component Styles (Duolingo's clean, engaging approach)
  components: {
    // Cards (Duolingo's card-based learning approach)
    card: {
      borderRadius: 16,
      padding: 20,
      margin: 12,
      backgroundColor: '#FFFFFF',
      shadow: {
        color: '#000000',
        offset: { width: 0, height: 2 },
        opacity: 0.1,
        radius: 8,
        elevation: 4,
      },
      border: {
        width: 1,
        color: '#E5E7EB',
      },
    },
    
    // Buttons (Duolingo's friendly, accessible buttons)
    button: {
      height: 56,              // Large touch target
      borderRadius: 28,        // Fully rounded
      paddingHorizontal: 24,
      paddingVertical: 16,
      minWidth: 88,
      shadow: {
        color: '#000000',
        offset: { width: 0, height: 4 },
        opacity: 0.15,
        radius: 12,
        elevation: 8,
      },
    },
    
    // Input fields (Duolingo's clean forms)
    input: {
      height: 56,
      borderRadius: 16,
      paddingHorizontal: 20,
      paddingVertical: 16,
      backgroundColor: '#F9FAFB',
      border: {
        width: 2,
        color: '#E5E7EB',
        activeColor: '#3B82F6',
        errorColor: '#EF4444',
      },
    },
    
    // Navigation (Duolingo's bottom navigation)
    navigation: {
      height: 80,
      backgroundColor: '#FFFFFF',
      borderTop: {
        width: 1,
        color: '#E5E7EB',
      },
      shadow: {
        color: '#000000',
        offset: { width: 0, height: -4 },
        opacity: 0.1,
        radius: 12,
        elevation: 8,
      },
    },
  },

  // 📱 Responsive Design (Duolingo's mobile-first approach)
  responsive: {
    // Breakpoints
    breakpoints: {
      xs: 320,     // Small phones
      sm: 375,     // iPhone SE, small Android
      md: 414,     // iPhone Plus, medium Android
      lg: 768,     // Tablets
      xl: 1024,    // Large tablets
    },
    
    // Device detection
    isSmallDevice: screenWidth < 375,
    isMediumDevice: screenWidth >= 375 && screenWidth < 414,
    isLargeDevice: screenWidth >= 414 && screenWidth < 768,
    isTablet: screenWidth >= 768,
    
    // Responsive spacing
    spacing: {
      xs: screenWidth < 375 ? 8 : 12,
      sm: screenWidth < 375 ? 12 : 16,
      md: screenWidth < 375 ? 16 : 20,
      lg: screenWidth < 375 ? 20 : 24,
      xl: screenWidth < 375 ? 24 : 32,
      '2xl': screenWidth < 375 ? 32 : 40,
      '3xl': screenWidth < 375 ? 40 : 48,
    },
    
    // Responsive padding
    padding: {
      xs: screenWidth < 375 ? 12 : 16,
      sm: screenWidth < 375 ? 16 : 20,
      md: screenWidth < 375 ? 20 : 24,
      lg: screenWidth < 375 ? 24 : 32,
      xl: screenWidth < 375 ? 32 : 40,
    },
  },

  // 🎭 Animations (Duolingo's playful, engaging animations)
  animations: {
    // Duration scale
    duration: {
      fast: 150,      // Quick feedback
      normal: 300,    // Standard transitions
      slow: 500,      // Emphasis animations
      slower: 700,    // Complex animations
    },
    
    // Easing curves
    easing: {
      ease: 'ease',
      easeIn: 'ease-in',
      easeOut: 'ease-out',
      easeInOut: 'ease-in-out',
      bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    },
    
    // Scale animations
    scale: {
      pressed: 0.95,     // Button press
      hover: 1.02,       // Hover effect
      active: 1.05,      // Active state
      bounce: 1.1,       // Bounce effect
    },
    
    // Rotation animations
    rotation: {
      spin: 360,         // Full rotation
      wiggle: 15,        // Wiggle effect
      bounce: 20,        // Bounce rotation
    },
  },

  // 🎨 Layout System (Duolingo's grid-based approach)
  layout: {
    // Container max widths
    container: {
      xs: screenWidth - 32,
      sm: Math.min(screenWidth - 32, 375),
      md: Math.min(screenWidth - 32, 414),
      lg: Math.min(screenWidth - 32, 768),
      xl: Math.min(screenWidth - 32, 1024),
    },
    
    // Grid system
    grid: {
      columns: {
        xs: 4,
        sm: 6,
        md: 8,
        lg: 12,
        xl: 16,
      },
      gap: {
        xs: 8,
        sm: 12,
        md: 16,
        lg: 20,
        xl: 24,
      },
    },
    
    // Safe areas
    safeArea: Platform.OS === 'android' ? {
      top: 24,           // Android status bar
      bottom: 48,        // Android navigation bar
      horizontal: 16,    // Side safe area
    } : {
      top: 44,           // iOS status bar + safe area
      bottom: 34,        // iOS home indicator
      horizontal: 16,    // Side safe area
    },
  },
};

// 🎯 Helper Functions
export const getDuolingoColor = (colorPath: string) => {
  const path = colorPath.split('.');
  let current: any = DuolingoDesign.colors;
  
  for (const key of path) {
    if (current[key] !== undefined) {
      current = current[key];
    } else {
      return DuolingoDesign.colors.neutral[500]; // Fallback
    }
  }
  
  return current;
};

export const getDuolingoSpacing = (size: keyof typeof DuolingoDesign.responsive.spacing) => {
  return DuolingoDesign.responsive.spacing[size];
};

export const getDuolingoPadding = (size: keyof typeof DuolingoDesign.responsive.padding) => {
  return DuolingoDesign.responsive.padding[size];
};

export const isSmallDevice = DuolingoDesign.responsive.isSmallDevice;
export const isMediumDevice = DuolingoDesign.responsive.isMediumDevice;
export const isLargeDevice = DuolingoDesign.responsive.isLargeDevice;
export const isTablet = DuolingoDesign.responsive.isTablet;

export default DuolingoDesign;

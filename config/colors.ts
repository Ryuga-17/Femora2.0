// Femora App Color Palette
// This file defines the unified color scheme used across all components

export const Colors = {
  // Primary Brand Colors
  primary: {
    50: '#FDF2FF',
    100: '#FAE8FF',
    200: '#F5D0FE',
    300: '#F0ABFC',
    400: '#E879F9',
    500: '#D946EF', // Main primary color
    600: '#C026D3',
    700: '#A21CAF',
    800: '#86198F',
    900: '#701A75',
  },

  // Secondary Brand Colors
  secondary: {
    50: '#F5F3FF',
    100: '#EDE9FE',
    200: '#DDD6FE',
    300: '#C4B5FD',
    400: '#A78BFA',
    500: '#8B5CF6', // Main secondary color
    600: '#7C3AED',
    700: '#6D28D9',
    800: '#5B21B6',
    900: '#4C1D95',
  },

  // Accent Colors
  accent: {
    50: '#FEF7FF',
    100: '#FDEFFF',
    200: '#FBD5FF',
    300: '#F7BAFF',
    400: '#F2A6FF',
    500: '#E7B8FF', // Light purple accent
    600: '#D2AAF7', // Medium purple
    700: '#B794F4',
    800: '#9F7AEA',
    900: '#805AD5',
  },

  // Pink Variants
  pink: {
    50: '#FDF2F8',
    100: '#FCE7F3',
    200: '#FBCFE8',
    300: '#F9A8D4',
    400: '#F472B6',
    500: '#FF9DF1', // Main pink
    600: '#EC4899',
    700: '#DB2777',
    800: '#BE185D',
    900: '#9D174D',
  },

  // Teal Variants
  teal: {
    50: '#F0FDFA',
    100: '#CCFBF1',
    200: '#99F6E4',
    300: '#5EEAD4',
    400: '#2DD4BF',
    500: '#14B8A6', // Main teal
    600: '#0D9488',
    700: '#0F766E',
    800: '#115E59',
    900: '#134E4A',
  },

  // Neutral Colors
  neutral: {
    50: '#FAFAFA',
    100: '#F5F5F5',
    200: '#E5E5E5',
    300: '#D4D4D4',
    400: '#A3A3A3',
    500: '#737373',
    600: '#525252',
    700: '#404040',
    800: '#262626',
    900: '#171717',
  },

  // Background Colors
  background: {
    primary: '#FFFFFF',
    secondary: '#F9F8F2',
    tertiary: '#F5F5F5',
  },

  // Text Colors
  text: {
    primary: '#171717',
    secondary: '#525252',
    tertiary: '#737373',
    inverse: '#FFFFFF',
    accent: '#FF9DF1',
  },

  // Status Colors
  status: {
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6',
  },

  // Border Colors
  border: {
    light: '#E5E5E5',
    medium: '#D4D4D4',
    dark: '#A3A3A3',
    accent: '#D2AAF7',
  },

  // Shadow Colors
  shadow: {
    light: 'rgba(0, 0, 0, 0.1)',
    medium: 'rgba(0, 0, 0, 0.15)',
    dark: 'rgba(0, 0, 0, 0.25)',
    colored: 'rgba(210, 170, 247, 0.25)', // Purple shadow
  },
} as const;

// Semantic color mappings for common use cases
export const SemanticColors = {
  // Button Colors
  button: {
    primary: Colors.primary[500],
    secondary: Colors.secondary[500],
    accent: Colors.accent[500],
    success: Colors.status.success,
    warning: Colors.status.warning,
    danger: Colors.status.error,
    disabled: Colors.neutral[300],
  },

  // Card Colors
  card: {
    background: Colors.background.primary,
    border: Colors.border.light,
    shadow: Colors.shadow.light,
  },

  // Navigation Colors
  navigation: {
    background: Colors.accent[600],
    active: Colors.accent[600],
    inactive: Colors.background.primary,
    text: Colors.text.primary,
  },

  // Form Colors
  form: {
    input: Colors.background.primary,
    border: Colors.border.medium,
    focus: Colors.primary[500],
    error: Colors.status.error,
    success: Colors.status.success,
  },
} as const;

// Export individual color groups for convenience
export const {
  primary,
  secondary,
  accent,
  pink,
  teal,
  neutral,
  background,
  text,
  status,
  border,
  shadow,
} = Colors;

export default Colors;

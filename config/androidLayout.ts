import { Platform, Dimensions } from 'react-native';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

// Android-specific layout configurations
export const AndroidLayout = {
  // Safe area adjustments for Android
  safeArea: {
    top: 24,           // Android status bar height
    bottom: 48,        // Android navigation bar height
    horizontal: 20,    // Edge padding for Android
    navigationBar: 48, // Android navigation bar height
  },

  // Spacing adjustments for Android
  spacing: {
    navigationBarPadding: 16,  // Extra padding above Android navigation bar
    statusBarPadding: 8,       // Extra padding below Android status bar
    edgePadding: 20,           // Edge padding for Android devices
    buttonPadding: 16,         // Button padding for Android touch targets
    cardPadding: 20,           // Card padding for Android
  },

  // Android-specific dimensions
  dimensions: {
    minTouchTarget: 48,        // Android minimum touch target size
    buttonHeight: 56,          // Android button height
    cardBorderRadius: 16,      // Android card border radius
    navigationBarHeight: 80,   // Custom navigation bar height
  },

  // Android-specific colors
  colors: {
    navigationBar: '#f471b5',  // Navigation bar background
    statusBar: '#f471b5',      // Status bar background
    surface: '#ffffff',         // Surface color
    elevation: '#000000',      // Elevation shadow color
  },

  // Android-specific shadows and elevation
  shadows: {
    navigationBar: {
      elevation: 16,
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: -4 },
      shadowOpacity: 0.15,
      shadowRadius: 12,
    },
    card: {
      elevation: 8,
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
    },
  },

  // Responsive breakpoints for Android
  breakpoints: {
    small: screenWidth < 375,
    medium: screenWidth >= 375 && screenWidth < 414,
    large: screenWidth >= 414 && screenWidth < 768,
    tablet: screenWidth >= 768,
  },

  // Android-specific responsive spacing
  responsiveSpacing: {
    xs: screenWidth < 375 ? 8 : 12,
    sm: screenWidth < 375 ? 12 : 16,
    md: screenWidth < 375 ? 16 : 20,
    lg: screenWidth < 375 ? 20 : 24,
    xl: screenWidth < 375 ? 24 : 32,
  },

  // Android-specific container styles
  container: {
    paddingHorizontal: screenWidth < 375 ? 16 : 20,
    paddingVertical: screenWidth < 375 ? 16 : 20,
    marginHorizontal: screenWidth < 375 ? 8 : 12,
    marginVertical: screenWidth < 375 ? 8 : 12,
  },

  // Android-specific button styles
  button: {
    height: 56,
    borderRadius: 28,
    paddingHorizontal: 24,
    paddingVertical: 16,
    minWidth: 88,
  },

  // Android-specific card styles
  card: {
    borderRadius: 16,
    padding: 20,
    margin: 12,
    elevation: 8,
  },

  // Android-specific navigation styles
  navigation: {
    height: 80,
    paddingHorizontal: 24,
    paddingVertical: 20,
    paddingBottom: 32,
    borderRadius: 24,
  },
};

// Helper function to get Android-specific spacing
export const getAndroidSpacing = (size: 'xs' | 'sm' | 'md' | 'lg' | 'xl') => {
  return AndroidLayout.responsiveSpacing[size];
};

// Helper function to get Android-specific padding
export const getAndroidPadding = (size: 'xs' | 'sm' | 'md' | 'lg' | 'xl') => {
  return AndroidLayout.responsiveSpacing[size];
};

// Helper function to check if device is Android
export const isAndroid = Platform.OS === 'android';

// Helper function to get Android-specific safe area
export const getAndroidSafeArea = () => {
  return AndroidLayout.safeArea;
};

// Helper function to get Android-specific container style
export const getAndroidContainerStyle = () => {
  return AndroidLayout.container;
};

// Helper function to get Android-specific button style
export const getAndroidButtonStyle = () => {
  return AndroidLayout.button;
};

// Helper function to get Android-specific card style
export const getAndroidCardStyle = () => {
  return AndroidLayout.card;
};

// Helper function to get Android-specific navigation style
export const getAndroidNavigationStyle = () => {
  return AndroidLayout.navigation;
};

export default AndroidLayout;

// Environment configuration for React Native
// Note: React Native doesn't support process.env, so we use hardcoded values
// For production, you can use different configuration files or build-time variables

export const ENV = {
  // Mora Backend Configuration
  // Use localhost for web testing, local network IP for mobile testing
  MORA_BACKEND_URL: __DEV__ ? 'http://192.168.0.115:5002' : 'https://your-production-domain.com:5002',
  
  // Firebase Configuration
  FIREBASE_PROJECT_ID: 'femora-5d93e',
  
  // Development Settings
  NODE_ENV: __DEV__ ? 'development' : 'production',
  
  // Feature Flags
  ENABLE_DEBUG_LOGGING: __DEV__,
};

// Helper function to get environment variable
export const getEnvVar = (key: keyof typeof ENV): string => {
  return ENV[key];
};

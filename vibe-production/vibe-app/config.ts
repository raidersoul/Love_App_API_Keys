import Constants from 'expo-constants';

// ------------------------------------------------------------------ //
//  🔑  CONFIGURATION - PRODUCTION READY
// ------------------------------------------------------------------ //

function getDevBaseUrl(): string {
  // Attempt to derive the IP address of the Metro bundler / Expo dev server.
  // In Expo SDK 49+ the host URI is exposed at `expoConfig.hostUri`.
  // For older SDKs (or web), fall back to `manifest.debuggerHost`.
  // Both values typically look like "192.168.X.Y:19000".
  const hostUri = (Constants as any).expoConfig?.hostUri ?? (Constants as any).manifest?.debuggerHost ?? '';
  const ip = hostUri.split(':')[0];
  return ip ? `http://${ip}:3001` : 'http://localhost:3001';
}

// Backend API Configuration
export const API_CONFIG = {
  BASE_URL: __DEV__ ? getDevBaseUrl() : 'https://your-production-api.com',
  TIMEOUT: 30000, // 30 seconds
  RETRY_ATTEMPTS: 3,
};

// App Configuration
export const APP_CONFIG = {
  SOFT_FAIL: true,
  DEFAULT_PAGES: 3,
  SAMPLE_SIZE: 10,
  MAX_SAVED_IDEAS: 50,
  SHARE_APP_URL: 'https://vibe-dating.app', // Update with actual app store links
};

// Date Type Configurations
export const DATE_TYPES = {
  SPONTANEOUS: {
    id: 'spontaneous',
    title: 'Spontaneous ✨',
    subtitle: 'Unexpected & adventurous',
    color: '#FF6B6B',
    icon: 'sparkles',
    prompt: 'Focus on spontaneous, unexpected, and adventurous experiences that break routine and create memorable moments.'
  },
  LUNCH: {
    id: 'lunch',
    title: 'Lunch Date 🥪',
    subtitle: 'Casual & conversation-focused',
    color: '#4ECDC4',
    icon: 'coffee',
    prompt: 'Design lunch-time experiences that are relaxed, conversation-friendly, and perfect for getting to know someone in a comfortable setting.'
  },
  OUTDOOR: {
    id: 'outdoor',
    title: 'Outdoor Fun 🌳',
    subtitle: 'Nature & active experiences',
    color: '#45B7D1',
    icon: 'tree-pine',
    prompt: 'Create outdoor experiences that connect with nature, encourage physical activity, and provide beautiful settings for connection.'
  }
};

// Theme Configuration
export const THEME = {
  colors: {
    primary: '#FF6B6B',
    secondary: '#4ECDC4',
    accent: '#45B7D1',
    background: '#F7F9F9',
    surface: '#FFFFFF',
    text: '#2D3748',
    textSecondary: '#A0AEC0',
    success: '#48BB78',
    warning: '#ED8936',
    error: '#F56565',
    border: '#E2E8F0',
  },
  fonts: {
    heading: 'Poppins-Bold',
    headingSemiBold: 'Poppins-SemiBold',
    body: 'Inter-Regular',
    bodyMedium: 'Inter-Medium',
    bodySemiBold: 'Inter-SemiBold',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
  },
  shadows: {
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 3,
      elevation: 2,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.15,
      shadowRadius: 6,
      elevation: 4,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.2,
      shadowRadius: 12,
      elevation: 8,
    },
  },
};

// Legal & Ethical Configuration
export const LEGAL_CONFIG = {
  TERMS_URL: 'https://vibe-dating.app/terms',
  PRIVACY_URL: 'https://vibe-dating.app/privacy',
  SUPPORT_EMAIL: 'support@vibe-dating.app',
  MIN_AGE: 18,
  ETHICAL_GUIDELINES: [
    'Only use this app on your own profile or with explicit consent',
    'Respect privacy and only analyze public information',
    'Use generated ideas as inspiration, not as manipulation tools',
    'Be honest and authentic in your interactions',
    'Report any misuse or concerning behavior'
  ]
};

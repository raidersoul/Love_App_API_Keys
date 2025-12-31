
// ------------------------------------------------------------------ //
//  📱 TYPE DEFINITIONS - PRODUCTION READY
// ------------------------------------------------------------------ //

export interface User {
  id: string;
  name: string;
  email?: string;
  avatar?: string;
  createdAt: string;
  preferences: UserPreferences;
}

export interface UserPreferences {
  favoriteLocations: string[];
  preferredDateTypes: string[];
  customPrompts: { [key: string]: string };
  notificationsEnabled: boolean;
  dataRetentionDays: number;
}

export interface TwitterProfile {
  id: string;
  username: string;
  name: string;
  bio: string;
  counts: {
    followers: number;
    following: number;
    tweets: number;
    likes: number;
  };
  images: {
    profile_pic_url?: string;
    banner_url?: string;
  };
  verified?: boolean;
  location?: string;
}

export interface DateIdea {
  id: string;
  title: string;
  description: string;
  whyItFits: string;
  dateType: string;
  timeline: string;
  budget: '$' | '$$' | '$$$' | '$$$$';
  proTips: string[];
  emotionalTagline: string;
  location: string;
  referenceImage?: string;
  isSaved: boolean;
  createdAt: string;
  twitterHandle: string;
}

export interface SavedDateIdea extends DateIdea {
  savedAt: string;
  notes?: string;
  userRating?: number;
}

export interface AppState {
  user: User | null;
  currentTwitterHandle: string;
  currentLocation: string;
  selectedDateType: string;
  customPrompt: string;
  isLoading: boolean;
  error: string | null;
  twitterData: any | null;
  dateIdeas: DateIdea[];
  savedIdeas: SavedDateIdea[];
  hasSeenOnboarding: boolean;
  hasAcceptedTerms: boolean;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface ShareData {
  title: string;
  message: string;
  url?: string;
}

export interface AnalyticsEvent {
  eventName: string;
  parameters: { [key: string]: any };
  timestamp: string;
}

// Navigation Types
export type RootStackParamList = {
  Welcome: undefined;
  EthicalWarning: undefined;
  TermsOfService: undefined;
  MainTabs: undefined;
  Generate: undefined;
  DateTypeSelection: undefined;
  Results: { dateIdeas: DateIdea[] };
  SavedIdeas: undefined;
  Profile: undefined;
  IdeaDetail: { idea: DateIdea };
};

export type MainTabParamList = {
  Generate: undefined;
  SavedIdeas: undefined;
  Profile: undefined;
};

// Component Props Types
export interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  icon?: string;
  fullWidth?: boolean;
}

export interface CardProps {
  children: React.ReactNode;
  style?: any;
  shadow?: 'sm' | 'md' | 'lg';
  padding?: 'sm' | 'md' | 'lg';
  onPress?: () => void;
}

export interface InputProps {
  label?: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  error?: string;
  disabled?: boolean;
  multiline?: boolean;
  numberOfLines?: number;
  icon?: string;
  secureTextEntry?: boolean;
}


import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppState, User, DateIdea, SavedDateIdea, TwitterProfile } from '../types';
import { apiService } from '../services/apiService';
import { storageService } from '../services/storageService';
import { generateUUID } from '../utils/uuid';

const STORAGE_KEYS = {
  USER: '@vibe_user',
  SAVED_IDEAS: '@vibe_saved_ideas',
  ONBOARDING: '@vibe_onboarding',
  TERMS_ACCEPTED: '@vibe_terms',
};

type AppContextType = {
  // State
  user: User | null;
  currentTwitterHandle: string;
  currentLocation: string;
  selectedDateType: string;
  customPrompt: string;
  isLoading: boolean;
  error: string | null;
  twitterData: TwitterProfile | null;
  dateIdeas: DateIdea[];
  savedIdeas: SavedDateIdea[];
  hasSeenOnboarding: boolean;
  hasAcceptedTerms: boolean;

  // Actions
  setCurrentTwitterHandle: (handle: string) => void;
  setCurrentLocation: (location: string) => void;
  setSelectedDateType: (type: string) => void;
  setCustomPrompt: (prompt: string) => void;
  setError: (error: string | null) => void;
  
  // User Management
  createUser: (name: string) => Promise<void>;
  updateUser: (updates: Partial<User>) => Promise<void>;
  
  // Twitter & Generation
  scrapeTwitterProfile: () => Promise<TwitterProfile>;
  generateDateIdeas: () => Promise<DateIdea[]>;
  
  // Saved Ideas Management
  saveIdea: (idea: DateIdea, notes?: string) => Promise<void>;
  unsaveIdea: (ideaId: string) => Promise<void>;
  updateSavedIdea: (ideaId: string, updates: Partial<SavedDateIdea>) => Promise<void>;
  loadSavedIdeas: () => Promise<void>;
  
  // Onboarding & Terms
  completeOnboarding: () => Promise<void>;
  acceptTerms: () => Promise<void>;
  
  // Utility
  resetState: () => void;
  clearAllData: () => Promise<void>;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  // Core State
  const [user, setUser] = useState<User | null>(null);
  const [currentTwitterHandle, setCurrentTwitterHandle] = useState('');
  const [currentLocation, setCurrentLocation] = useState('');
  const [selectedDateType, setSelectedDateType] = useState('spontaneous');
  const [customPrompt, setCustomPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [twitterData, setTwitterData] = useState<TwitterProfile | null>(null);
  const [dateIdeas, setDateIdeas] = useState<DateIdea[]>([]);
  const [savedIdeas, setSavedIdeas] = useState<SavedDateIdea[]>([]);
  const [hasSeenOnboarding, setHasSeenOnboarding] = useState(false);
  const [hasAcceptedTerms, setHasAcceptedTerms] = useState(false);

  // Initialize app state from storage
  useEffect(() => {
    initializeAppState();
  }, []);

  const initializeAppState = async () => {
    try {
      // Load user
      const userData = await storageService.getUser();
      if (userData) {
        setUser(userData);
      }

      // Load saved ideas
      const ideas = await storageService.getSavedIdeas();
      setSavedIdeas(ideas);

      // Load onboarding status
      const onboardingComplete = await AsyncStorage.getItem(STORAGE_KEYS.ONBOARDING);
      setHasSeenOnboarding(onboardingComplete === 'true');

      // Load terms acceptance
      const termsAccepted = await AsyncStorage.getItem(STORAGE_KEYS.TERMS_ACCEPTED);
      setHasAcceptedTerms(termsAccepted === 'true');
    } catch (error) {
      console.error('Error initializing app state:', error);
    }
  };

  // User Management
  const createUser = useCallback(async (name: string) => {
    try {
      const newUser: User = {
        id: generateUUID(),
        name,
        createdAt: new Date().toISOString(),
        preferences: {
          favoriteLocations: [],
          preferredDateTypes: ['spontaneous'],
          customPrompts: {},
          notificationsEnabled: true,
          dataRetentionDays: 30,
        },
      };

      await storageService.saveUser(newUser);
      setUser(newUser);
    } catch (error) {
      console.error('Error creating user:', error);
      setError('Failed to create user profile');
    }
  }, []);

  const updateUser = useCallback(async (updates: Partial<User>) => {
    if (!user) return;

    try {
      const updatedUser = { ...user, ...updates };
      await storageService.saveUser(updatedUser);
      setUser(updatedUser);
    } catch (error) {
      console.error('Error updating user:', error);
      setError('Failed to update profile');
    }
  }, [user]);

  // Twitter & Generation
  const scrapeTwitterProfile = useCallback(async (): Promise<TwitterProfile> => {
    if (!currentTwitterHandle.trim()) {
      throw new Error('Twitter handle is required');
    }

    setIsLoading(true);
    setError(null);

    try {
      const data = await apiService.scrapeTwitter(currentTwitterHandle.trim());
      setTwitterData(data);
      return data;
    } catch (error: any) {
      setError(error?.message || 'Failed to fetch Twitter profile');
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, [currentTwitterHandle]);

  const generateDateIdeas = useCallback(async (): Promise<DateIdea[]> => {
    if (!twitterData || !currentLocation.trim()) {
      throw new Error('Missing required data for generation');
    }

    setIsLoading(true);
    setError(null);

    try {
      const prompt = buildEnhancedPrompt(twitterData, currentLocation, selectedDateType, customPrompt);
      const generatedContent = await apiService.generateContent(prompt);
      
      const ideas = parseGeneratedIdeas(generatedContent, currentTwitterHandle, currentLocation, selectedDateType);
      setDateIdeas(ideas);
      return ideas;
    } catch (error: any) {
      setError(error?.message || 'Failed to generate date ideas');
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, [twitterData, currentLocation, selectedDateType, customPrompt, currentTwitterHandle]);

  // Saved Ideas Management
  const saveIdea = useCallback(async (idea: DateIdea, notes?: string) => {
    try {
      const savedIdea: SavedDateIdea = {
        ...idea,
        savedAt: new Date().toISOString(),
        notes,
        isSaved: true,
      };

      const updatedSavedIdeas = [...savedIdeas, savedIdea];
      await storageService.saveSavedIdeas(updatedSavedIdeas);
      setSavedIdeas(updatedSavedIdeas);

      // Update the idea in dateIdeas array if it exists
      setDateIdeas(prev => prev.map(i => i.id === idea.id ? { ...i, isSaved: true } : i));
    } catch (error) {
      console.error('Error saving idea:', error);
      setError('Failed to save idea');
    }
  }, [savedIdeas]);

  const unsaveIdea = useCallback(async (ideaId: string) => {
    try {
      const updatedSavedIdeas = savedIdeas.filter(idea => idea.id !== ideaId);
      await storageService.saveSavedIdeas(updatedSavedIdeas);
      setSavedIdeas(updatedSavedIdeas);

      // Update the idea in dateIdeas array if it exists
      setDateIdeas(prev => prev.map(i => i.id === ideaId ? { ...i, isSaved: false } : i));
    } catch (error) {
      console.error('Error removing saved idea:', error);
      setError('Failed to remove saved idea');
    }
  }, [savedIdeas]);

  const updateSavedIdea = useCallback(async (ideaId: string, updates: Partial<SavedDateIdea>) => {
    try {
      const updatedSavedIdeas = savedIdeas.map(idea => 
        idea.id === ideaId ? { ...idea, ...updates } : idea
      );
      await storageService.saveSavedIdeas(updatedSavedIdeas);
      setSavedIdeas(updatedSavedIdeas);
    } catch (error) {
      console.error('Error updating saved idea:', error);
      setError('Failed to update saved idea');
    }
  }, [savedIdeas]);

  const loadSavedIdeas = useCallback(async () => {
    try {
      const ideas = await storageService.getSavedIdeas();
      setSavedIdeas(ideas);
    } catch (error) {
      console.error('Error loading saved ideas:', error);
    }
  }, []);

  // Onboarding & Terms
  const completeOnboarding = useCallback(async () => {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.ONBOARDING, 'true');
      setHasSeenOnboarding(true);
    } catch (error) {
      console.error('Error completing onboarding:', error);
    }
  }, []);

  const acceptTerms = useCallback(async () => {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.TERMS_ACCEPTED, 'true');
      setHasAcceptedTerms(true);
    } catch (error) {
      console.error('Error accepting terms:', error);
    }
  }, []);

  // Utility
  const resetState = useCallback(() => {
    setCurrentTwitterHandle('');
    setCurrentLocation('');
    setSelectedDateType('spontaneous');
    setCustomPrompt('');
    setError(null);
    setTwitterData(null);
    setDateIdeas([]);
    setIsLoading(false);
  }, []);

  const clearAllData = useCallback(async () => {
    try {
      await AsyncStorage.multiRemove([
        STORAGE_KEYS.USER,
        STORAGE_KEYS.SAVED_IDEAS,
        STORAGE_KEYS.ONBOARDING,
        STORAGE_KEYS.TERMS_ACCEPTED,
      ]);
      
      setUser(null);
      setSavedIdeas([]);
      setHasSeenOnboarding(false);
      setHasAcceptedTerms(false);
      resetState();
    } catch (error) {
      console.error('Error clearing all data:', error);
      setError('Failed to clear data');
    }
  }, [resetState]);

  return (
    <AppContext.Provider
      value={{
        // State
        user,
        currentTwitterHandle,
        currentLocation,
        selectedDateType,
        customPrompt,
        isLoading,
        error,
        twitterData,
        dateIdeas,
        savedIdeas,
        hasSeenOnboarding,
        hasAcceptedTerms,

        // Actions
        setCurrentTwitterHandle,
        setCurrentLocation,
        setSelectedDateType,
        setCustomPrompt,
        setError,

        // User Management
        createUser,
        updateUser,

        // Twitter & Generation
        scrapeTwitterProfile,
        generateDateIdeas,

        // Saved Ideas Management
        saveIdea,
        unsaveIdea,
        updateSavedIdea,
        loadSavedIdeas,

        // Onboarding & Terms
        completeOnboarding,
        acceptTerms,

        // Utility
        resetState,
        clearAllData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

// Helper Functions
function buildEnhancedPrompt(
  twitterData: TwitterProfile,
  location: string,
  dateType: string,
  customPrompt: string
): string {
  const persona = `<<<TWITTER>>>\n${JSON.stringify(twitterData, null, 2)}\n<<<TWITTER>>>`;
  const loc = `<<<LOC>>>\n${location}\n<<<LOC>>>`;
  const dateTypePrompt = getDateTypePrompt(dateType);
  const custom = customPrompt ? `\n<<<CUSTOM_INSTRUCTIONS>>>\n${customPrompt}\n<<<CUSTOM_INSTRUCTIONS>>>` : '';

  return `🟢 VIBE MATCH ULTRA v2.0 - PRODUCTION READY 🟢
────────────────────────────────────────────────────

You are VibeMatch Ultra, an emotionally-intelligent dating concierge AI that creates magical, personalized date experiences. Your goal is to analyze someone's digital presence and create 5 wildly distinct, cinematic, and emotionally resonant date plans.

**DATE TYPE FOCUS:** ${dateTypePrompt}

**FORMATTING REQUIREMENTS:**
- Return exactly 5 date ideas
- Each idea must start with: ### [Title] — *[vibe tag]*
- Include: What & Where, Why it fits, Timeline, Budget, Pro-tips, Emotional Tagline
- Use cinematic, emotionally resonant language
- Reference specific profile elements when explaining "Why it fits"

${persona}

${loc}

${custom}

Generate 5 diverse, magical date experiences that feel like chapters from a film this person didn't know they were starring in.`;
}

function getDateTypePrompt(dateType: string): string {
  const prompts = {
    spontaneous: 'Focus on unexpected, adventurous experiences that break routine and create unforgettable moments.',
    lunch: 'Design relaxed, conversation-friendly lunch experiences perfect for meaningful connection.',
    outdoor: 'Create nature-connected, active experiences with beautiful settings for bonding.',
  };
  return prompts[dateType as keyof typeof prompts] || prompts.spontaneous;
}

function parseGeneratedIdeas(
  content: string,
  twitterHandle: string,
  location: string,
  dateType: string
): DateIdea[] {
  // Parse the generated content into structured DateIdea objects
  // This is a simplified parser - you might want to make it more robust
  const ideas: DateIdea[] = [];
  const sections = content.split('###').slice(1); // Remove empty first element

  sections.forEach((section, index) => {
    const lines = section.trim().split('\n');
    const titleLine = lines[0];
    const titleMatch = titleLine.match(/^(.+?)\s*—\s*\*(.+?)\*/);
    
    if (titleMatch) {
      const title = titleMatch[1].trim();
      const vibeTag = titleMatch[2].trim();
      
      const idea: DateIdea = {
        id: generateUUID(),
        title,
        description: extractSection(section, 'What & Where') || 'Creative date experience',
        whyItFits: extractSection(section, 'Why it fits') || 'Perfectly matched to your vibe',
        dateType,
        timeline: extractSection(section, 'Timeline') || 'Flexible timing',
        budget: extractBudget(section) || '$$',
        proTips: extractProTips(section) || [],
        emotionalTagline: extractSection(section, 'Emotional Tagline') || vibeTag,
        location,
        isSaved: false,
        createdAt: new Date().toISOString(),
        twitterHandle,
      };
      
      ideas.push(idea);
    }
  });

  return ideas;
}

function extractSection(content: string, sectionName: string): string | null {
  const regex = new RegExp(`\\*\\*${sectionName}\\*\\*[:\\s]*([^*]+)`, 'i');
  const match = content.match(regex);
  return match ? match[1].trim() : null;
}

function extractBudget(content: string): '$' | '$$' | '$$$' | '$$$$' | null {
  const budgetMatch = content.match(/\*\*Budget\*\*[:\s]*(\$+)/i);
  return budgetMatch ? budgetMatch[1] as any : null;
}

function extractProTips(content: string): string[] {
  const tipsMatch = content.match(/\*\*Pro-tips\*\*[:\s]*([^*]+)/i);
  if (!tipsMatch) return [];
  
  return tipsMatch[1]
    .split(/[,;]/)
    .map(tip => tip.trim())
    .filter(tip => tip.length > 0);
}

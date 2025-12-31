
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, SavedDateIdea } from '../types';

const STORAGE_KEYS = {
  USER: '@vibe_user',
  SAVED_IDEAS: '@vibe_saved_ideas',
  ONBOARDING: '@vibe_onboarding',
  TERMS_ACCEPTED: '@vibe_terms',
  APP_SETTINGS: '@vibe_settings',
};

class StorageService {
  async saveUser(user: User): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    } catch (error) {
      console.error('Error saving user:', error);
      throw new Error('Failed to save user data');
    }
  }

  async getUser(): Promise<User | null> {
    try {
      const userData = await AsyncStorage.getItem(STORAGE_KEYS.USER);
      return userData ? JSON.parse(userData) : null;
    } catch (error) {
      console.error('Error loading user:', error);
      return null;
    }
  }

  async saveSavedIdeas(ideas: SavedDateIdea[]): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.SAVED_IDEAS, JSON.stringify(ideas));
    } catch (error) {
      console.error('Error saving ideas:', error);
      throw new Error('Failed to save ideas');
    }
  }

  async getSavedIdeas(): Promise<SavedDateIdea[]> {
    try {
      const ideasData = await AsyncStorage.getItem(STORAGE_KEYS.SAVED_IDEAS);
      return ideasData ? JSON.parse(ideasData) : [];
    } catch (error) {
      console.error('Error loading saved ideas:', error);
      return [];
    }
  }

  async setOnboardingComplete(): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.ONBOARDING, 'true');
    } catch (error) {
      console.error('Error setting onboarding complete:', error);
    }
  }

  async isOnboardingComplete(): Promise<boolean> {
    try {
      const value = await AsyncStorage.getItem(STORAGE_KEYS.ONBOARDING);
      return value === 'true';
    } catch (error) {
      console.error('Error checking onboarding status:', error);
      return false;
    }
  }

  async setTermsAccepted(): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.TERMS_ACCEPTED, 'true');
    } catch (error) {
      console.error('Error setting terms accepted:', error);
    }
  }

  async isTermsAccepted(): Promise<boolean> {
    try {
      const value = await AsyncStorage.getItem(STORAGE_KEYS.TERMS_ACCEPTED);
      return value === 'true';
    } catch (error) {
      console.error('Error checking terms status:', error);
      return false;
    }
  }

  async saveAppSettings(settings: any): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.APP_SETTINGS, JSON.stringify(settings));
    } catch (error) {
      console.error('Error saving app settings:', error);
    }
  }

  async getAppSettings(): Promise<any> {
    try {
      const settingsData = await AsyncStorage.getItem(STORAGE_KEYS.APP_SETTINGS);
      return settingsData ? JSON.parse(settingsData) : {};
    } catch (error) {
      console.error('Error loading app settings:', error);
      return {};
    }
  }

  async clearAllData(): Promise<void> {
    try {
      await AsyncStorage.multiRemove([
        STORAGE_KEYS.USER,
        STORAGE_KEYS.SAVED_IDEAS,
        STORAGE_KEYS.ONBOARDING,
        STORAGE_KEYS.TERMS_ACCEPTED,
        STORAGE_KEYS.APP_SETTINGS,
      ]);
    } catch (error) {
      console.error('Error clearing all data:', error);
      throw new Error('Failed to clear data');
    }
  }

  async getStorageSize(): Promise<{ keys: number; estimatedSize: string }> {
    try {
      const keys = await AsyncStorage.getAllKeys();
      let totalSize = 0;

      for (const key of keys) {
        if (key.startsWith('@vibe_')) {
          const value = await AsyncStorage.getItem(key);
          if (value) {
            totalSize += value.length;
          }
        }
      }

      return {
        keys: keys.filter(key => key.startsWith('@vibe_')).length,
        estimatedSize: `${(totalSize / 1024).toFixed(1)} KB`,
      };
    } catch (error) {
      console.error('Error calculating storage size:', error);
      return { keys: 0, estimatedSize: '0 KB' };
    }
  }
}

export const storageService = new StorageService();

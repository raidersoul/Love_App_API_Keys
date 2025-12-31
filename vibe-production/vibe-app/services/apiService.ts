
import { API_CONFIG } from '../config';
import { TwitterProfile, ApiResponse } from '../types';

class ApiService {
  private baseURL: string;
  private timeout: number;
  private retryAttempts: number;

  constructor() {
    this.baseURL = API_CONFIG.BASE_URL;
    this.timeout = API_CONFIG.TIMEOUT;
    this.retryAttempts = API_CONFIG.RETRY_ATTEMPTS;
  }

  private async makeRequest<T>(
    endpoint: string,
    options: RequestInit = {},
    attempt: number = 1
  ): Promise<T> {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), this.timeout);

      const response = await fetch(`${this.baseURL}${endpoint}`, {
        ...options,
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      return data;
    } catch (error: any) {
      console.error(`API request failed (attempt ${attempt}):`, error);

      if (attempt < this.retryAttempts && error.name !== 'AbortError') {
        console.log(`Retrying request to ${endpoint} (attempt ${attempt + 1})`);
        await this.delay(1000 * attempt); // Exponential backoff
        return this.makeRequest<T>(endpoint, options, attempt + 1);
      }

      throw new Error(
        error.message || 'Network request failed. Please check your connection and try again.'
      );
    }
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async scrapeTwitter(username: string): Promise<TwitterProfile> {
    try {
      const response = await this.makeRequest<any>('/api/twitter/scrape', {
        method: 'POST',
        body: JSON.stringify({ username }),
      });

      if (response.error) {
        throw new Error(response.error);
      }

      // Transform the response to match our TwitterProfile interface
      const data = response.data || response;
      
      return {
        id: data.id || '',
        username: data.userName || username,
        name: data.name || data.displayName || '',
        bio: data.description || data.bio || '',
        counts: {
          followers: data.followers || data.followersCount || 0,
          following: data.following || data.followingCount || 0,
          tweets: data.statusesCount || data.tweetsCount || 0,
          likes: data.favouritesCount || data.likesCount || 0,
        },
        images: {
          profile_pic_url: data.profilePicture || data.profile_image_url,
          banner_url: data.coverPicture || data.profile_banner_url,
        },
        verified: data.verified || false,
        location: data.location || '',
      };
    } catch (error: any) {
      console.error('Error scraping Twitter profile:', error);
      throw new Error(
        error.message || 'Failed to fetch Twitter profile. Please verify the username and try again.'
      );
    }
  }

  async generateContent(prompt: string, model: string = 'gpt-4'): Promise<string> {
    try {
      const response = await this.makeRequest<any>('/api/openai/generate', {
        method: 'POST',
        body: JSON.stringify({ prompt, model }),
      });

      if (response.error) {
        throw new Error(response.error);
      }

      // Extract content from OpenAI response format
      const content = response.choices?.[0]?.message?.content || response.content || '';
      
      if (!content) {
        throw new Error('No content generated');
      }

      return content;
    } catch (error: any) {
      console.error('Error generating content:', error);
      throw new Error(
        error.message || 'Failed to generate date ideas. Please try again.'
      );
    }
  }

  async checkHealth(): Promise<boolean> {
    try {
      await this.makeRequest('/health');
      return true;
    } catch (error) {
      console.error('Health check failed:', error);
      return false;
    }
  }
}

export const apiService = new ApiService();

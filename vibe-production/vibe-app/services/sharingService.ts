
import { Share, Alert } from 'react-native';
import { DateIdea, ShareData } from '../types';
import { APP_CONFIG } from '../config';

class SharingService {
  async shareIdea(idea: DateIdea): Promise<void> {
    try {
      const shareData: ShareData = {
        title: `Check out this date idea: ${idea.title}`,
        message: this.formatIdeaForSharing(idea),
        url: APP_CONFIG.SHARE_APP_URL,
      };

      const result = await Share.share({
        title: shareData.title,
        message: `${shareData.message}\n\nGenerated with Vibe - AI Dating Assistant\n${shareData.url}`,
        url: shareData.url,
      });

      if (result.action === Share.sharedAction) {
        console.log('Successfully shared idea');
      }
    } catch (error: any) {
      console.error('Error sharing idea:', error);
      Alert.alert(
        'Sharing Failed',
        'Unable to share this date idea. Please try again.',
        [{ text: 'OK' }]
      );
    }
  }

  async shareApp(): Promise<void> {
    try {
      const result = await Share.share({
        title: 'Vibe - AI Dating Assistant',
        message: `Check out Vibe - the AI-powered dating assistant that creates personalized date ideas based on someone's social media vibe! 💕✨\n\n${APP_CONFIG.SHARE_APP_URL}`,
        url: APP_CONFIG.SHARE_APP_URL,
      });

      if (result.action === Share.sharedAction) {
        console.log('Successfully shared app');
      }
    } catch (error: any) {
      console.error('Error sharing app:', error);
      Alert.alert(
        'Sharing Failed',
        'Unable to share the app. Please try again.',
        [{ text: 'OK' }]
      );
    }
  }

  async shareMultipleIdeas(ideas: DateIdea[]): Promise<void> {
    try {
      const ideaList = ideas
        .slice(0, 3) // Limit to first 3 ideas to avoid too long message
        .map((idea, index) => `${index + 1}. ${idea.title} - ${idea.description}`)
        .join('\n\n');

      const message = `Here are some amazing date ideas I found:\n\n${ideaList}\n\nGenerated with Vibe - AI Dating Assistant\n${APP_CONFIG.SHARE_APP_URL}`;

      const result = await Share.share({
        title: 'Amazing Date Ideas from Vibe',
        message,
        url: APP_CONFIG.SHARE_APP_URL,
      });

      if (result.action === Share.sharedAction) {
        console.log('Successfully shared multiple ideas');
      }
    } catch (error: any) {
      console.error('Error sharing multiple ideas:', error);
      Alert.alert(
        'Sharing Failed',
        'Unable to share these date ideas. Please try again.',
        [{ text: 'OK' }]
      );
    }
  }

  private formatIdeaForSharing(idea: DateIdea): string {
    return `💕 ${idea.title}
    
${idea.description}

✨ Why it fits: ${idea.whyItFits}

⏰ Timeline: ${idea.timeline}
💰 Budget: ${idea.budget}
📍 Location: ${idea.location}

${idea.emotionalTagline}`;
  }

  async copyIdeaToClipboard(idea: DateIdea): Promise<void> {
    try {
      const { Clipboard } = require('@react-native-clipboard/clipboard');
      const formattedIdea = this.formatIdeaForSharing(idea);
      await Clipboard.setString(formattedIdea);
      
      Alert.alert(
        'Copied!',
        'Date idea has been copied to your clipboard.',
        [{ text: 'OK' }]
      );
    } catch (error) {
      console.error('Error copying to clipboard:', error);
      // Fallback to sharing if clipboard fails
      await this.shareIdea(idea);
    }
  }
}

export const sharingService = new SharingService();

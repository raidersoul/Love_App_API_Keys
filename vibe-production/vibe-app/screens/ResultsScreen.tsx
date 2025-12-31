
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  Alert,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { SafeAreaContainer } from '../components/ui/SafeAreaContainer';
import { Button } from '../components/ui/Button';
import { IdeaCard } from '../components/IdeaCard';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { ProfileHeader } from '../components/ProfileHeader';
import { THEME } from '../config';
import { useApp } from '../context/AppContext';
import { DateIdea } from '../types';

interface ResultsScreenProps {
  navigation: any;
}

export const ResultsScreen: React.FC<ResultsScreenProps> = ({ navigation }) => {
  const {
    isLoading,
    error,
    dateIdeas,
    twitterData,
    currentLocation,
    selectedDateType,
    generateDateIdeas,
    saveIdea,
    unsaveIdea,
    savedIdeas,
    resetState,
  } = useApp();

  const [hasGenerated, setHasGenerated] = useState(false);

  useEffect(() => {
    if (!hasGenerated && twitterData && currentLocation) {
      generateIdeas();
    }
  }, []);

  const generateIdeas = async () => {
    if (hasGenerated) return;
    
    try {
      setHasGenerated(true);
      await generateDateIdeas();
    } catch (error: any) {
      Alert.alert(
        'Generation Failed',
        error.message || 'Failed to generate date ideas. Please try again.',
        [
          { text: 'Go Back', onPress: () => navigation.goBack() },
          { text: 'Retry', onPress: () => {
            setHasGenerated(false);
            generateIdeas();
          }},
        ]
      );
    }
  };

  const handleSaveIdea = async (idea: DateIdea) => {
    try {
      await saveIdea(idea);
    } catch (error) {
      Alert.alert('Error', 'Failed to save idea. Please try again.');
    }
  };

  const handleUnsaveIdea = async (ideaId: string) => {
    try {
      await unsaveIdea(ideaId);
    } catch (error) {
      Alert.alert('Error', 'Failed to remove saved idea. Please try again.');
    }
  };

  const handleIdeaPress = (idea: DateIdea) => {
    navigation.navigate('IdeaDetail', { idea });
  };

  const handleGenerateMore = () => {
    setHasGenerated(false);
    generateIdeas();
  };

  const handleStartOver = () => {
    Alert.alert(
      'Start Over',
      'This will clear the current analysis and take you back to the beginning.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Start Over',
          onPress: () => {
            resetState();
            navigation.navigate('Generate');
          },
        },
      ]
    );
  };

  const getHeaderStyle = (): ViewStyle => ({
    marginBottom: THEME.spacing.lg,
  });

  const getTitleStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.heading,
    fontSize: 24,
    color: THEME.colors.text,
    textAlign: 'center',
    marginBottom: THEME.spacing.sm,
  });

  const getSubtitleStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.body,
    fontSize: 16,
    color: THEME.colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  });

  const getLoadingContainerStyle = (): ViewStyle => ({
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: THEME.spacing.xl,
  });

  const getLoadingTextStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.bodyMedium,
    fontSize: 16,
    color: THEME.colors.text,
    textAlign: 'center',
    marginTop: THEME.spacing.lg,
    lineHeight: 24,
  });

  const getErrorContainerStyle = (): ViewStyle => ({
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: THEME.spacing.xl,
  });

  const getErrorTextStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.body,
    fontSize: 16,
    color: THEME.colors.error,
    textAlign: 'center',
    marginBottom: THEME.spacing.xl,
    lineHeight: 24,
  });

  const getActionButtonsStyle = (): ViewStyle => ({
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: THEME.spacing.lg,
    gap: THEME.spacing.md,
  });

  // Mark ideas as saved if they exist in savedIdeas
  const enhancedIdeas = dateIdeas.map(idea => ({
    ...idea,
    isSaved: savedIdeas.some(saved => saved.id === idea.id),
  }));

  const renderIdeaCard = ({ item, index }: { item: DateIdea; index: number }) => (
    <View style={{ 
      marginBottom: THEME.spacing.lg,
      transform: [{ scale: 1 }], // For potential animation
    }}>
      <IdeaCard
        idea={item}
        onSave={handleSaveIdea}
        onUnsave={handleUnsaveIdea}
        onPress={() => handleIdeaPress(item)}
      />
    </View>
  );

  if (isLoading) {
    return (
      <SafeAreaContainer>
        <View style={getLoadingContainerStyle()}>
          <LoadingSpinner size={48} />
          <Text style={getLoadingTextStyle()}>
            ✨ Crafting magical date experiences...{'\n'}
            Analyzing @{twitterData?.username}'s vibe and finding perfect matches in {currentLocation}
          </Text>
        </View>
      </SafeAreaContainer>
    );
  }

  if (error) {
    return (
      <SafeAreaContainer>
        <View style={getErrorContainerStyle()}>
          <Text style={getErrorTextStyle()}>{error}</Text>
          <View style={{ flexDirection: 'row', gap: THEME.spacing.md }}>
            <Button
              title="Go Back"
              onPress={() => navigation.goBack()}
              variant="outline"
              size="md"
              style={{ flex: 1 }}
            />
            <Button
              title="Retry"
              onPress={() => {
                setHasGenerated(false);
                generateIdeas();
              }}
              variant="primary"
              size="md"
              style={{ flex: 1 }}
            />
          </View>
        </View>
      </SafeAreaContainer>
    );
  }

  return (
    <SafeAreaContainer>
      <FlatList
        data={enhancedIdeas}
        renderItem={renderIdeaCard}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={() => (
          <View style={getHeaderStyle()}>
            <Text style={getTitleStyle()}>
              Date Ideas for @{twitterData?.username}
            </Text>
            <Text style={getSubtitleStyle()}>
              {enhancedIdeas.length} personalized {selectedDateType} experiences in {currentLocation}
            </Text>
            
            {twitterData && (
              <View style={{ marginTop: THEME.spacing.lg }}>
                <ProfileHeader profile={twitterData} showStats={false} />
              </View>
            )}
          </View>
        )}
        ListFooterComponent={() => (
          <View style={getActionButtonsStyle()}>
            <Button
              title="Generate More"
              onPress={handleGenerateMore}
              variant="secondary"
              size="md"
              icon="refresh"
              style={{ flex: 1 }}
              disabled={isLoading}
            />
            
            <Button
              title="Start Over"
              onPress={handleStartOver}
              variant="outline"
              size="md"
              icon="home-outline"
              style={{ flex: 1 }}
            />
          </View>
        )}
        contentContainerStyle={{ paddingBottom: THEME.spacing.lg }}
      />
    </SafeAreaContainer>
  );
};

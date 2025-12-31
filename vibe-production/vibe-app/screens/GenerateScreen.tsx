
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Alert,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaContainer } from '../components/ui/SafeAreaContainer';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { ProfileHeader } from '../components/ProfileHeader';
import { THEME } from '../config';
import { useApp } from '../context/AppContext';

interface GenerateScreenProps {
  navigation: any;
}

export const GenerateScreen: React.FC<GenerateScreenProps> = ({ navigation }) => {
  const {
    currentTwitterHandle,
    setCurrentTwitterHandle,
    twitterData,
    isLoading,
    error,
    scrapeTwitterProfile,
    resetState,
  } = useApp();

  const [hasValidProfile, setHasValidProfile] = useState(false);

  useEffect(() => {
    setHasValidProfile(!!twitterData);
  }, [twitterData]);

  const handleAnalyzeProfile = async () => {
    if (!currentTwitterHandle.trim()) {
      Alert.alert('Twitter Handle Required', 'Please enter a Twitter username to analyze.');
      return;
    }

    try {
      await scrapeTwitterProfile();
    } catch (error: any) {
      Alert.alert(
        'Analysis Failed',
        error.message || 'Unable to analyze this profile. Please check the username and try again.',
        [{ text: 'OK' }]
      );
    }
  };

  const handleContinue = () => {
    if (!hasValidProfile) {
      Alert.alert('Profile Analysis Required', 'Please analyze a Twitter profile first.');
      return;
    }
    navigation.navigate('DateTypeSelection');
  };

  const handleReset = () => {
    Alert.alert(
      'Start Over',
      'This will clear the current analysis. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Start Over', onPress: resetState },
      ]
    );
  };

  const getHeaderStyle = (): ViewStyle => ({
    marginBottom: THEME.spacing.xl,
  });

  const getTitleStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.heading,
    fontSize: 28,
    color: THEME.colors.text,
    textAlign: 'center',
    marginBottom: THEME.spacing.sm,
  });

  const getSubtitleStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.body,
    fontSize: 16,
    color: THEME.colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  });

  const getStepNumberStyle = (): ViewStyle => ({
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: THEME.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: THEME.spacing.md,
  });

  const getStepContainerStyle = (): ViewStyle => ({
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: THEME.spacing.lg,
  });

  const getStepTitleStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.headingSemiBold,
    fontSize: 18,
    color: THEME.colors.text,
    flex: 1,
  });

  const getWarningBoxStyle = (): ViewStyle => ({
    backgroundColor: `${THEME.colors.warning}20`,
    borderLeftWidth: 4,
    borderLeftColor: THEME.colors.warning,
    padding: THEME.spacing.md,
    borderRadius: THEME.borderRadius.md,
    marginBottom: THEME.spacing.lg,
  });

  const getWarningTextStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.body,
    fontSize: 14,
    color: THEME.colors.text,
    lineHeight: 20,
  });

  const getErrorBoxStyle = (): ViewStyle => ({
    backgroundColor: `${THEME.colors.error}20`,
    borderLeftWidth: 4,
    borderLeftColor: THEME.colors.error,
    padding: THEME.spacing.md,
    borderRadius: THEME.borderRadius.md,
    marginBottom: THEME.spacing.lg,
  });

  const getErrorTextStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.bodySemiBold,
    fontSize: 14,
    color: THEME.colors.error,
    lineHeight: 20,
  });

  const isAnalyzing = isLoading;
  const canContinue = hasValidProfile && !isAnalyzing;

  return (
    <SafeAreaContainer>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={getHeaderStyle()}>
          <Text style={getTitleStyle()}>Craft a New Vibe</Text>
          <Text style={getSubtitleStyle()}>
            Create personalized date ideas by analyzing someone's social media vibe
          </Text>
        </View>

        <View style={getWarningBoxStyle()}>
          <Text style={getWarningTextStyle()}>
            ⚠️ Remember: Only analyze profiles with permission. Use this for inspiration, not manipulation.
          </Text>
        </View>

        {/* Step 1: Analyze Profile */}
        <Card padding="lg" style={{ marginBottom: THEME.spacing.lg }}>
          <View style={getStepContainerStyle()}>
            <View style={getStepNumberStyle()}>
              <Text style={{
                fontFamily: THEME.fonts.bodySemiBold,
                fontSize: 16,
                color: THEME.colors.surface,
              }}>1</Text>
            </View>
            <Text style={getStepTitleStyle()}>Analyze Twitter Profile</Text>
            {hasValidProfile && (
              <Ionicons name="checkmark-circle" size={24} color={THEME.colors.success} />
            )}
          </View>

          <Input
            placeholder="Enter Twitter username (without @)"
            value={currentTwitterHandle}
            onChangeText={setCurrentTwitterHandle}
            icon="logo-twitter"
            disabled={isAnalyzing}
          />

          {error && (
            <View style={getErrorBoxStyle()}>
              <Text style={getErrorTextStyle()}>{error}</Text>
            </View>
          )}

          <Button
            title={isAnalyzing ? "Analyzing..." : hasValidProfile ? "Analyze Different Profile" : "Analyze Profile"}
            onPress={handleAnalyzeProfile}
            variant="secondary"
            size="md"
            fullWidth
            disabled={isAnalyzing || !currentTwitterHandle.trim()}
            loading={isAnalyzing}
            icon={hasValidProfile ? "refresh" : "search"}
          />

          {hasValidProfile && (
            <Button
              title="Reset Analysis"
              onPress={handleReset}
              variant="outline"
              size="sm"
              fullWidth
              style={{ marginTop: THEME.spacing.sm }}
              icon="trash-outline"
            />
          )}
        </Card>

        {/* Profile Preview */}
        {twitterData && (
          <View style={{ marginBottom: THEME.spacing.lg }}>
            <ProfileHeader profile={twitterData} showStats />
          </View>
        )}

        {/* Step 2: Continue */}
        {hasValidProfile && (
          <Card padding="lg">
            <View style={getStepContainerStyle()}>
              <View style={[getStepNumberStyle(), { backgroundColor: THEME.colors.secondary }]}>
                <Text style={{
                  fontFamily: THEME.fonts.bodySemiBold,
                  fontSize: 16,
                  color: THEME.colors.surface,
                }}>2</Text>
              </View>
              <Text style={getStepTitleStyle()}>Choose Date Type & Location</Text>
            </View>

            <Text style={{
              fontFamily: THEME.fonts.body,
              fontSize: 14,
              color: THEME.colors.textSecondary,
              marginBottom: THEME.spacing.md,
              lineHeight: 20,
            }}>
              Select what kind of date you're planning and where you'd like to go.
            </Text>

            <Button
              title="Continue to Date Setup"
              onPress={handleContinue}
              variant="primary"
              size="lg"
              fullWidth
              icon="arrow-forward"
            />
          </Card>
        )}

        <View style={{ height: THEME.spacing.lg }} />
      </ScrollView>
    </SafeAreaContainer>
  );
};

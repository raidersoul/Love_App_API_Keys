
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Alert,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { SafeAreaContainer } from '../components/ui/SafeAreaContainer';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { DateTypeCard } from '../components/DateTypeCard';
import { THEME, DATE_TYPES } from '../config';
import { useApp } from '../context/AppContext';

interface DateTypeSelectionScreenProps {
  navigation: any;
}

export const DateTypeSelectionScreen: React.FC<DateTypeSelectionScreenProps> = ({ navigation }) => {
  const {
    selectedDateType,
    setSelectedDateType,
    customPrompt,
    setCustomPrompt,
    currentLocation,
    setCurrentLocation,
    currentTwitterHandle,
  } = useApp();

  const [showCustomPrompt, setShowCustomPrompt] = useState(false);

  const handleContinue = () => {
    if (!currentLocation.trim()) {
      Alert.alert('Location Required', 'Please enter a location for your date ideas.');
      return;
    }

    navigation.navigate('Results');
  };

  const handleDateTypeSelect = (dateTypeId: string) => {
    setSelectedDateType(dateTypeId);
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

  const getSectionTitleStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.headingSemiBold,
    fontSize: 20,
    color: THEME.colors.text,
    marginBottom: THEME.spacing.md,
  });

  const getDateTypeGridStyle = (): ViewStyle => ({
    gap: THEME.spacing.md,
    marginBottom: THEME.spacing.xl,
  });

  const getCustomPromptToggleStyle = (): ViewStyle => ({
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: THEME.spacing.md,
  });

  const getToggleTextStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.bodyMedium,
    fontSize: 16,
    color: THEME.colors.text,
  });

  const getLocationInfoStyle = (): ViewStyle => ({
    backgroundColor: `${THEME.colors.secondary}20`,
    borderRadius: THEME.borderRadius.md,
    padding: THEME.spacing.md,
    marginBottom: THEME.spacing.lg,
  });

  const getInfoTextStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.body,
    fontSize: 14,
    color: THEME.colors.text,
    textAlign: 'center',
    lineHeight: 20,
  });

  const selectedConfig = DATE_TYPES[selectedDateType as keyof typeof DATE_TYPES];

  return (
    <SafeAreaContainer>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={getHeaderStyle()}>
          <Text style={getTitleStyle()}>Choose Your Vibe</Text>
          <Text style={getSubtitleStyle()}>
            What kind of date experience are you looking for with @{currentTwitterHandle}?
          </Text>
        </View>

        <Text style={getSectionTitleStyle()}>Date Type</Text>
        <View style={getDateTypeGridStyle()}>
          {Object.entries(DATE_TYPES).map(([key, config]) => (
            <DateTypeCard
              key={key}
              dateType={key as keyof typeof DATE_TYPES}
              isSelected={selectedDateType === key}
              onPress={() => handleDateTypeSelect(key)}
            />
          ))}
        </View>

        <Text style={getSectionTitleStyle()}>Location</Text>
        <View style={getLocationInfoStyle()}>
          <Text style={getInfoTextStyle()}>
            📍 Enter the city or area where you'd like to go on dates. Be specific for better recommendations!
          </Text>
        </View>
        
        <Input
          placeholder="e.g., Downtown San Francisco, Brooklyn NY, London"
          value={currentLocation}
          onChangeText={setCurrentLocation}
          icon="location-outline"
        />

        <View style={getCustomPromptToggleStyle()}>
          <Text style={getToggleTextStyle()}>Customize AI Instructions</Text>
          <Button
            title={showCustomPrompt ? "Hide" : "Show"}
            onPress={() => setShowCustomPrompt(!showCustomPrompt)}
            variant="ghost"
            size="sm"
            icon={showCustomPrompt ? "chevron-up" : "chevron-down"}
          />
        </View>

        {showCustomPrompt && (
          <Card padding="lg" style={{ marginBottom: THEME.spacing.lg }}>
            <Text style={{
              fontFamily: THEME.fonts.bodyMedium,
              fontSize: 14,
              color: THEME.colors.text,
              marginBottom: THEME.spacing.sm,
            }}>
              Current AI Focus: {selectedConfig?.title}
            </Text>
            
            <Text style={{
              fontFamily: THEME.fonts.body,
              fontSize: 13,
              color: THEME.colors.textSecondary,
              marginBottom: THEME.spacing.md,
              lineHeight: 18,
            }}>
              {selectedConfig?.prompt}
            </Text>

            <Input
              label="Additional Instructions (Optional)"
              placeholder="e.g., Prefer indoor activities, budget-friendly options, must be pet-friendly..."
              value={customPrompt}
              onChangeText={setCustomPrompt}
              multiline
              numberOfLines={3}
            />
          </Card>
        )}

        <View style={{ height: THEME.spacing.lg }} />
      </ScrollView>

      <Button
        title="Generate Date Ideas ✨"
        onPress={handleContinue}
        variant="primary"
        size="lg"
        fullWidth
        disabled={!currentLocation.trim()}
      />
    </SafeAreaContainer>
  );
};

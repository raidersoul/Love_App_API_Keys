
import React, { useState } from 'react';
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
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { THEME, LEGAL_CONFIG } from '../config';

interface EthicalWarningScreenProps {
  navigation: any;
}

export const EthicalWarningScreen: React.FC<EthicalWarningScreenProps> = ({ navigation }) => {
  const [hasReadAll, setHasReadAll] = useState(false);

  const handleScrollEndReached = () => {
    setHasReadAll(true);
  };

  const handleContinue = () => {
    if (!hasReadAll) {
      Alert.alert(
        'Please Read All Guidelines',
        'Please scroll through and read all ethical guidelines before continuing.',
        [{ text: 'OK' }]
      );
      return;
    }
    navigation.navigate('TermsOfService');
  };

  const handleGoBack = () => {
    navigation.goBack();
  };

  const getHeaderStyle = (): ViewStyle => ({
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: THEME.spacing.xl,
  });

  const getIconContainerStyle = (): ViewStyle => ({
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: `${THEME.colors.warning}20`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: THEME.spacing.md,
  });

  const getTitleStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.heading,
    fontSize: 24,
    color: THEME.colors.text,
    flex: 1,
  });

  const getSubtitleStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.body,
    fontSize: 16,
    color: THEME.colors.textSecondary,
    lineHeight: 24,
    marginBottom: THEME.spacing.xl,
  });

  const getGuidelineItemStyle = (): ViewStyle => ({
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: THEME.spacing.lg,
    paddingHorizontal: THEME.spacing.md,
  });

  const getGuidelineTextStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.body,
    fontSize: 15,
    color: THEME.colors.text,
    lineHeight: 22,
    flex: 1,
    marginLeft: THEME.spacing.md,
  });

  const getImportantBoxStyle = (): ViewStyle => ({
    backgroundColor: `${THEME.colors.error}10`,
    borderLeftWidth: 4,
    borderLeftColor: THEME.colors.error,
    padding: THEME.spacing.md,
    borderRadius: THEME.borderRadius.md,
    marginVertical: THEME.spacing.lg,
  });

  const getImportantTextStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.bodySemiBold,
    fontSize: 14,
    color: THEME.colors.error,
    lineHeight: 20,
  });

  const getButtonContainerStyle = (): ViewStyle => ({
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: THEME.spacing.xl,
    gap: THEME.spacing.md,
  });

  return (
    <SafeAreaContainer>
      <View style={getHeaderStyle()}>
        <View style={getIconContainerStyle()}>
          <Ionicons
            name="shield-checkmark"
            size={30}
            color={THEME.colors.warning}
          />
        </View>
        <Text style={getTitleStyle()}>Ethical Use Guidelines</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={true}
        onMomentumScrollEnd={(event) => {
          const { layoutMeasurement, contentOffset, contentSize } = event.nativeEvent;
          const isScrolledToEnd = layoutMeasurement.height + contentOffset.y >= contentSize.height - 20;
          if (isScrolledToEnd) {
            setHasReadAll(true);
          }
        }}
      >
        <Text style={getSubtitleStyle()}>
          Before you begin using Vibe, please carefully read and understand these important ethical guidelines. This app is designed to enhance genuine connections, not manipulate or deceive.
        </Text>

        <Card padding="md" style={{ marginBottom: THEME.spacing.lg }}>
          {LEGAL_CONFIG.ETHICAL_GUIDELINES.map((guideline, index) => (
            <View key={index} style={getGuidelineItemStyle()}>
              <Ionicons
                name="checkmark-circle"
                size={20}
                color={THEME.colors.success}
              />
              <Text style={getGuidelineTextStyle()}>{guideline}</Text>
            </View>
          ))}
        </Card>

        <View style={getImportantBoxStyle()}>
          <Text style={getImportantTextStyle()}>
            ⚠️ IMPORTANT: This app analyzes publicly available social media information. Always respect privacy, seek consent when appropriate, and use the generated insights ethically and responsibly.
          </Text>
        </View>

        <Card padding="md">
          <Text style={{
            fontFamily: THEME.fonts.headingSemiBold,
            fontSize: 16,
            color: THEME.colors.text,
            marginBottom: THEME.spacing.sm,
          }}>
            What We DON'T Do:
          </Text>
          
          <View style={getGuidelineItemStyle()}>
            <Ionicons name="close-circle" size={20} color={THEME.colors.error} />
            <Text style={getGuidelineTextStyle()}>
              Store or share your personal data or the data we analyze
            </Text>
          </View>
          
          <View style={getGuidelineItemStyle()}>
            <Ionicons name="close-circle" size={20} color={THEME.colors.error} />
            <Text style={getGuidelineTextStyle()}>
              Access private or protected social media content
            </Text>
          </View>
          
          <View style={getGuidelineItemStyle()}>
            <Ionicons name="close-circle" size={20} color={THEME.colors.error} />
            <Text style={getGuidelineTextStyle()}>
              Encourage manipulation or deceptive behavior
            </Text>
          </View>
        </Card>

        <View style={{ height: THEME.spacing.xl }} />
      </ScrollView>

      <View style={getButtonContainerStyle()}>
        <Button
          title="Go Back"
          onPress={handleGoBack}
          variant="outline"
          size="md"
          style={{ flex: 1 }}
        />
        
        <Button
          title={hasReadAll ? "I Understand" : "Please Read All"}
          onPress={handleContinue}
          variant={hasReadAll ? "primary" : "outline"}
          size="md"
          disabled={!hasReadAll}
          style={{ flex: 2 }}
          icon={hasReadAll ? "arrow-forward" : "eye-outline"}
        />
      </View>
    </SafeAreaContainer>
  );
};

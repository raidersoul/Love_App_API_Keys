
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Switch,
  Linking,
  Alert,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaContainer } from '../components/ui/SafeAreaContainer';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { THEME, LEGAL_CONFIG } from '../config';
import { useApp } from '../context/AppContext';

interface TermsOfServiceScreenProps {
  navigation: any;
}

export const TermsOfServiceScreen: React.FC<TermsOfServiceScreenProps> = ({ navigation }) => {
  const [hasReadTerms, setHasReadTerms] = useState(false);
  const [hasReadPrivacy, setHasReadPrivacy] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);
  
  const { acceptTerms } = useApp();

  const canContinue = hasReadTerms && hasReadPrivacy && acceptedTerms && acceptedPrivacy;

  const handleViewTerms = async () => {
    try {
      await Linking.openURL(LEGAL_CONFIG.TERMS_URL);
      setHasReadTerms(true);
    } catch (error) {
      Alert.alert('Error', 'Could not open Terms of Service. Please try again later.');
    }
  };

  const handleViewPrivacy = async () => {
    try {
      await Linking.openURL(LEGAL_CONFIG.PRIVACY_URL);
      setHasReadPrivacy(true);
    } catch (error) {
      Alert.alert('Error', 'Could not open Privacy Policy. Please try again later.');
    }
  };

  const handleContinue = async () => {
    if (!canContinue) {
      Alert.alert(
        'Required Actions',
        'Please read and accept both the Terms of Service and Privacy Policy to continue.',
        [{ text: 'OK' }]
      );
      return;
    }

    try {
      await acceptTerms();
      navigation.navigate('MainTabs');
    } catch (error) {
      Alert.alert('Error', 'Failed to save acceptance. Please try again.');
    }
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
    backgroundColor: `${THEME.colors.primary}20`,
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

  const getDocumentItemStyle = (): ViewStyle => ({
    marginBottom: THEME.spacing.lg,
  });

  const getDocumentHeaderStyle = (): ViewStyle => ({
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: THEME.spacing.md,
  });

  const getDocumentTitleStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.headingSemiBold,
    fontSize: 18,
    color: THEME.colors.text,
    flex: 1,
  });

  const getDocumentDescStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.body,
    fontSize: 14,
    color: THEME.colors.textSecondary,
    lineHeight: 20,
    marginBottom: THEME.spacing.md,
  });

  const getCheckboxRowStyle = (): ViewStyle => ({
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: THEME.spacing.sm,
  });

  const getCheckboxLabelStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.bodyMedium,
    fontSize: 14,
    color: THEME.colors.text,
    flex: 1,
    marginRight: THEME.spacing.md,
  });

  const getButtonContainerStyle = (): ViewStyle => ({
    marginTop: THEME.spacing.xl,
  });

  return (
    <SafeAreaContainer>
      <View style={getHeaderStyle()}>
        <View style={getIconContainerStyle()}>
          <Ionicons
            name="document-text"
            size={30}
            color={THEME.colors.primary}
          />
        </View>
        <Text style={getTitleStyle()}>Terms & Privacy</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={true}>
        <Text style={getSubtitleStyle()}>
          To use Vibe, please review and accept our Terms of Service and Privacy Policy. These documents explain how we protect your data and what you can expect from our service.
        </Text>

        <Card padding="lg" style={getDocumentItemStyle()}>
          <View style={getDocumentHeaderStyle()}>
            <Text style={getDocumentTitleStyle()}>Terms of Service</Text>
            <Ionicons
              name={hasReadTerms ? "checkmark-circle" : "document-outline"}
              size={24}
              color={hasReadTerms ? THEME.colors.success : THEME.colors.textSecondary}
            />
          </View>
          
          <Text style={getDocumentDescStyle()}>
            Outlines the rules and guidelines for using Vibe, including user responsibilities, acceptable use, and service limitations.
          </Text>
          
          <Button
            title={hasReadTerms ? "Read Again" : "Read Terms"}
            onPress={handleViewTerms}
            variant="outline"
            size="sm"
            icon="open-outline"
            fullWidth
          />
          
          <View style={getCheckboxRowStyle()}>
            <Text style={getCheckboxLabelStyle()}>
              I have read and accept the Terms of Service
            </Text>
            <Switch
              value={acceptedTerms}
              onValueChange={setAcceptedTerms}
              disabled={!hasReadTerms}
              trackColor={{ false: THEME.colors.border, true: THEME.colors.primary }}
              thumbColor={acceptedTerms ? THEME.colors.surface : THEME.colors.textSecondary}
            />
          </View>
        </Card>

        <Card padding="lg" style={getDocumentItemStyle()}>
          <View style={getDocumentHeaderStyle()}>
            <Text style={getDocumentTitleStyle()}>Privacy Policy</Text>
            <Ionicons
              name={hasReadPrivacy ? "checkmark-circle" : "shield-outline"}
              size={24}
              color={hasReadPrivacy ? THEME.colors.success : THEME.colors.textSecondary}
            />
          </View>
          
          <Text style={getDocumentDescStyle()}>
            Explains how we collect, use, and protect your information. We prioritize privacy and don't store personal data unnecessarily.
          </Text>
          
          <Button
            title={hasReadPrivacy ? "Read Again" : "Read Privacy Policy"}
            onPress={handleViewPrivacy}
            variant="outline"
            size="sm"
            icon="open-outline"
            fullWidth
          />
          
          <View style={getCheckboxRowStyle()}>
            <Text style={getCheckboxLabelStyle()}>
              I have read and accept the Privacy Policy
            </Text>
            <Switch
              value={acceptedPrivacy}
              onValueChange={setAcceptedPrivacy}
              disabled={!hasReadPrivacy}
              trackColor={{ false: THEME.colors.border, true: THEME.colors.primary }}
              thumbColor={acceptedPrivacy ? THEME.colors.surface : THEME.colors.textSecondary}
            />
          </View>
        </Card>

        <Card padding="md" style={{ backgroundColor: `${THEME.colors.success}10` }}>
          <Text style={{
            fontFamily: THEME.fonts.bodySemiBold,
            fontSize: 14,
            color: THEME.colors.text,
            textAlign: 'center',
            lineHeight: 20,
          }}>
            🔒 Your privacy is our priority. We use secure, encrypted connections and don't store unnecessary personal data.
          </Text>
        </Card>

        <View style={{ height: THEME.spacing.xl }} />
      </ScrollView>

      <View style={getButtonContainerStyle()}>
        <Button
          title={canContinue ? "Accept & Continue" : "Please Read & Accept All"}
          onPress={handleContinue}
          variant={canContinue ? "primary" : "outline"}
          size="lg"
          disabled={!canContinue}
          fullWidth
          icon={canContinue ? "arrow-forward" : "document-text-outline"}
        />
      </View>
    </SafeAreaContainer>
  );
};

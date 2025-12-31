
import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Animated,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaContainer } from '../components/ui/SafeAreaContainer';
import { Button } from '../components/ui/Button';
import { THEME } from '../config';
import { useApp } from '../context/AppContext';

interface WelcomeScreenProps {
  navigation: any;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ navigation }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleGetStarted = () => {
    navigation.navigate('EthicalWarning');
  };

  const getContainerStyle = (): ViewStyle => ({
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: THEME.spacing.xl,
  });

  const getLogoContainerStyle = (): ViewStyle => ({
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: THEME.colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: THEME.spacing.xl,
    ...THEME.shadows.lg,
  });

  const getTitleStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.heading,
    fontSize: 36,
    color: THEME.colors.surface,
    textAlign: 'center',
    marginBottom: THEME.spacing.md,
  });

  const getSubtitleStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.body,
    fontSize: 18,
    color: THEME.colors.surface,
    textAlign: 'center',
    lineHeight: 26,
    opacity: 0.9,
    marginBottom: THEME.spacing.xl,
  });

  const getFeatureListStyle = (): ViewStyle => ({
    alignItems: 'flex-start',
    marginBottom: THEME.spacing.xxl,
  });

  const getFeatureItemStyle = (): ViewStyle => ({
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: THEME.spacing.md,
  });

  const getFeatureTextStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.bodyMedium,
    fontSize: 16,
    color: THEME.colors.surface,
    marginLeft: THEME.spacing.md,
    opacity: 0.9,
  });

  return (
    <LinearGradient
      colors={[THEME.colors.primary, THEME.colors.secondary]}
      style={{ flex: 1 }}
    >
      <SafeAreaContainer backgroundColor="transparent" padding={false}>
        <Animated.View
          style={[
            getContainerStyle(),
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={getLogoContainerStyle()}>
            <Ionicons
              name="heart"
              size={60}
              color={THEME.colors.primary}
            />
          </View>

          <Text style={getTitleStyle()}>Vibe</Text>
          <Text style={getSubtitleStyle()}>
            AI-powered dating assistant that creates magical, personalized date experiences
          </Text>

          <View style={getFeatureListStyle()}>
            <View style={getFeatureItemStyle()}>
              <Ionicons name="sparkles" size={20} color={THEME.colors.surface} />
              <Text style={getFeatureTextStyle()}>
                Personalized date ideas based on social media vibes
              </Text>
            </View>
            
            <View style={getFeatureItemStyle()}>
              <Ionicons name="location" size={20} color={THEME.colors.surface} />
              <Text style={getFeatureTextStyle()}>
                Location-specific recommendations
              </Text>
            </View>
            
            <View style={getFeatureItemStyle()}>
              <Ionicons name="shield-checkmark" size={20} color={THEME.colors.surface} />
              <Text style={getFeatureTextStyle()}>
                Ethical and privacy-focused approach
              </Text>
            </View>
            
            <View style={getFeatureItemStyle()}>
              <Ionicons name="save" size={20} color={THEME.colors.surface} />
              <Text style={getFeatureTextStyle()}>
                Save and share your favorite ideas
              </Text>
            </View>
          </View>

          <Button
            title="Get Started"
            onPress={handleGetStarted}
            variant="secondary"
            size="lg"
            fullWidth
            icon="arrow-forward"
          />
        </Animated.View>
      </SafeAreaContainer>
    </LinearGradient>
  );
};

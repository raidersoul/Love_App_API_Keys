import React, { useState, useCallback } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  ActivityIndicator, 
  Alert,
  StatusBar,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { useApp } from '../context/AppContext';

export type ScrapeScreenProps = NativeStackScreenProps<RootStackParamList, 'Scrape'>;

export default function ScrapeScreen({ navigation }: ScrapeScreenProps) {
  const { twitterHandle, setTwitterHandle, startTwitterScrape, setTwitterData, isLoading, output, error } = useApp();
  const [isScraping, setIsScraping] = useState(false);

  const handleNext = async () => {
    if (!twitterHandle.trim()) {
      Alert.alert('Oops! 🤔', 'Please enter a Twitter handle to get started');
      return;
    }

    setIsScraping(true);
    try {
      // Start Twitter scrape and wait for it to complete
      await startTwitterScrape();
      
      // Navigate to next screen only after data is loaded
      navigation.navigate('Upload');
    } catch (error) {
      console.error('Twitter scrape error:', error);
      Alert.alert('Notice', 'Having trouble accessing Twitter. Don\'t worry, you can still create amazing date plans! 🎉');
    } finally {
      setIsScraping(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView 
          style={styles.keyboardAvoid}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <View style={styles.content}>
            {/* Logo Section */}
            <View style={styles.logoSection}>
              {/* Logo removed for cleaner look */}
              <Text style={styles.logoText}>VibeMatch</Text>
              <Text style={styles.tagline}>Premium Date Planning</Text>
            </View>

            {/* Main Content */}
            <View style={styles.formSection}>
              <BlurView intensity={20} style={styles.formBlur}>
                <Text style={styles.title}>Let's create magic ✨</Text>
                <Text style={styles.subtitle}>Enter your Twitter handle to analyze your vibe</Text>
                
                <View style={styles.inputContainer}>
                  <View style={styles.inputWrapper}>
                    <Ionicons name="at" size={20} color="rgba(255,255,255,0.7)" style={styles.inputIcon} />
                    <TextInput
                      style={styles.input}
                      placeholder="username"
                      placeholderTextColor="rgba(255,255,255,0.6)"
                      value={twitterHandle}
                      onChangeText={setTwitterHandle}
                      autoCapitalize="none"
                      autoCorrect={false}
                      returnKeyType="done"
                      onSubmitEditing={handleNext}
                    />
                  </View>
                </View>

                <TouchableOpacity 
                  style={[styles.button, isScraping && styles.buttonDisabled]} 
                  onPress={handleNext} 
                  disabled={isScraping}
                  activeOpacity={0.8}
                >
                  {isScraping ? (
                    <View style={styles.buttonContent}>
                      <ActivityIndicator color="#fff" size="small" />
                      <Text style={styles.buttonText}>Analyzing...</Text>
                    </View>
                  ) : (
                    <View style={styles.buttonContent}>
                      <Text style={styles.buttonText}>Start Creating</Text>
                      <Ionicons name="arrow-forward" size={20} color="white" />
                    </View>
                  )}
                </TouchableOpacity>

                <Text style={styles.disclaimer}>
                  We'll analyze your public Twitter activity to understand your interests and create personalized date ideas
                </Text>
              </BlurView>
            </View>

            {/* Bottom Features */}
            <View style={styles.featuresSection}>
              <View style={styles.feature}>
                <Ionicons name="sparkles" size={24} color="rgba(255,255,255,0.8)" />
                <Text style={styles.featureText}>AI-Powered</Text>
              </View>
              <View style={styles.feature}>
                <Ionicons name="heart" size={24} color="rgba(255,255,255,0.8)" />
                <Text style={styles.featureText}>Personalized</Text>
              </View>
              <View style={styles.feature}>
                <Ionicons name="location" size={24} color="rgba(255,255,255,0.8)" />
                <Text style={styles.featureText}>Local Spots</Text>
              </View>
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  safeArea: {
    flex: 1,
  },
  keyboardAvoid: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 30,
    justifyContent: 'space-between',
    paddingTop: 40,
    paddingBottom: 40,
  },
  logoSection: {
    alignItems: 'center',
    marginTop: 60,
  },
  logoContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  logoText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#111',
    marginBottom: 4,
  },
  tagline: {
    fontSize: 18,
    color: '#555',
    fontWeight: '300',
  },
  formSection: {
    flex: 1,
    justifyContent: 'center',
    marginVertical: 40,
  },
  formBlur: {
    padding: 20,
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 24,
  },
  inputContainer: {
    marginBottom: 24,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EFEFF0',
    borderRadius: 12,
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 18,
    color: '#111',
    fontWeight: '500',
  },
  button: {
    borderRadius: 12,
    backgroundColor: '#007AFF',
    paddingVertical: 18,
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    marginHorizontal: 8,
  },
  disclaimer: {
    fontSize: 14,
    color: '#777',
    textAlign: 'center',
    lineHeight: 20,
  },
  featuresSection: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
  feature: {
    alignItems: 'center',
  },
  featureText: {
    fontSize: 14,
    color: '#555',
    marginTop: 8,
    fontWeight: '500',
  },
}); 
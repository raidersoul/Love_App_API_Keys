import React, { useEffect, useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Image, 
  Alert, 
  TextInput, 
  ActivityIndicator, 
  ScrollView, 
  SafeAreaView,
  StatusBar,
  Animated
} from 'react-native';
import { BlurView } from 'expo-blur';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { useApp } from '../context/AppContext';

export type UploadScreenProps = NativeStackScreenProps<RootStackParamList, 'Upload'>;

export default function UploadScreen({ navigation }: UploadScreenProps) {
  const {
    imageUri,
    setImageUri,
    location,
    setLocation,
    isLoading,
    generatePlans,
    twitterData
  } = useApp();

  // Animation values (using React Native core Animated)
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const imageAnim = useRef(new Animated.Value(0)).current;
  const buttonAnim = useRef(new Animated.Value(0)).current;

  // Initial fade & slide in
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  // Image animation
  useEffect(() => {
    Animated.spring(imageAnim, {
      toValue: imageUri ? 1 : 0,
      useNativeDriver: true,
    }).start();
  }, [imageUri]);

  // Button animation
  useEffect(() => {
    Animated.spring(buttonAnim, {
      toValue: imageUri && location.trim() ? 1 : 0,
      useNativeDriver: true,
    }).start();
  }, [imageUri, location]);

  const containerAnimatedStyle = {
    opacity: fadeAnim,
    transform: [{ translateY: slideAnim }],
  } as const;

  const imageAnimatedStyle = {
    opacity: imageAnim,
    transform: [{ scale: imageAnim }],
  } as const;

  const buttonAnimatedStyle = {
    opacity: buttonAnim,
    transform: [{ scale: buttonAnim }],
  } as const;

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Required 📸', 'We need access to your photos to create amazing date plans!');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
      allowsEditing: false,
      aspect: [1, 1],
    });

    if (!result.canceled && result.assets.length > 0) {
      setImageUri(result.assets[0].uri);
    }
  };

  const handleGenerate = async () => {
    if (!imageUri) {
      Alert.alert('Almost there! 📸', 'Please pick an image to show us your style');
      return;
    }
    if (!location.trim()) {
      Alert.alert('One more thing! 📍', 'Please enter your target location');
      return;
    }
    if (!twitterData) {
      Alert.alert('Heads up! 🚀', 'Twitter data is still being analyzed. Don\'t worry, we\'ll create amazing plans anyway!');
    }

    // Start generating plans
    generatePlans().catch((error: any) => {
      Alert.alert('Oops!', error.message || 'Failed to generate plans. Please try again.');
    });
    navigation.replace('Waiting');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.centeredCard}>
          <Text style={styles.stepText}>Step 2 of 3</Text>
          <Text style={styles.cardTitle}>Upload Your Style</Text>
          <View style={styles.cardContent}>
            <Text style={styles.cardSectionTitle}>Share your vibe ✨</Text>
            <TouchableOpacity style={styles.uploadButton} onPress={pickImage}>
              <Text style={styles.uploadButtonText}>{imageUri ? 'Change Photo' : 'Choose Photo'}</Text>
            </TouchableOpacity>
            {imageUri && (
              <Image source={{ uri: imageUri }} style={styles.imagePreviewMinimal} resizeMode="contain" />
            )}
            {imageUri && (
              <View style={styles.inputWrapperMinimal}>
                <TextInput
                  style={styles.locationInputMinimal}
                  placeholder="Enter city or neighborhood"
                  placeholderTextColor="#888"
                  value={location}
                  onChangeText={setLocation}
                  returnKeyType="done"
                  onSubmitEditing={handleGenerate}
                />
              </View>
            )}
            {imageUri && location.trim() && (
              <TouchableOpacity 
                style={styles.primaryButton}
                onPress={handleGenerate}
                disabled={isLoading}
                activeOpacity={0.8}
              >
                {isLoading ? (
                  <ActivityIndicator color="#fff" size="small" />
                ) : (
                  <Text style={styles.primaryButtonText}>Generate My Plans</Text>
                )}
              </TouchableOpacity>
            )}
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  centeredCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    margin: 24,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 2 },
  },
  stepText: {
    fontSize: 16,
    color: '#888',
    fontWeight: '500',
    marginBottom: 4,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111',
    marginBottom: 16,
    textAlign: 'center',
  },
  cardContent: {
    width: '100%',
    alignItems: 'center',
  },
  cardSectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111',
    marginBottom: 16,
    textAlign: 'center',
  },
  uploadButton: {
    backgroundColor: '#f2f2f7',
    borderRadius: 8,
    paddingVertical: 14,
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  uploadButtonText: {
    color: '#111',
    fontSize: 16,
    fontWeight: '600',
  },
  imagePreviewMinimal: {
    width: 180,
    height: 180,
    borderRadius: 12,
    marginBottom: 16,
    backgroundColor: '#f2f2f7',
  },
  inputWrapperMinimal: {
    width: '100%',
    backgroundColor: '#f2f2f7',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 16,
  },
  locationInputMinimal: {
    fontSize: 16,
    color: '#111',
    width: '100%',
  },
  primaryButton: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    paddingVertical: 16,
    paddingHorizontal: 32,
    alignItems: 'center',
    marginTop: 8,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
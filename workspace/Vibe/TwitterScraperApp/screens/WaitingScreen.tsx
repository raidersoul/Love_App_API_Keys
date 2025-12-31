import React, { useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ActivityIndicator,
  StatusBar,
  SafeAreaView
} from 'react-native';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { useApp } from '../context/AppContext';

export type WaitingScreenProps = NativeStackScreenProps<RootStackParamList, 'Waiting'>;

export default function WaitingScreen({ navigation }: WaitingScreenProps) {
  const { isLoading, output, error, startTwitterScrape } = useApp();

  useEffect(() => {
    if (output && !isLoading && !error) {
      // Auto-navigate to results after a short delay for better UX
      const timer = setTimeout(() => {
        navigation.replace('Results');
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [output, isLoading, error, navigation]);

  const handleRetry = () => {
    startTwitterScrape();
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.centeredCard}>
          <Text style={styles.cardTitle}>
            {error ? '😕 Something went wrong' : output && !isLoading ? '🎉 Ready!' : '✨ Creating Magic'}
          </Text>
          {error ? (
            <>
              <Text style={{ color: 'red', marginVertical: 12, textAlign: 'center' }}>{error}</Text>
              <TouchableOpacity onPress={handleRetry} style={[styles.actionButton, { backgroundColor: '#007AFF', padding: 12 }]}> 
                <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 16 }}>Try Again</Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              {(!output || isLoading) && (
                <ActivityIndicator size="large" color="#007AFF" style={{ marginVertical: 24 }} />
              )}
              <View style={styles.statusContainerMinimal}>
                <View style={styles.statusItemMinimal}>
                  <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
                  <Text style={styles.statusText}>Fetched Twitter Data</Text>
                </View>
                <View style={styles.statusItemMinimal}>
                  <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
                  <Text style={styles.statusText}>Analyzed Profile</Text>
                </View>
                <View style={styles.statusItemMinimal}>
                  <Ionicons name={output && !isLoading ? "checkmark-circle" : "time"} size={20} color={output && !isLoading ? "#4CAF50" : "#FFA726"} />
                  <Text style={styles.statusText}>Generating Plans</Text>
                </View>
              </View>
            </>
          )}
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
  cardTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111',
    marginBottom: 16,
    textAlign: 'center',
  },
  statusContainerMinimal: {
    width: '100%',
    flexDirection: 'column',
    alignItems: 'flex-start',
    marginTop: 16,
  },
  statusItemMinimal: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  statusText: {
    fontSize: 16,
    color: '#111',
    marginLeft: 12,
    fontWeight: '500',
  },
  actionSection: {
    alignItems: 'center',
    marginVertical: 20,
  },
  actionButton: {
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 16,
  },
  buttonReady: {
    // Additional styles for ready state
  },
  buttonLoading: {
    opacity: 0.8,
  },
  buttonGradient: {
    paddingVertical: 18,
    paddingHorizontal: 40,
    alignItems: 'center',
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    marginHorizontal: 12,
  },
  disclaimer: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    textAlign: 'center',
    lineHeight: 20,
  },
  funFactsSection: {
    marginTop: 20,
  },
  funFactBlur: {
    borderRadius: 20,
    padding: 20,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  funFactTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
    textAlign: 'center',
  },
  funFact: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
    lineHeight: 20,
  },
}); 
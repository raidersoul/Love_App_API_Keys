import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Dimensions, 
  StatusBar,
  SafeAreaView,
  Platform,
  Vibration
} from 'react-native';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { useApp } from '../context/AppContext';
import Markdown from 'react-native-markdown-display';

const { width, height } = Dimensions.get('window');
const DETAIL_MAX_HEIGHT = height * 0.6;

export type ResultsScreenProps = NativeStackScreenProps<RootStackParamList, 'Results'>;

const planIcons = [
  'restaurant-outline',
  'musical-notes-outline',
  'camera-outline', 
  'wine-outline',
  'trail-sign-outline',
  'theater-outline',
  'cafe-outline',
  'beach-outline'
];

const gradients: string[][] = [];

function parsePlans(md: string): { title: string; content: string; icon: string }[] {
  if (!md) return [];
  const parts = md.split(/### /g).slice(1);
  return parts.map((part, index) => {
    const [titleLine, ...rest] = part.split('\n');
    return {
      title: titleLine.trim(),
      content: rest.join('\n').trim(),
      icon: planIcons[index % planIcons.length],
    };
  });
}

export default function ResultsScreen({ navigation }: ResultsScreenProps) {
  const { output, resetState } = useApp();
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  if (!output) {
    return (
      <View style={styles.container}>
        <SafeAreaView style={styles.errorContainer}>
          <Ionicons name="sad-outline" size={80} color="white" />
          <Text style={styles.errorTitle}>No Results Found</Text>
          <Text style={styles.errorSubtitle}>Something went wrong while generating your plans</Text>
          <TouchableOpacity style={styles.tryAgainButton} onPress={() => navigation.navigate('Scrape')}>
            <Ionicons name="refresh-outline" size={24} color="white" />
            <Text style={styles.tryAgainText}>Try Again</Text>
          </TouchableOpacity>
        </SafeAreaView>
      </View>
    );
  }

  const plans = parsePlans(output);

  const selectPlan = (index: number) => {
    if (Platform.OS === 'ios') {
      Vibration.vibrate(10);
    }
    setSelectedIndex(index);
  };

  const handleBackToHome = () => {
    resetState();
    navigation.navigate('Scrape');
  };

  const selectedPlan = plans[selectedIndex];

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.topBar}>
          <Text style={styles.mainTitle}>✨ Your Date Plans</Text>
        </View>
        {/* Horizontal selector */}
        <View style={styles.selectorContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 16 }}
          >
            {plans.map((plan, idx) => (
              <TouchableOpacity
                key={idx}
                onPress={() => selectPlan(idx)}
                style={[styles.selectorChip, selectedIndex === idx && styles.selectorChipActive]}
              >
                <Ionicons name={plan.icon as any} size={20} color={selectedIndex === idx ? '#fff' : '#007AFF'} />
                <Text style={[styles.selectorText, selectedIndex === idx && { color: '#fff' }]} numberOfLines={1}>
                  {idx + 1}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Detail */}
        <ScrollView style={styles.detailScroll} contentContainerStyle={{ padding: 24 }}>
          <Text style={styles.detailTitle}>{selectedPlan.title}</Text>
          <Markdown
            style={{
              body: { color: '#111', fontSize: 16, lineHeight: 24 },
              strong: { fontWeight: 'bold' },
              bullet_list: { marginLeft: 10 },
            }}
          >
            {selectedPlan.content}
          </Markdown>
        </ScrollView>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    justifyContent: 'space-between',
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  homeButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerContent: {
    flex: 1,
    alignItems: 'center',
  },
  title: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    color: 'white',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
  contentContainer: {
    flex: 1,
  },
  scrollContainer: {
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  cardContainer: {
    marginBottom: 20,
    borderRadius: 20,
    overflow: 'hidden',
  },
  cardTouchable: {
    flex: 1,
  },
  card: {
    flex: 1,
    borderRadius: 20,
    backgroundColor: '#F7F7F7',
    overflow: 'hidden',
  },
  cardBlur: {
    flex: 1,
    padding: 20,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  cardTitle: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    color: '#111',
    marginBottom: 16,
    textAlign: 'center',
  },
  cardPreview: { 
    color: '#333', 
    fontSize: 16,
    lineHeight: 24,
  },
  expandedContent: {
    flex: 1,
  },
  markdownScroll: {
    flex: 1,
    maxHeight: DETAIL_MAX_HEIGHT,
  },
  bottomSpacer: { height: 40 },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  errorTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 20,
    textAlign: 'center',
  },
  errorSubtitle: {
    fontSize: 18,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 10,
    textAlign: 'center',
  },
  tryAgainButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    marginTop: 30,
  },
  tryAgainText: {
    fontSize: 18,
    fontWeight: '600',
    color: 'white',
    marginLeft: 10,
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
    flex: 1,
  },
  resultCardMinimal: {
    backgroundColor: '#F7F7F7',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    width: '100%',
    shadowColor: '#000',
    shadowOpacity: 0.02,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
  },
  resultCardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111',
    marginBottom: 8,
  },
  resultCardContent: {
    fontSize: 15,
    color: '#333',
  },
  largeContainer: {
    flexDirection: 'row',
  },
  sidebar: {
    width: 200,
    padding: 16,
  },
  sidebarItem: {
    padding: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  sidebarItemActive: {
    borderColor: '#007bff',
  },
  sidebarItemText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111',
  },
  detailPane: {
    flex: 1,
    padding: 24,
  },
  detailTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111',
    marginBottom: 16,
    textAlign: 'center',
  },
  topBar: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  mainTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111',
  },
  selectorContainer: {
    paddingVertical: 8,
  },
  selectorChip: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#007AFF',
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginRight: 12,
    backgroundColor: '#fff',
  },
  selectorChipActive: {
    backgroundColor: '#007AFF',
  },
  selectorText: {
    marginLeft: 6,
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '600',
    maxWidth: 40,
  },
  detailScroll: {
    flex: 1,
  },
}); 
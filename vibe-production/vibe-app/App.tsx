
import React, { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Ionicons } from '@expo/vector-icons';
import { View, Text } from 'react-native';

// Context
import { AppProvider, useApp } from './context/AppContext';

// Screens
import { WelcomeScreen } from './screens/WelcomeScreen';
import { EthicalWarningScreen } from './screens/EthicalWarningScreen';
import { TermsOfServiceScreen } from './screens/TermsOfServiceScreen';
import { GenerateScreen } from './screens/GenerateScreen';
import { DateTypeSelectionScreen } from './screens/DateTypeSelectionScreen';
import { ResultsScreen } from './screens/ResultsScreen';
import { SavedIdeasScreen } from './screens/SavedIdeasScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { IdeaDetailScreen } from './screens/IdeaDetailScreen';

// Types & Config
import { RootStackParamList, MainTabParamList, GenerateStackParamList } from './types/navigation';
import { THEME } from './config';
import { LoadingSpinner } from './components/ui/LoadingSpinner';

const RootStack = createNativeStackNavigator<RootStackParamList>();
const MainTab = createBottomTabNavigator<MainTabParamList>();
const GenerateStack = createNativeStackNavigator<GenerateStackParamList>();

// Generate Stack Navigator
function GenerateStackNavigator() {
  return (
    <GenerateStack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <GenerateStack.Screen name="GenerateHome" component={GenerateScreen} />
      <GenerateStack.Screen name="DateTypeSelection" component={DateTypeSelectionScreen} />
      <GenerateStack.Screen name="Results" component={ResultsScreen} />
    </GenerateStack.Navigator>
  );
}

// Main Tab Navigator
function MainTabNavigator() {
  return (
    <MainTab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: string;

          switch (route.name) {
            case 'Generate':
              iconName = focused ? 'sparkles' : 'sparkles-outline';
              break;
            case 'SavedIdeas':
              iconName = focused ? 'heart' : 'heart-outline';
              break;
            case 'Profile':
              iconName = focused ? 'person' : 'person-outline';
              break;
            default:
              iconName = 'ellipse-outline';
          }

          return <Ionicons name={iconName as any} size={size} color={color} />;
        },
        tabBarActiveTintColor: THEME.colors.primary,
        tabBarInactiveTintColor: THEME.colors.textSecondary,
        tabBarStyle: {
          backgroundColor: THEME.colors.surface,
          borderTopWidth: 1,
          borderTopColor: THEME.colors.border,
          paddingTop: 8,
          paddingBottom: 8,
          height: 60,
        },
        tabBarLabelStyle: {
          fontFamily: THEME.fonts.bodyMedium,
          fontSize: 12,
        },
      })}
    >
      <MainTab.Screen 
        name="Generate" 
        component={GenerateStackNavigator}
        options={{ tabBarLabel: 'Generate' }}
      />
      <MainTab.Screen 
        name="SavedIdeas" 
        component={SavedIdeasScreen}
        options={{ tabBarLabel: 'Saved' }}
      />
      <MainTab.Screen 
        name="Profile" 
        component={ProfileScreen}
        options={{ tabBarLabel: 'Profile' }}
      />
    </MainTab.Navigator>
  );
}

// App Content Component (needs to be inside AppProvider)
function AppContent() {
  const { hasSeenOnboarding, hasAcceptedTerms } = useApp();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initialization loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <View style={{
        flex: 1,
        backgroundColor: THEME.colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
      }}>
        <View style={{
          width: 80,
          height: 80,
          borderRadius: 40,
          backgroundColor: THEME.colors.surface,
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: THEME.spacing.lg,
          ...THEME.shadows.lg,
        }}>
          <Ionicons name="heart" size={40} color={THEME.colors.primary} />
        </View>
        <Text style={{
          fontFamily: THEME.fonts.heading,
          fontSize: 32,
          color: THEME.colors.surface,
          marginBottom: THEME.spacing.md,
        }}>
          Vibe
        </Text>
        <LoadingSpinner color={THEME.colors.surface} size={24} />
      </View>
    );
  }

  const getInitialRouteName = (): keyof RootStackParamList => {
    if (!hasSeenOnboarding) return 'Welcome';
    if (!hasAcceptedTerms) return 'TermsOfService';
    return 'MainTabs';
  };

  return (
    <NavigationContainer>
      <RootStack.Navigator
        initialRouteName={getInitialRouteName()}
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
          gestureEnabled: true,
        }}
      >
        {/* Onboarding Flow */}
        <RootStack.Screen 
          name="Welcome" 
          component={WelcomeScreen}
          options={{ gestureEnabled: false }}
        />
        <RootStack.Screen 
          name="EthicalWarning" 
          component={EthicalWarningScreen} 
        />
        <RootStack.Screen 
          name="TermsOfService" 
          component={TermsOfServiceScreen}
          options={{ gestureEnabled: false }}
        />

        {/* Main App */}
        <RootStack.Screen 
          name="MainTabs" 
          component={MainTabNavigator}
          options={{ gestureEnabled: false }}
        />

        {/* Modal Screens */}
        <RootStack.Screen 
          name="IdeaDetail" 
          component={IdeaDetailScreen}
          options={{
            presentation: 'modal',
            animation: 'slide_from_bottom',
            headerShown: true,
            headerTitle: 'Date Idea',
            headerStyle: {
              backgroundColor: THEME.colors.surface,
            },
            headerTintColor: THEME.colors.text,
            headerTitleStyle: {
              fontFamily: THEME.fonts.headingSemiBold,
            },
          }}
        />
      </RootStack.Navigator>
    </NavigationContainer>
  );
}

// Main App Component
export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AppProvider>
        <StatusBar style="auto" />
        <AppContent />
      </AppProvider>
    </GestureHandlerRootView>
  );
}

import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import ScrapeScreen from './screens/ScrapeScreen';
import UploadScreen from './screens/UploadScreen';
import WaitingScreen from './screens/WaitingScreen';
import ResultsScreen from './screens/ResultsScreen';
import { RootStackParamList } from './types/navigation';
import { AppProvider } from './context/AppContext';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AppProvider>
        <NavigationContainer>
          <Stack.Navigator initialRouteName="Scrape" screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Scrape" component={ScrapeScreen} />
            <Stack.Screen name="Upload" component={UploadScreen} />
            <Stack.Screen name="Waiting" component={WaitingScreen} />
            <Stack.Screen name="Results" component={ResultsScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </AppProvider>
    </GestureHandlerRootView>
  );
}

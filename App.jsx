import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';

import { LanguageProvider } from './src/context/LanguageContext';
import AppNavigation from './src/navigation/AppNavigation';

export default function App() {
  return (
      <LanguageProvider>
        <NavigationContainer>
          <StatusBar style="auto" />
          <AppNavigation />
        </NavigationContainer>
      </LanguageProvider>
  );
}

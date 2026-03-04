/**
 * Acadence — Root App Component.
 * Wraps the app in PaperProvider (custom theme) + NavigationContainer.
 * RootNavigator handles auth gating and screen routing.
 */
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { PaperProvider, DefaultTheme } from 'react-native-paper';
import { useColorScheme } from 'react-native';
import RootNavigator from './src/navigation/RootNavigator';
import { Colors } from './src/constants/colors';

// Custom theme overrides using Acadence color palette
const lightTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: Colors.primary,
    secondary: Colors.secondary,
    background: Colors.background,
    surface: Colors.surface,
    error: Colors.error,
    onPrimary: Colors.onPrimary,
    text: Colors.textPrimary,
  },
};

const darkTheme = {
  ...DefaultTheme,
  dark: true,
  colors: {
    ...DefaultTheme.colors,
    primary: Colors.primary,
    secondary: Colors.secondary,
    background: '#0f172a',
    surface: '#111827',
    error: Colors.error,
    onPrimary: Colors.onPrimary,
    text: Colors.onPrimary,
  },
};

export default function App() {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? darkTheme : lightTheme;

  return (
    <PaperProvider theme={theme}>
      <NavigationContainer>
        <RootNavigator />
        <StatusBar style="auto" />
      </NavigationContainer>
    </PaperProvider>
  );
}

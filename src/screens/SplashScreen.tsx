/**
 * Splash Screen — shown while Firebase auth state is resolving.
 * Displays app name + tagline with a loading indicator.
 */
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, ActivityIndicator } from 'react-native-paper';
import { Colors } from '../constants/colors';

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <Text variant="displayLarge" style={styles.title}>
        Acadence
      </Text>
      <Text variant="bodyMedium" style={styles.tagline}>
        All Your Academic Resources. One Place.
      </Text>
      <ActivityIndicator
        animating
        size="large"
        color={Colors.primary}
        style={styles.loader}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
  title: {
    color: Colors.primary,
    fontWeight: 'bold',
  },
  tagline: {
    color: Colors.textSecondary,
    marginTop: 8,
  },
  loader: {
    marginTop: 32,
  },
});

/**
 * Search Screen — stub for Phase 6.
 * Will contain search bar, filter chips, and filtered post results.
 */
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { Colors } from '../constants/colors';

export default function SearchScreen() {
  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={styles.text}>
        Search & Filter
      </Text>
      <Text variant="bodyMedium" style={styles.sub}>
        Coming in Phase 6
      </Text>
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
  text: {
    color: Colors.textPrimary,
  },
  sub: {
    color: Colors.textSecondary,
    marginTop: 8,
  },
});

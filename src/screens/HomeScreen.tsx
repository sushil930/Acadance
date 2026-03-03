/**
 * Home Screen — stub for Phase 5.
 * Will contain paginated FlatList of PostCards with pull-to-refresh.
 */
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { Colors } from '../constants/colors';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={styles.text}>
        Home Feed
      </Text>
      <Text variant="bodyMedium" style={styles.sub}>
        Coming in Phase 5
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

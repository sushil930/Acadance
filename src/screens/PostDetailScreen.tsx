/**
 * Post Detail Screen — stub for Phase 7.
 * Will display full post metadata, PDF preview, download, and share.
 */
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { Colors } from '../constants/colors';

export default function PostDetailScreen() {
  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={styles.text}>
        Post Detail
      </Text>
      <Text variant="bodyMedium" style={styles.sub}>
        Coming in Phase 7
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

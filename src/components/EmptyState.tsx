/**
 * EmptyState — shown when a list has no items (e.g., no posts, no search results).
 * Displays an icon and a configurable message.
 */
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { Colors } from '../constants/colors';

interface EmptyStateProps {
  icon?: string;
  message: string;
}

export default function EmptyState({
  icon = 'folder-open-outline',
  message,
}: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <MaterialCommunityIcons
        name={icon}
        size={64}
        color={Colors.textSecondary}
      />
      <Text variant="bodyMedium" style={styles.message}>
        {message}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  message: {
    color: Colors.textSecondary,
    marginTop: 16,
    textAlign: 'center',
  },
});

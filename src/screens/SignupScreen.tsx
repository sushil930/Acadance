/**
 * Signup Screen — stub for Phase 3.
 * Will contain name, email, university, department, password form.
 */
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { Colors } from '../constants/colors';

export default function SignupScreen() {
  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={styles.text}>
        Signup Screen
      </Text>
      <Text variant="bodyMedium" style={styles.sub}>
        Coming in Phase 3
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

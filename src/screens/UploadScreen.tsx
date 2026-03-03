/**
 * Upload Screen — stub for Phase 4.
 * Will contain file picker, metadata form, and Cloudinary upload flow.
 */
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { Colors } from '../constants/colors';

export default function UploadScreen() {
  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={styles.text}>
        Upload Resource
      </Text>
      <Text variant="bodyMedium" style={styles.sub}>
        Coming in Phase 4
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

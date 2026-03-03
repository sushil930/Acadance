/**
 * LoadingSkeleton — animated placeholder cards shown while data loads.
 * Displays 3 skeleton cards that pulse to indicate loading.
 */
import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { Colors } from '../constants/colors';

function SkeletonCard() {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.3,
          duration: 800,
          useNativeDriver: true,
        }),
      ]),
    );
    animation.start();
    return () => animation.stop();
  }, [opacity]);

  return (
    <Animated.View style={[styles.card, { opacity }]}>
      <View style={styles.badgeRow}>
        <View style={styles.badgePlaceholder} />
        <View style={[styles.badgePlaceholder, styles.badgeWide]} />
      </View>
      <View style={styles.titlePlaceholder} />
      <View style={styles.descPlaceholder} />
      <View style={styles.footerRow}>
        <View style={styles.footerPlaceholder} />
        <View style={styles.footerPlaceholder} />
      </View>
    </Animated.View>
  );
}

export default function LoadingSkeleton() {
  return (
    <View style={styles.container}>
      <SkeletonCard />
      <SkeletonCard />
      <SkeletonCard />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 8,
  },
  card: {
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: 12,
    backgroundColor: Colors.surface,
    padding: 16,
    elevation: 2,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  badgePlaceholder: {
    width: 50,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#E0E0E0',
  },
  badgeWide: {
    width: 80,
  },
  titlePlaceholder: {
    width: '80%',
    height: 18,
    borderRadius: 4,
    backgroundColor: '#E0E0E0',
    marginBottom: 8,
  },
  descPlaceholder: {
    width: '60%',
    height: 14,
    borderRadius: 4,
    backgroundColor: '#E0E0E0',
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  footerPlaceholder: {
    width: 100,
    height: 12,
    borderRadius: 4,
    backgroundColor: '#E0E0E0',
  },
});

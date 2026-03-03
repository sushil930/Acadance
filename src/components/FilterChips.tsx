/**
 * FilterChips — horizontal scrollable row of selectable Chip components.
 * Used in SearchScreen for subject, year, and type filters.
 */
import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { Chip } from 'react-native-paper';
import { Colors } from '../constants/colors';

interface FilterChipsProps {
  items: string[];
  selected: string | null;
  onSelect: (value: string | null) => void;
}

export default function FilterChips({ items, selected, onSelect }: FilterChipsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {items.map((item) => (
        <Chip
          key={item}
          selected={selected === item}
          onPress={() => onSelect(selected === item ? null : item)}
          style={[
            styles.chip,
            selected === item && styles.chipSelected,
          ]}
          textStyle={selected === item ? styles.chipTextSelected : styles.chipText}
        >
          {item}
        </Chip>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 8,
  },
  chip: {
    backgroundColor: Colors.surface,
  },
  chipSelected: {
    backgroundColor: Colors.primary,
  },
  chipText: {
    color: Colors.textPrimary,
  },
  chipTextSelected: {
    color: Colors.onPrimary,
  },
});

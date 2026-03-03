/**
 * PostCard — reusable card component for displaying a post summary.
 * Shows title, subject/type badges, year, uploader name, and download count.
 * Stub for Phase 2 — will be fully built with proper layout and badges.
 */
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card, Chip, Text } from 'react-native-paper';
import { Post } from '../types';
import { Colors } from '../constants/colors';

interface PostCardProps {
  post: Post;
  onPress: (post: Post) => void;
}

export default function PostCard({ post, onPress }: PostCardProps) {
  return (
    <Card style={styles.card} onPress={() => onPress(post)} mode="elevated">
      <Card.Content>
        <View style={styles.badgeRow}>
          <Chip compact style={styles.typeBadge} textStyle={styles.badgeText}>
            {post.type}
          </Chip>
          <Chip compact style={styles.subjectBadge} textStyle={styles.badgeText}>
            {post.subject}
          </Chip>
          <Text variant="labelSmall" style={styles.year}>
            {post.year}
          </Text>
        </View>

        <Text variant="titleLarge" style={styles.title} numberOfLines={2}>
          {post.title}
        </Text>

        {post.description ? (
          <Text variant="bodyMedium" style={styles.description} numberOfLines={2}>
            {post.description}
          </Text>
        ) : null}

        <View style={styles.footer}>
          <Text variant="labelSmall" style={styles.uploader}>
            📤 {post.uploaderName}
          </Text>
          <Text variant="labelSmall" style={styles.downloads}>
            ⬇ {post.downloadCount} downloads
          </Text>
        </View>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: 12,
    elevation: 2,
    backgroundColor: Colors.surface,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  typeBadge: {
    backgroundColor: Colors.secondary,
  },
  subjectBadge: {
    backgroundColor: Colors.primary,
  },
  badgeText: {
    color: Colors.onPrimary,
    fontSize: 11,
  },
  year: {
    color: Colors.textSecondary,
    marginLeft: 'auto',
  },
  title: {
    color: Colors.textPrimary,
    fontWeight: '600',
  },
  description: {
    color: Colors.textSecondary,
    marginTop: 4,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  uploader: {
    color: Colors.textSecondary,
  },
  downloads: {
    color: Colors.textSecondary,
  },
});

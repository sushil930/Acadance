/**
 * Zustand feed store — holds the posts list, pagination cursor, and loading flags.
 * Minimal: just state + setters. Business logic lives in usePosts hook.
 */
import { create } from 'zustand';
import { Post } from '../types';
import { QueryDocumentSnapshot, DocumentData } from 'firebase/firestore';

interface FeedState {
  posts: Post[];
  loading: boolean;
  refreshing: boolean;
  lastDoc: QueryDocumentSnapshot<DocumentData> | null;
  hasMore: boolean;
  setPosts: (posts: Post[]) => void;
  appendPosts: (posts: Post[]) => void;
  setLoading: (loading: boolean) => void;
  setRefreshing: (refreshing: boolean) => void;
  setLastDoc: (doc: QueryDocumentSnapshot<DocumentData> | null) => void;
  setHasMore: (hasMore: boolean) => void;
  reset: () => void;
}

export const useFeedStore = create<FeedState>((set) => ({
  posts: [],
  loading: false,
  refreshing: false,
  lastDoc: null,
  hasMore: true,
  setPosts: (posts) => set({ posts }),
  appendPosts: (newPosts) =>
    set((state) => ({ posts: [...state.posts, ...newPosts] })),
  setLoading: (loading) => set({ loading }),
  setRefreshing: (refreshing) => set({ refreshing }),
  setLastDoc: (lastDoc) => set({ lastDoc }),
  setHasMore: (hasMore) => set({ hasMore }),
  reset: () =>
    set({
      posts: [],
      loading: false,
      refreshing: false,
      lastDoc: null,
      hasMore: true,
    }),
}));

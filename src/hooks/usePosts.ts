/**
 * Posts hook — composes postService + feedStore.
 * Handles paginated feed loading, refresh, and "load more" logic.
 */
import { useFeedStore } from '../store/feedStore';
import { getPosts } from '../services/postService';

export function usePosts() {
  const {
    posts,
    loading,
    refreshing,
    lastDoc,
    hasMore,
    setPosts,
    appendPosts,
    setLoading,
    setRefreshing,
    setLastDoc,
    setHasMore,
  } = useFeedStore();

  /** Load the first page of posts. Called on mount and pull-to-refresh. */
  const loadInitial = async (): Promise<void> => {
    setLoading(true);
    try {
      const result = await getPosts();
      setPosts(result.posts);
      setLastDoc(result.lastDoc);
      setHasMore(result.posts.length >= 10);
    } catch (error) {
      console.error('Failed to load posts:', error);
    } finally {
      setLoading(false);
    }
  };

  /** Load the next page. Called by FlatList.onEndReached. */
  const loadMore = async (): Promise<void> => {
    if (loading || !hasMore || !lastDoc) return;
    setLoading(true);
    try {
      const result = await getPosts(lastDoc);
      appendPosts(result.posts);
      setLastDoc(result.lastDoc);
      setHasMore(result.posts.length >= 10);
    } catch (error) {
      console.error('Failed to load more posts:', error);
    } finally {
      setLoading(false);
    }
  };

  /** Pull-to-refresh: reload from scratch. */
  const refresh = async (): Promise<void> => {
    setRefreshing(true);
    try {
      const result = await getPosts();
      setPosts(result.posts);
      setLastDoc(result.lastDoc);
      setHasMore(result.posts.length >= 10);
    } catch (error) {
      console.error('Failed to refresh posts:', error);
    } finally {
      setRefreshing(false);
    }
  };

  return {
    posts,
    loading,
    refreshing,
    hasMore,
    loadInitial,
    loadMore,
    refresh,
  };
}

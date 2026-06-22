import { useState, useEffect, useCallback, useMemo } from 'react';
import useDebounce from './useDebounce';

function usePosts({ searchTerm = '', tag = '', limit = 10, infinite = true } = {}) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [total, setTotal] = useState(0);
  const [skip, setSkip] = useState(0);
  const [selectedPost, setSelectedPost] = useState(null);

  const debouncedSearch = useDebounce(searchTerm, 300);

  const buildApiUrl = useCallback((skip = 0) => {
    let url = 'https://dummyjson.com/posts';
    if (debouncedSearch) {
      url = `https://dummyjson.com/posts/search?q=${debouncedSearch}`;
    } else if (tag) {
      url = `https://dummyjson.com/posts/tag/${tag}`;
    }
    return `${url}${url.includes('?') ? '&' : '?'}limit=${limit}&skip=${skip}`;
  }, [debouncedSearch, tag, limit]);

  const fetchPosts = useCallback(async (reset = false) => {
    try {
      setLoading(true);
      setError(null);
      const currentSkip = reset ? 0 : skip;
      const url = buildApiUrl(currentSkip);
      const response = await fetch(url);
      if (!response.ok) throw new Error('Erreur lors du chargement des posts');
      const data = await response.json();
      if (reset || currentSkip === 0) {
        setPosts(data.posts);
      } else {
        setPosts(prev => [...prev, ...data.posts]);
      }
      setTotal(data.total);
      setSkip(currentSkip + limit);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [skip, buildApiUrl, limit]);

  useEffect(() => {
    setPosts([]);
    setSkip(0);
    setTotal(0);
    fetchPosts(true);
  }, [debouncedSearch, tag, fetchPosts]);

  const loadMore = useCallback(() => {
    if (!loading && posts.length < total) {
      fetchPosts(false);
    }
  }, [loading, posts.length, total, fetchPosts]);

  const uniqueTags = useMemo(() => {
    const tagSet = new Set();
    posts.forEach(post => {
      post.tags?.forEach(t => tagSet.add(t));
    });
    return Array.from(tagSet).sort();
  }, [posts]);

  const hasMore = posts.length < total;

  const fetchPostById = useCallback(async (id) => {
    try {
      setLoading(true);
      const response = await fetch(`https://dummyjson.com/posts/${id}`);
      if (!response.ok) throw new Error('Post non trouvé');
      const data = await response.json();
      setSelectedPost(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    posts,
    loading,
    error,
    total,
    hasMore,
    loadMore,
    uniqueTags,
    selectedPost,
    setSelectedPost,
    fetchPostById,
  };
}

export default usePosts;

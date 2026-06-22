import React, { useState, useCallback, useEffect } from 'react';
import './App.css';
import PostList from './components/PostList';
import PostSearch from './components/PostSearch';
import PostDetails from './components/PostDetails';
import ThemeToggle from './components/ThemeToggle';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import usePosts from './hooks/usePosts';
import useLocalStorage from './hooks/useLocalStorage';

function AppContent() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const { isDark } = useTheme();
  const [infiniteScroll, setInfiniteScroll] = useLocalStorage('infiniteScroll', true);

  const {
    posts,
    loading,
    error,
    hasMore,
    loadMore,
    uniqueTags,
    selectedPost,
    setSelectedPost,
  } = usePosts({ searchTerm, tag: selectedTag, limit: 10, infinite: infiniteScroll });

  const handleSearchChange = useCallback((term) => {
    setSearchTerm(term);
  }, []);

  const handleTagSelect = useCallback((tag) => {
    setSelectedTag(tag);
  }, []);

  const handlePostClick = useCallback((post) => {
    setSelectedPost(post);
  }, [setSelectedPost]);

  const handleCloseDetails = useCallback(() => {
    setSelectedPost(null);
  }, [setSelectedPost]);

  const handleTagClick = useCallback((tag) => {
    setSelectedTag(tag);
  }, []);

  const handleLoadMore = useCallback(() => {
    loadMore();
  }, [loadMore]);

  const toggleScrollMode = useCallback(() => {
    setInfiniteScroll(prev => !prev);
  }, [setInfiniteScroll]);

  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', isDark ? 'dark' : 'light');
    document.body.className = isDark ? 'bg-dark' : 'bg-light';
  }, [isDark]);

  return (
    <div className={`container py-4 ${isDark ? 'text-light' : ''}`}>
      <header className="pb-3 mb-4 border-bottom">
        <div className="d-flex justify-content-between align-items-center">
          <h1 className="display-5 fw-bold">Blog</h1>
          <div className="d-flex align-items-center gap-2">
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main>
        <PostSearch
          onSearch={handleSearchChange}
          onTagSelect={handleTagSelect}
          availableTags={uniqueTags}
          selectedTag={selectedTag}
        />

        {error && (
          <div className="alert alert-danger" role="alert">
            <i className="bi bi-exclamation-triangle me-2"></i>
            {error}
          </div>
        )}

        {selectedPost && (
          <PostDetails
            post={selectedPost}
            onClose={handleCloseDetails}
            onTagClick={handleTagClick}
          />
        )}

        <div className="d-flex justify-content-end mb-3">
          <div className="form-check form-switch">
            <input
              className="form-check-input"
              type="checkbox"
              id="scrollMode"
              checked={infiniteScroll}
              onChange={toggleScrollMode}
            />
            <label className={`form-check-label ${isDark ? 'text-light' : ''}`} htmlFor="scrollMode">
              Défilement infini
            </label>
          </div>
        </div>

        <PostList
          posts={posts}
          loading={loading}
          hasMore={hasMore}
          onLoadMore={handleLoadMore}
          onPostClick={handlePostClick}
          onTagClick={handleTagClick}
          infiniteScroll={infiniteScroll}
        />
      </main>

      <footer className="pt-3 mt-4 text-center border-top">
        <p>
          TP React Hooks - Blog &middot; {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;

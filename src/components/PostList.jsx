import React, { useCallback, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';
import useIntersectionObserver from '../hooks/useIntersectionObserver';
import LoadingSpinner from './LoadingSpinner';

function PostList({
  posts = [],
  loading = false,
  hasMore = false,
  onLoadMore,
  onPostClick,
  onTagClick,
  infiniteScroll = true
}) {
  const { isDark } = useTheme();
  const sentinelRef = useRef(null);
  const [isIntersecting] = useIntersectionObserver({
    enabled: infiniteScroll && hasMore && !loading,
  });

  React.useEffect(() => {
    if (isIntersecting && hasMore && !loading && onLoadMore) {
      onLoadMore();
    }
  }, [isIntersecting, hasMore, loading, onLoadMore]);

  const handlePostClick = useCallback((post) => {
    if (onPostClick) onPostClick(post);
  }, [onPostClick]);

  const handleTagClick = useCallback((e, tag) => {
    e.stopPropagation();
    if (onTagClick) onTagClick(tag);
  }, [onTagClick]);

  if (!loading && posts.length === 0) {
    return (
      <div className="text-center my-5">
        <i className="bi bi-inbox fs-1 d-block mb-3"></i>
        <p className="lead">Aucun article trouvé</p>
      </div>
    );
  }

  const cardBg = isDark ? 'bg-dark text-light border-secondary' : '';

  return (
    <div className="post-list">
      <div className="row">
        {posts.map(post => (
          <div key={post.id} className="col-md-6 mb-4">
            <div
              className={`card h-100 ${cardBg}`}
              onClick={() => handlePostClick(post)}
              style={{ cursor: 'pointer' }}
            >
              <div className="card-body">
                <h5 className="card-title">{post.title}</h5>
                <p className="card-text">{post.body.substring(0, 150)}...</p>
                <div className="d-flex flex-wrap gap-1 mt-2">
                  {post.tags?.map(tag => (
                    <span
                      key={tag}
                      className={`badge ${isDark ? 'bg-light text-dark' : 'bg-secondary'}`}
                      onClick={(e) => handleTagClick(e, tag)}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-2 text-muted small">
                  <i className="bi bi-heart me-1"></i>{post.reactions}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {loading && <LoadingSpinner />}

      {infiniteScroll && hasMore && !loading && (
        <div ref={sentinelRef} style={{ height: 1 }} />
      )}

      {!infiniteScroll && hasMore && !loading && (
        <div className="text-center my-4">
          <button className="btn btn-primary" onClick={onLoadMore}>
            Charger plus
          </button>
        </div>
      )}
    </div>
  );
}

export default React.memo(PostList);

import React, { useMemo } from 'react';
import { useTheme } from '../context/ThemeContext';

function PostDetails({ post, onClose, onTagClick }) {
  const { isDark } = useTheme();

  const themeClasses = useMemo(() => ({
    card: isDark ? 'bg-dark text-light border-secondary' : '',
    badge: isDark ? 'bg-light text-dark' : 'bg-secondary',
    button: isDark ? 'btn-outline-light' : 'btn-outline-secondary',
  }), [isDark]);

  if (!post) return null;

  return (
    <div className={`card mb-4 ${themeClasses.card}`}>
      <div className="card-header d-flex justify-content-between align-items-center">
        <h5 className="card-title mb-0">{post.title}</h5>
        <button
          className={`btn btn-sm ${themeClasses.button}`}
          onClick={onClose}
          aria-label="Fermer"
        >
          <i className="bi bi-x-lg"></i>
        </button>
      </div>

      <div className="card-body">
        <p className="card-text">{post.body}</p>

        <div className="d-flex align-items-center gap-3 mt-3 text-muted small">
          <span>
            <i className="bi bi-heart me-1"></i>{post.reactions} réactions
          </span>
          <span>
            <i className="bi bi-person me-1"></i>Utilisateur #{post.userId}
          </span>
        </div>

        <div className="d-flex flex-wrap gap-1 mt-3">
          {post.tags?.map(tag => (
            <span
              key={tag}
              className={`badge ${themeClasses.badge}`}
              onClick={() => onTagClick && onTagClick(tag)}
              style={{ cursor: 'pointer' }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default React.memo(PostDetails);

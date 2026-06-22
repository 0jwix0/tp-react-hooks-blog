import React from 'react';
import { useTheme } from '../context/ThemeContext';

function LoadingSpinner() {
  const { isDark } = useTheme();

  return (
    <div className="d-flex justify-content-center my-4">
      <div
        className={`spinner-border ${isDark ? 'text-light' : 'text-primary'}`}
        role="status"
      >
        <span className="visually-hidden">Chargement...</span>
      </div>
    </div>
  );
}

export default LoadingSpinner;

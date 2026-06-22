import React from 'react';
import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      className={`btn ${isDark ? 'btn-light' : 'btn-dark'} d-flex align-items-center gap-2`}
      onClick={toggleTheme}
      aria-label="Changer le thème"
    >
      <i className={`bi ${isDark ? 'bi-sun-fill' : 'bi-moon-fill'}`}></i>
      {isDark ? 'Clair' : 'Sombre'}
    </button>
  );
}

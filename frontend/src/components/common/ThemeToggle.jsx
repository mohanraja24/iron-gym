import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const ThemeToggle = ({ className = '', showLabel = false }) => {
  const { isDark, toggleMode } = useTheme();

  return (
    <button
      onClick={toggleMode}
      type="button"
      className={`group relative inline-flex items-center justify-center p-2 rounded-sm border border-dark-border transition-all duration-200 text-iron-white hover:text-accent hover:border-accent bg-dark-card hover:bg-dark-elevated focus:outline-none ${className}`}
      aria-label={isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
      title={isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
    >
      {isDark ? (
        <Sun className="w-5 h-5 text-amber-400 transition-transform duration-300 group-hover:rotate-45" />
      ) : (
        <Moon className="w-5 h-5 text-indigo-500 transition-transform duration-300 group-hover:-rotate-12" />
      )}
      {showLabel && (
        <span className="ml-2.5 text-xs font-heading font-semibold uppercase tracking-wider text-iron-white">
          {isDark ? 'Light Mode' : 'Dark Mode'}
        </span>
      )}
    </button>
  );
};

export default ThemeToggle;

import React from 'react';
import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle() {
  const { dark, toggle } = useTheme();
  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className={`
        relative inline-flex h-8 w-14 items-center rounded-full transition-all duration-300 focus:outline-none
        ${dark ? 'bg-forest-600' : 'bg-forest-200'}
      `}
    >
      <span className={`
        inline-block h-6 w-6 transform rounded-full shadow-md transition-all duration-300 flex items-center justify-center text-sm
        ${dark ? 'translate-x-7 bg-forest-950' : 'translate-x-1 bg-forest-800'}
      `}>
        {dark ? '🌙' : '☀️'}
      </span>
    </button>
  );
}

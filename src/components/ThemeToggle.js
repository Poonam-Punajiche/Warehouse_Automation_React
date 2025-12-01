import React, { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem('wa_theme') === 'dark'; } catch { return false; }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
      localStorage.setItem('wa_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('wa_theme', 'light');
    }
  }, [dark]);

  return (
    <button
      className="page-btn"
      onClick={() => setDark((v) => !v)}
      aria-pressed={dark}
      title="Toggle theme"
    >
      {dark ? 'Light' : 'Dark'}
    </button>
  );
}
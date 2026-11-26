import React, { createContext, useContext, useState, useEffect } from 'react';

export const PALETTES = [
  {
    id: 'crimson',
    name: 'Crimson Red',
    tagline: 'Raw athletic power & adrenaline',
    hex: '#E11D48',
    rgb: '225 29 72',
    hoverRgb: '255 51 102',
    buttonText: '#FFFFFF',
  },
  {
    id: 'cobalt',
    name: 'Cobalt Sapphire',
    tagline: 'Technical high-performance luxury',
    hex: '#2563EB',
    rgb: '37 99 235',
    hoverRgb: '59 130 246',
    buttonText: '#FFFFFF',
  },
  {
    id: 'emerald',
    name: 'Emerald Jade',
    tagline: 'Rolex & Equinox wellness green',
    hex: '#10B981',
    rgb: '16 185 129',
    hoverRgb: '52 211 153',
    buttonText: '#09090B',
  },
  {
    id: 'volt',
    name: 'Electric Volt',
    tagline: 'Nike Lab & Apple Watch Ultra lime',
    hex: '#CCFF00',
    rgb: '204 255 0',
    hoverRgb: '212 255 51',
    buttonText: '#09090B',
  },
  {
    id: 'gold',
    name: 'Champagne Gold',
    tagline: 'Classic imperial royal luxury',
    hex: '#D4AF37',
    rgb: '212 175 55',
    hoverRgb: '229 195 88',
    buttonText: '#09090B',
  },
  {
    id: 'purple',
    name: 'Royal Purple',
    tagline: 'Futuristic distinction & luxury',
    hex: '#8B5CF6',
    rgb: '139 92 246',
    hoverRgb: '167 139 250',
    buttonText: '#FFFFFF',
  },
  {
    id: 'cyan',
    name: 'Ice Cyan',
    tagline: 'Cold steel & precision telemetry',
    hex: '#06B6D4',
    rgb: '6 182 212',
    hoverRgb: '34 211 238',
    buttonText: '#09090B',
  },
  {
    id: 'orange',
    name: 'Lava Orange',
    tagline: 'Original fiery athletic drive',
    hex: '#F05A28',
    rgb: '240 90 40',
    hoverRgb: '255 107 56',
    buttonText: '#FFFFFF',
  },
];

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [mode, setMode] = useState(() => {
    return localStorage.getItem('iron_theme_mode') || 'dark';
  });

  const [accentId, setAccentId] = useState(() => {
    return localStorage.getItem('iron_theme_accent_id') || 'crimson';
  });

  const toggleMode = () => {
    setMode((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const selectAccent = (id) => {
    setAccentId(id);
    localStorage.setItem('iron_theme_accent_id', id);
  };

  // Sync mode and accent to DOM and localStorage
  useEffect(() => {
    localStorage.setItem('iron_theme_mode', mode);
    const root = document.documentElement;

    root.classList.remove('dark', 'light');
    root.classList.add(mode);
    root.setAttribute('data-theme', mode);

    // Apply Surface & Text Variables based on mode
    if (mode === 'light') {
      root.style.setProperty('--color-bg-primary-rgb', '248 250 252');
      root.style.setProperty('--color-bg-secondary-rgb', '241 245 249');
      root.style.setProperty('--color-bg-card-rgb', '255 255 255');
      root.style.setProperty('--color-bg-elevated-rgb', '226 232 240');
      root.style.setProperty('--color-border-rgb', '226 232 240');
      root.style.setProperty('--color-bg-hover-rgb', '203 213 225');
      root.style.setProperty('--color-text-primary-rgb', '15 23 42');
      root.style.setProperty('--color-text-muted-rgb', '71 85 105');
      root.style.setProperty('--color-text-dim-rgb', '100 116 139');
      root.style.setProperty('--color-scrollbar-track', '#F1F5F9');
    } else {
      root.style.setProperty('--color-bg-primary-rgb', '9 9 11');
      root.style.setProperty('--color-bg-secondary-rgb', '18 18 21');
      root.style.setProperty('--color-bg-card-rgb', '24 24 27');
      root.style.setProperty('--color-bg-elevated-rgb', '34 34 38');
      root.style.setProperty('--color-border-rgb', '39 39 46');
      root.style.setProperty('--color-bg-hover-rgb', '46 46 56');
      root.style.setProperty('--color-text-primary-rgb', '255 255 255');
      root.style.setProperty('--color-text-muted-rgb', '161 161 170');
      root.style.setProperty('--color-text-dim-rgb', '113 113 122');
      root.style.setProperty('--color-scrollbar-track', '#09090B');
    }

    // Apply Accent Variables
    const palette = PALETTES.find((p) => p.id === accentId) || PALETTES[0];
    root.style.setProperty('--color-accent-rgb', palette.rgb);
    root.style.setProperty('--color-accent-hover-rgb', palette.hoverRgb);
    root.style.setProperty('--color-button-text', palette.buttonText);
    root.style.setProperty(
      '--color-accent-subtle-hover',
      mode === 'light' ? `rgb(${palette.rgb} / 0.12)` : `rgb(${palette.rgb} / 0.18)`
    );
  }, [mode, accentId]);

  const currentPalette = PALETTES.find((p) => p.id === accentId) || PALETTES[0];

  return (
    <ThemeContext.Provider
      value={{
        mode,
        isDark: mode === 'dark',
        toggleMode,
        setMode,
        accentId,
        currentPalette,
        selectAccent,
        palettes: PALETTES,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export default ThemeContext;

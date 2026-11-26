import React, { useState } from 'react';
import { Palette, X, Check, Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const ThemeSelector = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isDark, toggleMode, accentId, selectAccent, palettes } = useTheme();

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
      
      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 bg-dark-card hover:bg-dark-elevated text-iron-white border border-dark-border px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-full shadow-2xl transition-all hover:scale-105"
        title="Customize Theme & Brand Colors"
      >
        <Palette className="w-4 h-4 text-accent" />
        <span className="text-xs font-heading font-bold uppercase tracking-wider hidden sm:inline">
          Theme & Colors
        </span>
      </button>

      {/* Pop-up Customization Drawer */}
      {isOpen && (
        <div className="absolute bottom-14 right-0 w-[calc(100vw-2rem)] max-w-[320px] bg-dark-card/95 backdrop-blur-md border border-dark-border rounded-lg shadow-2xl p-4 sm:p-5 animate-fadeIn space-y-4 max-h-[80vh] overflow-y-auto">
          
          {/* Header */}
          <div className="flex items-center justify-between border-b border-dark-border pb-3">
            <div>
              <h3 className="font-heading font-bold uppercase text-xs text-iron-white tracking-wider">
                Appearance & Colors
              </h3>
              <p className="text-[10px] text-iron-dim">Light/Dark mode & luxury brand accent colors</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-iron-dim hover:text-iron-white p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Light / Dark Mode Switcher */}
          <div className="bg-dark-secondary/80 p-2.5 rounded border border-dark-border flex items-center justify-between">
            <span className="text-xs font-heading uppercase font-semibold text-iron-white flex items-center space-x-2">
              {isDark ? <Moon className="w-4 h-4 text-accent" /> : <Sun className="w-4 h-4 text-amber-500" />}
              <span>{isDark ? 'Dark Theme' : 'Light Theme'}</span>
            </span>
            <button
              onClick={toggleMode}
              className="px-3 py-1 bg-dark-card hover:bg-dark-elevated border border-dark-border text-xs font-heading uppercase font-bold text-iron-white rounded flex items-center space-x-1.5 transition-colors"
            >
              {isDark ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span>Switch to Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-indigo-500" />
                  <span>Switch to Dark</span>
                </>
              )}
            </button>
          </div>

          {/* Accent Color Palettes */}
          <div>
            <span className="text-[11px] font-heading font-bold uppercase text-iron-muted tracking-wider block mb-2">
              Brand Accent Color
            </span>
            <div className="grid grid-cols-2 gap-2 max-h-56 overflow-y-auto pr-1">
              {palettes.map((p) => {
                const isSelected = accentId === p.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => selectAccent(p.id)}
                    className={`p-2.5 rounded-md border text-left transition-all flex items-center space-x-2 ${
                      isSelected
                        ? 'border-accent bg-dark-secondary ring-1 ring-accent'
                        : 'border-dark-border hover:border-iron-muted bg-dark-bg/60'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full flex-shrink-0 shadow-sm flex items-center justify-center text-[9px]"
                      style={{ backgroundColor: p.hex }}
                    >
                      {isSelected && (
                        <Check className="w-2.5 h-2.5" style={{ color: p.buttonText }} />
                      )}
                    </span>
                    <div className="truncate">
                      <span className="text-[11px] font-heading font-bold uppercase text-iron-white block truncate">
                        {p.name}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

        </div>
      )}

    </div>
  );
};

export default ThemeSelector;

import React from 'react';
import { Type } from 'lucide-react';

interface AccessibilityControlsProps {
  fontSizeLevel: number;
  setFontSizeLevel: (level: number) => void;
}

const AccessibilityControls: React.FC<AccessibilityControlsProps> = ({ fontSizeLevel, setFontSizeLevel }) => {
  const increaseFont = () => {
    if (fontSizeLevel < 3) setFontSizeLevel(fontSizeLevel + 1);
  };

  const decreaseFont = () => {
    if (fontSizeLevel > 0) setFontSizeLevel(fontSizeLevel - 1);
  };

  return (
    <div className="flex items-center gap-2 bg-white/90 backdrop-blur rounded-full px-3 py-1 border border-primary-100 shadow-sm" aria-label="Schriftgröße anpassen">
      <Type size={16} className="text-primary-700" />
      <div className="flex gap-1">
        <button 
          onClick={decreaseFont}
          disabled={fontSizeLevel === 0}
          className={`w-8 h-8 flex items-center justify-center rounded-full hover:bg-primary-50 transition-colors ${fontSizeLevel === 0 ? 'text-stone-300' : 'text-stone-700'}`}
          aria-label="Schriftgröße verkleinern"
        >
          A-
        </button>
        <span className="sr-only">Aktuelle Stufe: {fontSizeLevel}</span>
        <button 
          onClick={increaseFont}
          disabled={fontSizeLevel === 3}
          className={`w-8 h-8 flex items-center justify-center rounded-full hover:bg-primary-50 transition-colors ${fontSizeLevel === 3 ? 'text-stone-300' : 'text-stone-700'}`}
          aria-label="Schriftgröße vergrößern"
        >
          A+
        </button>
      </div>
    </div>
  );
};

export default AccessibilityControls;
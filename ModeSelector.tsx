import React from 'react';
import { Mode } from '../types';

interface ModeSelectorProps {
  currentMode: Mode;
  setMode: (mode: Mode) => void;
}

export const ModeSelector: React.FC<ModeSelectorProps> = ({ currentMode, setMode }) => {
  return (
    <div className="flex justify-center p-1 bg-light-primary dark:bg-dark-primary rounded-lg shadow-sm space-x-1">
      {(Object.keys(Mode) as Array<keyof typeof Mode>).map(key => (
        <button
          key={key}
          onClick={() => setMode(Mode[key])}
          className={`px-4 py-2 rounded-md text-sm font-semibold transition-all duration-200 w-full
            ${currentMode === Mode[key] 
              ? 'bg-light-surface dark:bg-dark-surface text-light-accent dark:text-dark-accent shadow-sm' 
              : 'text-light-secondary dark:text-dark-secondary hover:bg-light-surface/50 dark:hover:bg-dark-surface/50'
            }`}
        >
          {Mode[key]}
        </button>
      ))}
    </div>
  );
};
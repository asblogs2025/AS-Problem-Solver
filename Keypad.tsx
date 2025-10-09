import React from 'react';
import { ButtonConfig } from '../types';

interface KeypadProps {
  layout: ButtonConfig[][];
  onButtonClick: (value: string, type: string) => void;
}

export const Keypad: React.FC<KeypadProps> = ({ layout, onButtonClick }) => {
  const getButtonClass = (type: string) => {
    switch (type) {
      case 'number':
        return 'bg-light-surface dark:bg-dark-primary text-light-text dark:text-dark-text hover:bg-light-primary dark:hover:bg-dark-primary/80';
      case 'operator':
        return 'bg-light-operator dark:bg-dark-operator text-white hover:bg-opacity-90';
      case 'function':
        return 'bg-light-primary dark:bg-dark-secondary text-light-text dark:text-dark-text hover:bg-light-secondary/50 dark:hover:bg-dark-secondary/80';
      case 'action':
        return 'bg-red-600 hover:bg-red-700 text-white';
      default:
        return 'bg-light-primary hover:bg-light-secondary';
    }
  };

  return (
    <div className="grid grid-cols-4 gap-2">
      {layout.flat().map((button, index) => (
        <button
          key={index}
          onClick={() => onButtonClick(button.value, button.type)}
          className={`py-4 rounded-lg text-lg md:text-xl font-semibold transition-all duration-200 shadow-sm ${getButtonClass(button.type)} ${button.className || ''}`}
        >
          {button.label}
        </button>
      ))}
       <button onClick={() => onButtonClick('clear', 'action')} className="py-4 rounded-lg text-lg md:text-xl font-semibold transition-all duration-200 shadow-sm col-span-2 bg-red-600 hover:bg-red-700 text-white">C</button>
       <button onClick={() => onButtonClick('delete', 'action')} className="py-4 rounded-lg text-lg md:text-xl font-semibold transition-all duration-200 shadow-sm bg-light-secondary dark:bg-dark-secondary hover:bg-light-secondary/80 dark:hover:bg-dark-secondary/80 text-light-text dark:text-dark-text">DEL</button>
       <button onClick={() => onButtonClick('equals', 'action')} className="py-4 rounded-lg text-lg md:text-xl font-semibold transition-all duration-200 shadow-sm bg-green-600 hover:bg-green-700 text-white">=</button>
    </div>
  );
};
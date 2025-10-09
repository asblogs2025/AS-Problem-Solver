import React from 'react';

interface CalculatorDisplayProps {
  expression: string;
  result: string;
}

export const CalculatorDisplay: React.FC<CalculatorDisplayProps> = ({ expression, result }) => {
  const isError = result.startsWith('Error:');

  return (
    <div className="bg-light-primary dark:bg-dark-bg rounded-lg p-4 mb-4 text-right shadow-inner-display">
      <div className="h-12 text-3xl md:text-4xl text-light-text dark:text-dark-text font-medium break-all overflow-x-auto" style={{fontFamily: "'Fira Code', monospace"}}>{expression || '0'}</div>
      <div 
        className={`h-10 text-xl md:text-2xl font-medium mt-1 break-all overflow-x-auto ${
          isError 
          ? 'text-red-500' 
          : 'text-light-secondary dark:text-dark-secondary'
        }`}
        style={{fontFamily: "'Fira Code', monospace"}}
      >
        {result}
      </div>
    </div>
  );
};
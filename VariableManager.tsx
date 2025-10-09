import React, { useState } from 'react';
import { Variable } from '../types';

interface VariableManagerProps {
  variables: Variable[];
  onAddVariable: (name: string, value: string) => void;
}

export const VariableManager: React.FC<VariableManagerProps> = ({ variables, onAddVariable }) => {
  const [name, setName] = useState('');
  const [value, setValue] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && value.trim()) {
      onAddVariable(name, value);
      setName('');
      setValue('');
    }
  };

  return (
    <div className="bg-light-surface dark:bg-dark-surface p-4 rounded-lg mt-4 border border-light-primary dark:border-dark-primary">
      <h3 className="text-md font-bold text-light-text dark:text-dark-text mb-3">Variables</h3>
      <form onSubmit={handleAdd} className="flex space-x-2 mb-3">
        <input
          type="text"
          placeholder="name"
          value={name}
          onChange={(e) => setName(e.target.value.replace(/[^a-zA-Z0-9_]/g, ''))}
          className="flex-1 p-2 bg-light-primary dark:bg-dark-primary rounded-md text-light-text dark:text-dark-text placeholder-light-secondary"
        />
        <input
          type="text"
          placeholder="value"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="flex-1 p-2 bg-light-primary dark:bg-dark-primary rounded-md text-light-text dark:text-dark-text placeholder-light-secondary"
        />
        <button type="submit" className="px-4 py-2 bg-light-accent text-white rounded-md hover:bg-opacity-90 transition-colors">Set</button>
      </form>
      <div className="max-h-24 overflow-y-auto pr-2">
        {variables.length > 0 ? (
          <ul className="space-y-1">
            {variables.map(v => (
              <li key={v.name} className="flex justify-between text-sm font-mono text-light-text dark:text-dark-text bg-light-bg dark:bg-dark-bg p-1 rounded-md">
                <span>{v.name}</span>
                <span>= {String(v.value)}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-center text-light-secondary dark:text-dark-secondary">No variables defined.</p>
        )}
      </div>
    </div>
  );
};
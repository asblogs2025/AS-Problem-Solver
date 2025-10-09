import React, { useState, useMemo } from 'react';
import { HistoryEntry, Mode } from '../types';
import { ConfirmationDialog } from './ConfirmationDialog';

interface HistoryProps {
  history: HistoryEntry[];
  clearHistory: () => void;
  onRecall: (entry: HistoryEntry) => void;
}

export const History: React.FC<HistoryProps> = ({ history, clearHistory, onRecall }) => {
  const [filter, setFilter] = useState<Mode | 'All'>('All');
  const [isClearConfirmOpen, setIsClearConfirmOpen] = useState(false);
  
  const filteredHistory = useMemo(() => {
    if (filter === 'All') return history;
    return history.filter(entry => entry.mode === filter);
  }, [history, filter]);

  return (
    <div className="bg-light-surface dark:bg-dark-surface p-4 rounded-b-lg h-full flex flex-col border border-light-primary dark:border-dark-primary border-t-0">
      <div className="flex items-center justify-between mb-4">
        <div className="flex-1">
          <select 
            value={filter} 
            onChange={(e) => setFilter(e.target.value as Mode | 'All')}
            className="bg-light-primary dark:bg-dark-primary p-2 rounded-md text-sm text-light-text dark:text-dark-text w-full border border-light-secondary/20 dark:border-dark-secondary/20"
          >
            <option value="All">All</option>
            <option value={Mode.Math}>Math</option>
            <option value={Mode.Physics}>Physics</option>
            <option value={Mode.Statistics}>Statistics</option>
            <option value={Mode.Scientific}>Scientific</option>
          </select>
        </div>
        <button onClick={() => setIsClearConfirmOpen(true)} className="ml-2 px-3 py-2 text-sm bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors">
          Clear
        </button>
      </div>
      <div className="flex-grow overflow-y-auto pr-2">
        {filteredHistory.length === 0 ? (
          <p className="text-center text-light-secondary dark:text-dark-secondary mt-4">No history yet.</p>
        ) : (
          filteredHistory.map(entry => (
            <div key={entry.id} onClick={() => onRecall(entry)} className="p-2 mb-2 bg-light-bg dark:bg-dark-bg rounded-md cursor-pointer hover:bg-light-primary dark:hover:bg-dark-primary">
              <p className="text-xs text-light-secondary dark:text-dark-secondary">{entry.mode} - {entry.timestamp}</p>
              <p className="font-mono text-sm text-light-text dark:text-dark-text break-all">{entry.expression}</p>
              <p className="font-mono font-semibold text-light-accent dark:text-dark-accent break-all">= {entry.result}</p>
            </div>
          ))
        )}
      </div>
      <ConfirmationDialog
        isOpen={isClearConfirmOpen}
        onClose={() => setIsClearConfirmOpen(false)}
        onConfirm={clearHistory}
        title="Clear History"
        message="Are you sure you want to delete all calculation history? This action cannot be undone."
      />
    </div>
  );
};
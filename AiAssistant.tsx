import React, { useState } from 'react';
import { getAiAssistance } from '../services/geminiService';

export const AiAssistant: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsLoading(true);
    setResponse('');
    const aiResponse = await getAiAssistance(prompt);
    setResponse(aiResponse);
    setIsLoading(false);
  };

  return (
    <div className="bg-light-surface dark:bg-dark-surface p-4 rounded-b-lg h-full flex flex-col border border-light-primary dark:border-dark-primary border-t-0">
      <div className="flex-grow bg-light-bg dark:bg-dark-bg rounded-md p-3 overflow-y-auto mb-4 min-h-[100px] border border-light-primary dark:border-dark-primary">
        {isLoading && <p className="text-light-secondary dark:text-dark-secondary">Thinking...</p>}
        {response && <p className="text-sm text-light-text dark:text-dark-text whitespace-pre-wrap">{response}</p>}
        {!isLoading && !response && <p className="text-light-secondary dark:text-dark-secondary">Ask a question about math, physics, or statistics.</p>}
      </div>
      <form onSubmit={handleSubmit} className="flex space-x-2">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., What is calculus?"
          className="flex-1 p-2 bg-light-primary dark:bg-dark-primary rounded-md text-light-text dark:text-dark-text placeholder-light-secondary border border-light-secondary/20 dark:border-dark-secondary/20"
          disabled={isLoading}
        />
        <button
          type="submit"
          className="px-4 py-2 bg-light-accent text-white rounded-md hover:bg-opacity-90 transition-colors disabled:opacity-50"
          disabled={isLoading}
        >
          Ask
        </button>
      </form>
    </div>
  );
};
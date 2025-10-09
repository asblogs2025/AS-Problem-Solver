import React, { useState, useEffect } from 'react';

export const Notebook: React.FC = () => {
  const [content, setContent] = useState('');

  // Load content from localStorage on initial render
  useEffect(() => {
    try {
      const savedContent = localStorage.getItem('notebook_content');
      if (savedContent) {
        setContent(savedContent);
      }
    } catch (error) {
      console.error("Failed to load notebook content from localStorage", error);
    }
  }, []);

  // Save content to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('notebook_content', content);
    } catch (error) {
      console.error("Failed to save notebook content to localStorage", error);
    }
  }, [content]);
  
  const handleSaveFile = () => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'notebook.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-light-surface dark:bg-dark-surface p-4 rounded-b-lg h-full flex flex-col border border-light-primary dark:border-dark-primary border-t-0">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-md font-bold text-light-text dark:text-dark-text">Notebook</h3>
        <button
          onClick={handleSaveFile}
          className="px-3 py-1 text-xs bg-light-accent text-white rounded-md hover:bg-opacity-90 transition-colors"
        >
          Save File
        </button>
      </div>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Jot down your notes here..."
        className="w-full flex-grow p-3 bg-light-bg dark:bg-dark-bg rounded-md text-light-text dark:text-dark-text placeholder-light-secondary dark:placeholder-dark-secondary resize-none font-mono border border-light-primary dark:border-dark-primary"
      />
    </div>
  );
};
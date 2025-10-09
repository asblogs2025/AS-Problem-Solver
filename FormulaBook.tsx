import React, { useState } from 'react';
import { Mode, Formula } from '../types';
import { getAiFormula } from '../services/geminiService';

interface FormulaBookProps {
    mode: Mode;
    onFormulaSelect: (equation: string) => void;
}

export const FormulaBook: React.FC<FormulaBookProps> = ({ mode, onFormulaSelect }) => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<Formula[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query.trim()) return;

        setIsLoading(true);
        setError(null);
        setResults([]);

        try {
            const formulas = await getAiFormula(query, mode);
            setResults(formulas);
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('An unexpected error occurred.');
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-light-surface dark:bg-dark-surface p-4 rounded-b-lg h-full flex flex-col border border-light-primary dark:border-dark-primary border-t-0">
            <h3 className="text-lg font-bold text-light-text dark:text-dark-text mb-4">AI Formula Finder - {mode}</h3>
            <form onSubmit={handleSearch}>
                <input
                    type="text"
                    placeholder="Search for any formula..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="w-full p-2 mb-4 bg-light-primary dark:bg-dark-primary rounded-md text-light-text dark:text-dark-text placeholder-light-secondary dark:placeholder-dark-secondary border border-light-secondary/20 dark:border-dark-secondary/20"
                />
            </form>
            <div className="flex-grow overflow-y-auto pr-2">
                {isLoading && <p className="text-center text-light-secondary dark:text-dark-secondary mt-4">Searching...</p>}
                {error && <p className="text-center text-red-500 mt-4">{error}</p>}
                {!isLoading && !error && results.length > 0 && results.map((formula, index) => (
                    <div 
                        key={`${formula.name}-${index}`} 
                        className="p-3 mb-2 bg-light-bg dark:bg-dark-bg rounded-md cursor-pointer hover:bg-light-primary dark:hover:bg-dark-primary"
                        onClick={() => onFormulaSelect(formula.equation)}
                    >
                        <p className="font-bold text-light-text dark:text-dark-text">{formula.name}</p>
                        <p className="font-mono text-sm text-light-accent dark:text-dark-accent my-1">{formula.equation}</p>
                        <p className="text-xs text-light-secondary dark:text-dark-secondary">{formula.description}</p>
                    </div>
                ))}
                 {!isLoading && !error && results.length === 0 && (
                    <p className="text-center text-light-secondary dark:text-dark-secondary mt-4">
                        Enter a topic like "kinetic energy" or "quadratic equation" to find a formula.
                    </p>
                )}
            </div>
        </div>
    );
}
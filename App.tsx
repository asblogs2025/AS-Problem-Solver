import React, { useState } from 'react';
import { Mode, ActivePanel } from './types';
import { KEYPAD_LAYOUTS } from './constants';
import { useCalculator } from './hooks/useCalculator';
import { useTheme } from './hooks/useTheme';

import { ModeSelector } from './components/ModeSelector';
import { CalculatorDisplay } from './components/CalculatorDisplay';
import { Keypad } from './components/Keypad';
import { History } from './components/History';
import { FormulaBook } from './components/FormulaBook';
import { VariableManager } from './components/VariableManager';
import { AiAssistant } from './components/AiAssistant';
import { ThemeToggle } from './components/ThemeToggle';
import { Notebook } from './components/Notebook';

const PanelButton: React.FC<{
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`px-3 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 flex-1 rounded-t-md
      ${isActive 
        ? 'bg-light-surface dark:bg-dark-surface text-light-accent dark:text-dark-accent border-b-2 border-transparent' 
        : 'bg-light-bg/50 dark:bg-dark-bg/50 text-light-secondary dark:text-dark-secondary hover:bg-light-primary/50 dark:hover:bg-dark-primary/50'
      }`}
  >
    {label}
  </button>
);

function App() {
  const [mode, setMode] = useState<Mode>(Mode.Math);
  const [theme, toggleTheme] = useTheme();
  const [activePanel, setActivePanel] = useState<ActivePanel>('History');

  const { 
    expression, 
    setExpression,
    result, 
    history, 
    variables, 
    handleButtonClick, 
    clearHistory,
    addVariable,
    recallHistory 
  } = useCalculator(mode);

  const handleFormulaSelect = (equation: string) => {
    setExpression(prev => {
        const trimmedPrev = prev.trim();
        if (!trimmedPrev) {
            return equation;
        }
        
        const lastChar = trimmedPrev.slice(-1);
        const operators = ['+', '-', '*', '/', '^', '('];

        if (operators.includes(lastChar)) {
            return prev + equation;
        } else {
            return prev + '*' + equation;
        }
    });
  };
  
  const renderActivePanel = () => {
    switch(activePanel) {
      case 'History':
        return <History history={history} clearHistory={clearHistory} onRecall={recallHistory} />;
      case 'Formulas':
        return <FormulaBook mode={mode} onFormulaSelect={handleFormulaSelect} />;
      case 'AI':
        return <AiAssistant />;
      case 'Notebook':
        return <Notebook />;
      default:
        return null;
    }
  }

  return (
    <div className="min-h-screen text-light-text dark:text-dark-text font-sans p-2 sm:p-4 flex items-start justify-center">
      <div className="w-full max-w-7xl mx-auto">
        <header className="flex justify-between items-center mb-4 sm:mb-6">
            <h1 className="text-2xl sm:text-3xl font-bold text-light-text dark:text-dark-text">AS Problem Solver</h1>
            <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        </header>
        <main className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Column: Calculator */}
          <div className="flex flex-col gap-4">
            <ModeSelector currentMode={mode} setMode={setMode} />
            <div className="bg-light-surface dark:bg-dark-surface p-2 sm:p-4 rounded-lg shadow-lg border border-light-primary dark:border-dark-primary">
                <CalculatorDisplay expression={expression} result={result} />
                <div className="mt-4">
                  <Keypad layout={KEYPAD_LAYOUTS[mode]} onButtonClick={handleButtonClick} />
                </div>
                <VariableManager variables={variables} onAddVariable={addVariable} />
            </div>
          </div>

          {/* Right Column: Dynamic Panels */}
          <div className="flex flex-col h-full min-h-[500px] md:min-h-0">
            <div className="flex bg-transparent space-x-1">
                <PanelButton label="History" isActive={activePanel === 'History'} onClick={() => setActivePanel('History')} />
                <PanelButton label="Formulas" isActive={activePanel === 'Formulas'} onClick={() => setActivePanel('Formulas')} />
                <PanelButton label="AI" isActive={activePanel === 'AI'} onClick={() => setActivePanel('AI')} />
                <PanelButton label="Notebook" isActive={activePanel === 'Notebook'} onClick={() => setActivePanel('Notebook')} />
            </div>
            <div className="flex-grow">
              {renderActivePanel()}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
import { useState, useEffect, useCallback } from 'react';
import { Mode, HistoryEntry, Variable } from '../types';

declare const math: any;

// Lazy-initialized constants to ensure math.js is loaded before creating unit objects
let PHYS_CONSTANTS_WITH_UNITS: any = null;
const getPhysConstants = () => {
    if (!PHYS_CONSTANTS_WITH_UNITS) {
        try {
            PHYS_CONSTANTS_WITH_UNITS = {
              c: math.unit('299792458 m/s'),      // Speed of light
              g: math.unit('9.80665 m/s^2'),    // Standard gravity
              h: math.unit('6.62607015e-34 J s'), // Planck constant
              G: math.unit('6.67430e-11 N m^2 / kg^2'), // Gravitational constant
            };
        } catch(e) {
            console.error("math.js library not loaded yet, cannot create physical constants with units.", e);
            // Fallback to plain numbers if math.js isn't ready
            return { c: 299792458, g: 9.80665, h: 6.62607015e-34, G: 6.67430e-11 };
        }
    }
    return PHYS_CONSTANTS_WITH_UNITS;
};


export const useCalculator = (mode: Mode) => {
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState('');
  const [history, setHistory] = useState<HistoryEntry[]>(() => {
    try {
      const savedHistory = localStorage.getItem('calc_history');
      return savedHistory ? JSON.parse(savedHistory) : [];
    } catch (e) {
      return [];
    }
  });
  const [variables, setVariables] = useState<Variable[]>(() => {
     try {
      const savedVariables = localStorage.getItem('calc_variables');
      return savedVariables ? JSON.parse(savedVariables) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('calc_history', JSON.stringify(history));
    } catch (e) {
      console.error("Failed to save history to local storage.", e);
    }
  }, [history]);
  
  useEffect(() => {
    try {
      localStorage.setItem('calc_variables', JSON.stringify(variables));
    } catch (e) {
      console.error("Failed to save variables to local storage.", e);
    }
  }, [variables]);

  const clearHistory = () => setHistory([]);

  const addVariable = (name: string, value: string) => {
    if (!name.trim() || !value.trim()) return;
    // Store value as a string to allow for units, e.g., "10 m/s"
    const newVar = { name, value };
    setVariables(prev => {
        const existing = prev.findIndex(v => v.name === name);
        if (existing !== -1) {
            const updated = [...prev];
            updated[existing] = newVar;
            return updated;
        }
        return [...prev, newVar];
    });
  };

  const evaluateExpression = useCallback(() => {
    if (!expression) return;
    try {
      const scope = {
        ...getPhysConstants(),
        ...variables.reduce((acc, v) => {
            try {
                // Evaluate the variable's value to handle both plain numbers and values with units
                acc[v.name] = math.evaluate(String(v.value));
            } catch(e) {
                console.warn(`Could not evaluate variable '${v.name}' with value '${v.value}'`, e);
            }
            return acc;
        }, {} as Record<string, any>)
      };
      
      const evalResult = math.evaluate(expression, scope);
      // Use math.format for robust string conversion of numbers, BigNumbers, and units
      const formattedResult = math.format(evalResult, { precision: 10 });
      setResult(formattedResult);

      const newHistoryEntry: HistoryEntry = {
        id: new Date().toISOString(),
        mode,
        expression,
        result: formattedResult,
        timestamp: new Date().toLocaleString(),
      };
      setHistory(prev => [newHistoryEntry, ...prev]);

    } catch (error) {
      if (error instanceof Error) {
        // Provide specific error messages from math.js for better user feedback
        const cleanMessage = error.message.replace(/\(near.*\)/, '').trim();
        setResult(`Error: ${cleanMessage}`);
      } else {
        setResult('Error: An unknown error occurred');
      }
    }
  }, [expression, mode, variables]);

  const handleButtonClick = (value: string, type: string) => {
    if (type === 'action') {
      switch (value) {
        case 'clear':
          setExpression('');
          setResult('');
          break;
        case 'delete':
          setExpression(prev => prev.slice(0, -1));
          break;
        case 'equals':
          evaluateExpression();
          break;
      }
    } else {
      setExpression(prev => prev + value);
    }
  };
  
  const recallHistory = (entry: HistoryEntry) => {
      setExpression(entry.expression);
      setResult(entry.result);
  };

  return {
    expression,
    setExpression,
    result,
    history,
    variables,
    handleButtonClick,
    clearHistory,
    addVariable,
    recallHistory
  };
};
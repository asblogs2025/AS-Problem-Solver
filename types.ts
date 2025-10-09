export enum Mode {
  Math = 'Math',
  Physics = 'Physics',
  Statistics = 'Statistics',
  Scientific = 'Scientific',
}

export type ActivePanel = 'History' | 'Formulas' | 'AI' | 'Notebook';

export interface ButtonConfig {
  label: string;
  value: string;
  type: 'number' | 'operator' | 'function' | 'action';
  className?: string;
}

export type Layouts = {
  [key in Mode]: ButtonConfig[][];
};

export interface HistoryEntry {
  id: string;
  mode: Mode;
  expression: string;
  result: string;
  timestamp: string;
}

export interface Variable {
  name: string;
  value: number | string;
}

export interface Formula {
  id?: string;
  mode?: Mode;
  name: string;
  equation: string;
  description: string;
}
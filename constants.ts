import { Layouts, Mode } from './types';

export const KEYPAD_LAYOUTS: Layouts = {
  [Mode.Math]: [
    [{ label: '(', value: '(', type: 'function' }, { label: ')', value: ')', type: 'function' }, { label: 'π', value: 'pi', type: 'number' }, { label: 'e', value: 'e', type: 'number' }],
    [{ label: 'sin', value: 'sin(', type: 'function' }, { label: 'cos', value: 'cos(', type: 'function' }, { label: 'tan', value: 'tan(', type: 'function' }, { label: '^', value: '^', type: 'operator' }],
    [{ label: '7', value: '7', type: 'number' }, { label: '8', value: '8', type: 'number' }, { label: '9', value: '9', type: 'number' }, { label: '÷', value: '/', type: 'operator' }],
    [{ label: '4', value: '4', type: 'number' }, { label: '5', value: '5', type: 'number' }, { label: '6', value: '6', type: 'number' }, { label: '×', value: '*', type: 'operator' }],
    [{ label: '1', value: '1', type: 'number' }, { label: '2', value: '2', type: 'number' }, { label: '3', value: '3', type: 'number' }, { label: '−', value: '-', type: 'operator' }],
    [{ label: '0', value: '0', type: 'number' }, { label: '.', value: '.', type: 'number' }, { label: '√', value: 'sqrt(', type: 'function' }, { label: '+', value: '+', type: 'operator' }],
  ],
  [Mode.Physics]: [
    [{ label: 'c', value: 'c', type: 'number' }, { label: 'g', value: 'g', type: 'number' }, { label: 'h', value: 'h', type: 'number' }, { label: 'G', value: 'G', type: 'number' }],
    [{ label: 'F=ma', value: 'F=m*a', type: 'function' }, { label: 'E=mc²', value: 'E=m*c^2', type: 'function' }, { label: 'KE=½mv²', value: 'KE=0.5*m*v^2', type: 'function' }, { label: '^', value: '^', type: 'operator' }],
    [{ label: '7', value: '7', type: 'number' }, { label: '8', value: '8', type: 'number' }, { label: '9', value: '9', type: 'number' }, { label: '÷', value: '/', type: 'operator' }],
    [{ label: '4', value: '4', type: 'number' }, { label: '5', value: '5', type: 'number' }, { label: '6', value: '6', type: 'number' }, { label: '×', value: '*', type: 'operator' }],
    [{ label: '1', value: '1', type: 'number' }, { label: '2', value: '2', type: 'number' }, { label: '3', value: '3', type: 'number' }, { label: '−', value: '-', type: 'operator' }],
    [{ label: '0', value: '0', type: 'number' }, { label: '.', value: '.', type: 'number' }, { label: '√', value: 'sqrt(', type: 'function' }, { label: '+', value: '+', type: 'operator' }],
  ],
  [Mode.Statistics]: [
    [{ label: 'mean', value: 'mean(', type: 'function' }, { label: 'median', value: 'median(', type: 'function' }, { label: 'std', value: 'std(', type: 'function' }, { label: 'var', value: 'variance(', type: 'function' }],
    [{ label: '(', value: '(', type: 'function' }, { label: ')', value: ')', type: 'function' }, { label: ',', value: ',', type: 'operator' }, { label: '^', value: '^', type: 'operator' }],
    [{ label: '7', value: '7', type: 'number' }, { label: '8', value: '8', type: 'number' }, { label: '9', value: '9', type: 'number' }, { label: '÷', value: '/', type: 'operator' }],
    [{ label: '4', value: '4', type: 'number' }, { label: '5', value: '5', type: 'number' }, { label: '6', value: '6', type: 'number' }, { label: '×', value: '*', type: 'operator' }],
    [{ label: '1', value: '1', type: 'number' }, { label: '2', value: '2', type: 'number' }, { label: '3', value: '3', type: 'number' }, { label: '−', value: '-', type: 'operator' }],
    [{ label: '0', value: '0', type: 'number' }, { label: '.', value: '.', type: 'number' }, { label: 'DEL', value: 'delete', type: 'action' }, { label: '+', value: '+', type: 'operator' }],
  ],
  [Mode.Scientific]: [
    [{ label: 'sin', value: 'sin(', type: 'function' }, { label: 'cos', value: 'cos(', type: 'function' }, { label: 'tan', value: 'tan(', type: 'function' }, { label: '!', value: '!', type: 'operator' }],
    [{ label: 'log', value: 'log10(', type: 'function' }, { label: 'ln', value: 'log(', type: 'function' }, { label: 'eˣ', value: 'exp(', type: 'function' }, { label: 'xʸ', value: '^', type: 'operator' }],
    [{ label: '7', value: '7', type: 'number' }, { label: '8', value: '8', type: 'number' }, { label: '9', value: '9', type: 'number' }, { label: '÷', value: '/', type: 'operator' }],
    [{ label: '4', value: '4', type: 'number' }, { label: '5', value: '5', type: 'number' }, { label: '6', value: '6', type: 'number' }, { label: '×', value: '*', type: 'operator' }],
    [{ label: '1', value: '1', type: 'number' }, { label: '2', value: '2', type: 'number' }, { label: '3', value: '3', type: 'number' }, { label: '−', value: '-', type: 'operator' }],
    [{ label: '0', value: '0', type: 'number' }, { label: '.', value: '.', type: 'number' }, { label: '√', value: 'sqrt(', type: 'function' }, { label: '+', value: '+', type: 'operator' }],
  ]
};
import type { Priority } from '../types';

interface PriorityInfo {
  text: string;
  className: string;
}

export function priorityLabel(p: Priority): PriorityInfo {
  switch (p) {
    case 'high':
      return { text: '高优先', className: 'priHigh' };
    case 'medium':
      return { text: '中优先', className: 'priMedium' };
    case 'low':
      return { text: '低优先', className: 'priLow' };
  }
}

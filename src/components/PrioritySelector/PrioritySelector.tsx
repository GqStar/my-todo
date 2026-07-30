import { useTodo } from '../../context/TodoContext';
import type { Priority } from '../../types';
import styles from './PrioritySelector.module.css';

const PRIORITIES: { value: Priority; label: string; selClass: string }[] = [
  { value: 'high', label: '高', selClass: 'high' },
  { value: 'medium', label: '中', selClass: 'medium' },
  { value: 'low', label: '低', selClass: 'low' },
];

export function PrioritySelector() {
  const { state, dispatch } = useTodo();

  return (
    <div className={styles.card}>
      <span className={styles.label}>优先级</span>
      <div className={styles.group}>
        {PRIORITIES.map((p) => {
          const isSelected = state.selectedPriority === p.value;
          return (
            <button
              key={p.value}
              className={`${styles.btn} ${isSelected ? `${styles.selected} ${styles[p.selClass]}` : ''}`}
              onClick={() => dispatch({ type: 'SET_PRIORITY', priority: p.value })}
            >
              {p.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

import { useTodo } from '../../context/TodoContext';
import type { FilterType } from '../../types';
import styles from './FilterTabs.module.css';

const FILTERS: { value: FilterType; label: string }[] = [
  { value: 'all', label: '全部' },
  { value: 'active', label: '进行中' },
  { value: 'completed', label: '已完成' },
];

export function FilterTabs() {
  const { state, dispatch } = useTodo();

  return (
    <div className={styles.card}>
      <nav className={styles.filters}>
        {FILTERS.map((f) => (
          <button
            key={f.value}
            className={`${styles.btn} ${state.filter === f.value ? styles.active : ''}`}
            onClick={() => dispatch({ type: 'SET_FILTER', filter: f.value })}
          >
            {f.label}
          </button>
        ))}
      </nav>
    </div>
  );
}

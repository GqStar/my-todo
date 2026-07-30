import { useTodo } from '../../context/TodoContext';
import styles from './Footer.module.css';

export function Footer() {
  const { state, dispatch } = useTodo();
  const { tasks } = state;

  const activeCount = tasks.filter((t) => !t.completed).length;
  const hasCompleted = tasks.some((t) => t.completed);

  return (
    <footer className={styles.footer}>
      <span className={styles.counter}>
        {activeCount === 0 ? '全部完成 🎉' : `${activeCount} 项待办`}
      </span>
      {hasCompleted && (
        <button
          className={styles.btnClear}
          onClick={() => dispatch({ type: 'CLEAR_COMPLETED' })}
        >
          清除已完成
        </button>
      )}
    </footer>
  );
}

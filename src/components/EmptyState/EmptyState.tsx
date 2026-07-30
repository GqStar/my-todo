import type { FilterType } from '../../types';
import styles from './EmptyState.module.css';

interface EmptyStateProps {
  type: 'empty' | 'no-results';
  filter: FilterType;
}

export function EmptyState({ type, filter }: EmptyStateProps) {
  const icon = type === 'empty'
    ? '☐'
    : filter === 'completed'
      ? '○'
      : '✓';

  const message = type === 'empty'
    ? '还没有任务\n在上方添加一个吧'
    : filter === 'completed'
      ? '还没有已完成的任务'
      : '所有任务已完成';

  return (
    <div className={styles.emptyState}>
      <span className={styles.icon}>{icon}</span>
      {message.split('\n').map((line, i) => (
        <p key={i}>{line}</p>
      ))}
    </div>
  );
}

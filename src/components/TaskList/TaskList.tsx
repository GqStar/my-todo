import { useMemo } from 'react';
import { useTodo } from '../../context/TodoContext';
import { TaskItem } from '../TaskItem/TaskItem';
import { EmptyState } from '../EmptyState/EmptyState';
import styles from './TaskList.module.css';

export function TaskList() {
  const { state } = useTodo();
  const { tasks, filter } = state;

  const filteredTasks = useMemo(() => {
    switch (filter) {
      case 'active':
        return tasks.filter((t) => !t.completed);
      case 'completed':
        return tasks.filter((t) => t.completed);
      default:
        return tasks;
    }
  }, [tasks, filter]);

  // Empty state: no tasks at all
  if (tasks.length === 0) {
    return (
      <div className={styles.card}>
        <EmptyState type="empty" filter={filter} />
      </div>
    );
  }

  // Empty state: all filtered out
  if (filteredTasks.length === 0) {
    return (
      <div className={styles.card}>
        <EmptyState type="no-results" filter={filter} />
      </div>
    );
  }

  return (
    <div className={styles.card}>
      <ul className={styles.list}>
        {filteredTasks.map((task) => (
          <TaskItem key={task.id} task={task} />
        ))}
      </ul>
    </div>
  );
}

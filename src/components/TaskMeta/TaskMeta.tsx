import type { Priority } from '../../types';
import { priorityLabel } from '../../utils/priorityLabel';
import { formatDate } from '../../utils/formatDate';
import styles from './TaskMeta.module.css';

interface TaskMetaProps {
  priority: Priority;
  createdAt: string;
}

export function TaskMeta({ priority, createdAt }: TaskMetaProps) {
  const pri = priorityLabel(priority);
  return (
    <div className={styles.meta}>
      <span className={`${styles.priority} ${styles[pri.className]}`}>
        {pri.text}
      </span>
      <span className={styles.date}>{formatDate(createdAt)}</span>
    </div>
  );
}

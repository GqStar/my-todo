import { useState, useCallback } from 'react';
import type { Task } from '../../types';
import { useTodo } from '../../context/TodoContext';
import { escapeHtml } from '../../utils/escapeHtml';
import { StampButton } from '../StampButton/StampButton';
import { DeleteButton } from '../DeleteButton/DeleteButton';
import { TaskMeta } from '../TaskMeta/TaskMeta';
import styles from './TaskItem.module.css';

const DELETE_ANIMATION_MS = 300;

interface TaskItemProps {
  task: Task;
}

export function TaskItem({ task }: TaskItemProps) {
  const { dispatch } = useTodo();
  const [isRemoving, setIsRemoving] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleToggle = useCallback(() => {
    dispatch({ type: 'TOGGLE_TASK', id: task.id });
  }, [dispatch, task.id]);

  const handleDelete = useCallback(() => {
    setIsRemoving(true);
    setTimeout(() => {
      dispatch({ type: 'DELETE_TASK', id: task.id });
    }, DELETE_ANIMATION_MS);
  }, [dispatch, task.id]);

  return (
    <li
      className={`${styles.taskItem} ${task.completed ? styles.completed : ''} ${isRemoving ? styles.removing : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <StampButton completed={task.completed} onToggle={handleToggle} />
      <div className={styles.content}>
        <span
          className={styles.text}
          dangerouslySetInnerHTML={{ __html: escapeHtml(task.text) }}
        />
        <TaskMeta priority={task.priority} createdAt={task.createdAt} />
      </div>
      <DeleteButton onClick={handleDelete} visible={isHovered} />
    </li>
  );
}

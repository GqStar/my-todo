import styles from './StampButton.module.css';

interface StampButtonProps {
  completed: boolean;
  onToggle: () => void;
}

export function StampButton({ completed, onToggle }: StampButtonProps) {
  return (
    <button
      className={`${styles.stamp} ${completed ? styles.completed : ''}`}
      onClick={onToggle}
      aria-label={completed ? '取消完成' : '标记完成'}
    />
  );
}

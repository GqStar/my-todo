import styles from './DeleteButton.module.css';

interface DeleteButtonProps {
  onClick: () => void;
  visible: boolean;
}

export function DeleteButton({ onClick, visible }: DeleteButtonProps) {
  return (
    <button
      className={`${styles.btnDelete} ${visible ? styles.visible : ''}`}
      onClick={onClick}
      aria-label="删除"
    >
      ×
    </button>
  );
}

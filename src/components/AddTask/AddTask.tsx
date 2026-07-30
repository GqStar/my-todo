import { useState, useCallback, useRef } from 'react';
import { useTodo } from '../../context/TodoContext';
import styles from './AddTask.module.css';

export function AddTask() {
  const { dispatch } = useTodo();
  const [text, setText] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const submit = useCallback(() => {
    const trimmed = text.trim();
    if (!trimmed) return;
    dispatch({ type: 'ADD_TASK', text: trimmed });
    setText('');
    inputRef.current?.focus();
  }, [text, dispatch]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter') submit();
    },
    [submit]
  );

  return (
    <div className={styles.card}>
      <div className={styles.row}>
        <input
          ref={inputRef}
          className={styles.input}
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="添加新任务…"
          autoComplete="off"
          maxLength={200}
        />
        <button className={styles.btn} onClick={submit} aria-label="添加任务">
          ＋
        </button>
      </div>
    </div>
  );
}

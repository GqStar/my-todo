import styles from './Header.module.css';

export function Header() {
  return (
    <header className={styles.header}>
      <h1 className={styles.h1}>待办</h1>
      <p className={styles.sub}>Bullet Journal</p>
    </header>
  );
}

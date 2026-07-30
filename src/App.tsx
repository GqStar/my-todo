import { Header } from './components/Header/Header';
import { PrioritySelector } from './components/PrioritySelector/PrioritySelector';
import { AddTask } from './components/AddTask/AddTask';
import { FilterTabs } from './components/FilterTabs/FilterTabs';
import { TaskList } from './components/TaskList/TaskList';
import { Footer } from './components/Footer/Footer';
import styles from './App.module.css';

export default function App() {
  return (
    <div className={styles.app}>
      <Header />
      <PrioritySelector />
      <AddTask />
      <FilterTabs />
      <TaskList />
      <Footer />
    </div>
  );
}

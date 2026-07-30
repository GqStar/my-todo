import { createContext, useContext, useEffect, useReducer, type ReactNode } from 'react';
import type { Task, Priority, FilterType } from '../types';

// ── State ──
interface TodoState {
  tasks: Task[];
  filter: FilterType;
  selectedPriority: Priority;
}

const STORAGE_KEY = 'muji-todo-tasks';

function loadTasks(): Task[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Task[]) : [];
  } catch {
    return [];
  }
}

function persistTasks(tasks: Task[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // localStorage full or unavailable — silently ignore
  }
}

const initialState: TodoState = {
  tasks: loadTasks(),
  filter: 'all',
  selectedPriority: 'medium',
};

// ── Actions ──
type TodoAction =
  | { type: 'ADD_TASK'; text: string }
  | { type: 'TOGGLE_TASK'; id: number }
  | { type: 'DELETE_TASK'; id: number }
  | { type: 'CLEAR_COMPLETED' }
  | { type: 'SET_FILTER'; filter: FilterType }
  | { type: 'SET_PRIORITY'; priority: Priority };

// ── Reducer ──
function todoReducer(state: TodoState, action: TodoAction): TodoState {
  switch (action.type) {
    case 'ADD_TASK': {
      const trimmed = action.text.trim();
      if (!trimmed) return state;
      const newTask: Task = {
        id: Date.now(),
        text: trimmed,
        completed: false,
        priority: state.selectedPriority,
        createdAt: new Date().toISOString(),
      };
      return { ...state, tasks: [newTask, ...state.tasks] };
    }
    case 'TOGGLE_TASK':
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.id ? { ...t, completed: !t.completed } : t
        ),
      };
    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter((t) => t.id !== action.id),
      };
    case 'CLEAR_COMPLETED':
      return {
        ...state,
        tasks: state.tasks.filter((t) => !t.completed),
      };
    case 'SET_FILTER':
      return { ...state, filter: action.filter };
    case 'SET_PRIORITY':
      return { ...state, selectedPriority: action.priority };
    default:
      return state;
  }
}

// ── Context ──
interface TodoContextValue {
  state: TodoState;
  dispatch: React.Dispatch<TodoAction>;
}

const TodoContext = createContext<TodoContextValue | undefined>(undefined);

export function TodoProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(todoReducer, initialState);

  // Persist tasks to localStorage whenever they change
  useEffect(() => {
    persistTasks(state.tasks);
  }, [state.tasks]);

  return (
    <TodoContext.Provider value={{ state, dispatch }}>
      {children}
    </TodoContext.Provider>
  );
}

// ── Hook ──
export function useTodo(): TodoContextValue {
  const ctx = useContext(TodoContext);
  if (!ctx) {
    throw new Error('useTodo must be used within a TodoProvider');
  }
  return ctx;
}

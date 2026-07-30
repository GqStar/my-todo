export type Priority = 'high' | 'medium' | 'low';
export type FilterType = 'all' | 'active' | 'completed';

export interface Task {
  id: number;
  text: string;
  completed: boolean;
  priority: Priority;
  createdAt: string; // ISO 8601
}

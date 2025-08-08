export type TaskCategory = 'todo' | 'in-progress' | 'review' | 'completed';

export interface Task {
  id: string;
  title: string;
  category: TaskCategory;
  startDate: Date;
  endDate: Date;
  createdAt: Date;
}

export interface TaskFilters {
  categories: TaskCategory[];
  timeRange: '1-week' | '2-weeks' | '3-weeks' | null;
  search: string;
}
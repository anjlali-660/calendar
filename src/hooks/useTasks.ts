import { useState, useCallback, useMemo } from 'react';
import { Task, TaskCategory, TaskFilters } from '@/types/task';
import { addDays, isWithinInterval, startOfToday } from 'date-fns';

const STORAGE_KEY = 'task-planner-tasks';

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        return parsed.map((task: any) => ({
          ...task,
          startDate: new Date(task.startDate),
          endDate: new Date(task.endDate),
          createdAt: new Date(task.createdAt)
        }));
      } catch {
        return [];
      }
    }
    return [];
  });

  const [filters, setFilters] = useState<TaskFilters>({
    categories: [],
    timeRange: null,
    search: ''
  });

  const saveTasks = useCallback((newTasks: Task[]) => {
    setTasks(newTasks);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newTasks));
  }, []);

  const addTask = useCallback((task: Omit<Task, 'id' | 'createdAt'>) => {
    const newTask: Task = {
      ...task,
      id: crypto.randomUUID(),
      createdAt: new Date()
    };
    const newTasks = [...tasks, newTask];
    saveTasks(newTasks);
  }, [tasks, saveTasks]);

  const updateTask = useCallback((taskId: string, updates: Partial<Task>) => {
    const newTasks = tasks.map(task => 
      task.id === taskId ? { ...task, ...updates } : task
    );
    saveTasks(newTasks);
  }, [tasks, saveTasks]);

  const deleteTask = useCallback((taskId: string) => {
    const newTasks = tasks.filter(task => task.id !== taskId);
    saveTasks(newTasks);
  }, [tasks, saveTasks]);

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      // Category filter
      if (filters.categories.length > 0 && !filters.categories.includes(task.category)) {
        return false;
      }

      // Search filter
      if (filters.search && !task.title.toLowerCase().includes(filters.search.toLowerCase())) {
        return false;
      }

      // Time range filter
      if (filters.timeRange) {
        const today = startOfToday();
        const days = filters.timeRange === '1-week' ? 7 : filters.timeRange === '2-weeks' ? 14 : 21;
        const endRange = addDays(today, days);
        
        if (!isWithinInterval(task.startDate, { start: today, end: endRange })) {
          return false;
        }
      }

      return true;
    });
  }, [tasks, filters]);

  return {
    tasks: filteredTasks,
    allTasks: tasks,
    filters,
    setFilters,
    addTask,
    updateTask,
    deleteTask
  };
}
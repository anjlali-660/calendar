import { useState } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, startOfWeek, endOfWeek } from 'date-fns';
import { Task, TaskCategory } from '@/types/task';
import { TaskModal } from './TaskModal';
import { DroppableDay } from './DroppableDay';

interface CalendarGridProps {
  currentDate: Date;
  tasks: Task[];
  onAddTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  onUpdateTask: (taskId: string, updates: Partial<Task>) => void;
  onDeleteTask: (taskId: string) => void;
}

export function CalendarGrid({ currentDate, tasks, onAddTask, onUpdateTask, onDeleteTask }: CalendarGridProps) {
  const [selectedDates, setSelectedDates] = useState<Date[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);
  
  const calendarDays = eachDayOfInterval({
    start: calendarStart,
    end: calendarEnd
  });

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const getTasksForDate = (date: Date) => {
    return tasks.filter(task => {
      const taskStart = new Date(task.startDate);
      const taskEnd = new Date(task.endDate);
      const checkDate = new Date(date);
      
      // Reset time parts for accurate comparison
      taskStart.setHours(0, 0, 0, 0);
      taskEnd.setHours(23, 59, 59, 999);
      checkDate.setHours(12, 0, 0, 0);
      
      return checkDate >= taskStart && checkDate <= taskEnd;
    });
  };

  const handleMouseDown = (date: Date) => {
    setIsDragging(true);
    setSelectedDates([date]);
  };

  const handleMouseEnter = (date: Date) => {
    if (isDragging && selectedDates.length > 0) {
      const firstDate = selectedDates[0];
      const startDate = date < firstDate ? date : firstDate;
      const endDate = date > firstDate ? date : firstDate;
      
      const dateRange = eachDayOfInterval({ start: startDate, end: endDate });
      setSelectedDates(dateRange);
    }
  };

  const handleMouseUp = () => {
    if (isDragging && selectedDates.length > 0) {
      setIsDragging(false);
      setIsModalOpen(true);
    }
  };

  const handleSaveTask = (title: string, category: TaskCategory) => {
    if (selectedDates.length > 0) {
      const sortedDates = [...selectedDates].sort((a, b) => a.getTime() - b.getTime());
      onAddTask({
        title,
        category,
        startDate: sortedDates[0],
        endDate: sortedDates[sortedDates.length - 1]
      });
    }
    setSelectedDates([]);
    setIsModalOpen(false);
  };

  const handleCloseModal = () => {
    setSelectedDates([]);
    setIsModalOpen(false);
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      {/* Calendar Header */}
      <div className="grid grid-cols-7 border-b border-border">
        {weekDays.map(day => (
          <div key={day} className="p-3 text-center font-medium text-muted-foreground border-r border-border last:border-r-0">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div 
        className="grid grid-cols-7 min-h-[600px]"
        onMouseLeave={() => setIsDragging(false)}
      >
        {calendarDays.map((date) => {
          const dayTasks = getTasksForDate(date);
          const isSelected = selectedDates.some(d => d.getTime() === date.getTime());
          
          return (
            <DroppableDay
              key={date.toISOString()}
              date={date}
              currentDate={currentDate}
              tasks={dayTasks}
              onUpdateTask={onUpdateTask}
              onDeleteTask={onDeleteTask}
              onMouseDown={handleMouseDown}
              onMouseEnter={handleMouseEnter}
              onMouseUp={handleMouseUp}
              isSelected={isSelected}
            />
          );
        })}
      </div>

      <TaskModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveTask}
      />
    </div>
  );
}
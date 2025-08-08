import { useDroppable } from '@dnd-kit/core';
import { format, isSameMonth, isToday } from 'date-fns';
import { Task } from '@/types/task';
import { DraggableTaskBar } from './DraggableTaskBar';
import { cn } from '@/lib/utils';

interface DroppableDayProps {
  date: Date;
  currentDate: Date;
  tasks: Task[];
  onUpdateTask: (taskId: string, updates: Partial<Task>) => void;
  onDeleteTask: (taskId: string) => void;
  onMouseDown: (date: Date) => void;
  onMouseEnter: (date: Date) => void;
  onMouseUp: () => void;
  isSelected: boolean;
}

export function DroppableDay({
  date,
  currentDate,
  tasks,
  onUpdateTask,
  onDeleteTask,
  onMouseDown,
  onMouseEnter,
  onMouseUp,
  isSelected
}: DroppableDayProps) {
  const { isOver, setNodeRef } = useDroppable({
    id: `day-${date.toISOString()}`,
    data: {
      date: date
    }
  });

  const isCurrentMonth = isSameMonth(date, currentDate);
  const isTodayDate = isToday(date);

  return (
    <div
      ref={setNodeRef}
      className={cn(
        "border-r border-b border-border last:border-r-0 p-2 min-h-[120px] relative cursor-pointer select-none transition-all duration-200",
        !isCurrentMonth && "bg-muted/30 text-muted-foreground",
        isSelected && "bg-primary/10 ring-2 ring-primary/20",
        isTodayDate && "bg-primary/5",
        isOver && "bg-primary/20 ring-2 ring-primary/40 animate-pulse-ring"
      )}
      onMouseDown={() => onMouseDown(date)}
      onMouseEnter={() => onMouseEnter(date)}
      onMouseUp={onMouseUp}
    >
      <div className={cn(
        "text-sm font-medium mb-1",
        isTodayDate && "bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center"
      )}>
        {format(date, 'd')}
      </div>
      
      <div className="space-y-1">
        {tasks.map(task => (
          <DraggableTaskBar
            key={task.id}
            task={task}
            onUpdate={onUpdateTask}
            onDelete={onDeleteTask}
          />
        ))}
      </div>

      {/* Drop indicator */}
      {isOver && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="w-full h-full border-2 border-primary border-dashed rounded-md bg-primary/10" />
        </div>
      )}
    </div>
  );
}
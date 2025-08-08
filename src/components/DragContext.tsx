import React, { createContext, useContext } from 'react';
import { DndContext, DragOverlay, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { Task } from '@/types/task';

interface DragContextType {
  activeTask: Task | null;
}

const DragContextProvider = createContext<DragContextType>({
  activeTask: null
});

interface DragProviderProps {
  children: React.ReactNode;
  onTaskMove: (taskId: string, newStartDate: Date, newEndDate: Date) => void;
  onTaskResize: (taskId: string, newStartDate: Date, newEndDate: Date) => void;
}

export function DragProvider({ children, onTaskMove, onTaskResize }: DragProviderProps) {
  const [activeTask, setActiveTask] = React.useState<Task | null>(null);
  
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragStart = (event: any) => {
    const { active } = event;
    const task = active.data.current?.task;
    if (task) {
      setActiveTask(task);
    }
  };

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    
    if (!over || !active.data.current) {
      setActiveTask(null);
      return;
    }

    const task = active.data.current.task;
    const targetDate = over.data.current?.date;
    const dragType = active.data.current.dragType;

    if (task && targetDate) {
      if (dragType === 'move') {
        // Calculate task duration in days
        const durationMs = new Date(task.endDate).getTime() - new Date(task.startDate).getTime();
        const durationDays = Math.floor(durationMs / (1000 * 60 * 60 * 24));
        
        const newStartDate = new Date(targetDate);
        const newEndDate = new Date(targetDate);
        newEndDate.setDate(newEndDate.getDate() + durationDays);
        
        onTaskMove(task.id, newStartDate, newEndDate);
      } else if (dragType === 'resize-start') {
        onTaskResize(task.id, new Date(targetDate), new Date(task.endDate));
      } else if (dragType === 'resize-end') {
        onTaskResize(task.id, new Date(task.startDate), new Date(targetDate));
      }
    }
    
    setActiveTask(null);
  };

  return (
    <DragContextProvider.Provider value={{ activeTask }}>
      <DndContext
        sensors={sensors}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        {children}
        <DragOverlay>
          {activeTask ? (
            <div className="bg-primary text-primary-foreground rounded px-2 py-1 text-xs font-medium shadow-lg opacity-80">
              {activeTask.title}
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
    </DragContextProvider.Provider>
  );
}

export const useDragContext = () => useContext(DragContextProvider);
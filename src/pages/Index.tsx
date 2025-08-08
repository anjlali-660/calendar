import { useState } from 'react';
import { addMonths, subMonths, startOfToday } from 'date-fns';
import { CalendarHeader } from '@/components/CalendarHeader';
import { CalendarGrid } from '@/components/CalendarGrid';
import { FilterPanel } from '@/components/FilterPanel';
import { TaskModal } from '@/components/TaskModal';
import { DragProvider } from '@/components/DragContext';
import { useTasks } from '@/hooks/useTasks';

const Index = () => {
  const [currentDate, setCurrentDate] = useState(startOfToday());
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const { tasks, filters, setFilters, addTask, updateTask, deleteTask } = useTasks();

  const handlePreviousMonth = () => {
    setCurrentDate(subMonths(currentDate, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(addMonths(currentDate, 1));
  };

  const handleToday = () => {
    setCurrentDate(startOfToday());
  };

  const handleCreateTask = () => {
    setIsCreateModalOpen(true);
  };

  const handleSaveQuickTask = (title: string, category: any) => {
    addTask({
      title,
      category,
      startDate: currentDate,
      endDate: currentDate
    });
    setIsCreateModalOpen(false);
  };

  const handleTaskMove = (taskId: string, newStartDate: Date, newEndDate: Date) => {
    updateTask(taskId, { startDate: newStartDate, endDate: newEndDate });
  };

  const handleTaskResize = (taskId: string, newStartDate: Date, newEndDate: Date) => {
    // Ensure dates are valid and start <= end
    if (newStartDate <= newEndDate) {
      updateTask(taskId, { startDate: newStartDate, endDate: newEndDate });
    }
  };

  return (
    <DragProvider onTaskMove={handleTaskMove} onTaskResize={handleTaskResize}>
      <div className="min-h-screen bg-background">
        <div className="container mx-auto p-6 max-w-7xl">
          <CalendarHeader
            currentDate={currentDate}
            onPreviousMonth={handlePreviousMonth}
            onNextMonth={handleNextMonth}
            onToday={handleToday}
            onCreateTask={handleCreateTask}
          />
          
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-1">
              <FilterPanel 
                filters={filters}
                onFiltersChange={setFilters}
              />
            </div>
            
            <div className="lg:col-span-3">
              <CalendarGrid
                currentDate={currentDate}
                tasks={tasks}
                onAddTask={addTask}
                onUpdateTask={updateTask}
                onDeleteTask={deleteTask}
              />
            </div>
          </div>

          <TaskModal
            isOpen={isCreateModalOpen}
            onClose={() => setIsCreateModalOpen(false)}
            onSave={handleSaveQuickTask}
          />
        </div>
      </div>
    </DragProvider>
  );
};

export default Index;

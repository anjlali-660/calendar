import { useState } from 'react';
import { useDraggable } from '@dnd-kit/core';
import { Task, TaskCategory } from '@/types/task';
import { cn } from '@/lib/utils';
import { MoreHorizontal, Edit, Trash2, GripVertical } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';

interface DraggableTaskBarProps {
  task: Task;
  onUpdate: (taskId: string, updates: Partial<Task>) => void;
  onDelete: (taskId: string) => void;
  className?: string;
}

export function DraggableTaskBar({ task, onUpdate, onDelete, className }: DraggableTaskBarProps) {
  const [isHovered, setIsHovered] = useState(false);

  // Main draggable for moving the entire task
  const {
    attributes: moveAttributes,
    listeners: moveListeners,
    setNodeRef: setMoveRef,
    isDragging: isMoving,
  } = useDraggable({
    id: `task-move-${task.id}`,
    data: {
      task,
      dragType: 'move'
    }
  });

  // Draggable for resizing from start
  const {
    attributes: resizeStartAttributes,
    listeners: resizeStartListeners,
    setNodeRef: setResizeStartRef,
    isDragging: isResizingStart,
  } = useDraggable({
    id: `task-resize-start-${task.id}`,
    data: {
      task,
      dragType: 'resize-start'
    }
  });

  // Draggable for resizing from end
  const {
    attributes: resizeEndAttributes,
    listeners: resizeEndListeners,
    setNodeRef: setResizeEndRef,
    isDragging: isResizingEnd,
  } = useDraggable({
    id: `task-resize-end-${task.id}`,
    data: {
      task,
      dragType: 'resize-end'
    }
  });

  const handleEdit = () => {
    const newTitle = prompt('Edit task title:', task.title);
    if (newTitle && newTitle.trim() !== task.title) {
      onUpdate(task.id, { title: newTitle.trim() });
    }
  };

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this task?')) {
      onDelete(task.id);
    }
  };

  const getCategoryColor = (category: TaskCategory) => {
    switch (category) {
      case 'todo': return 'bg-todo text-todo-foreground';
      case 'in-progress': return 'bg-in-progress text-in-progress-foreground';
      case 'review': return 'bg-review text-review-foreground';
      case 'completed': return 'bg-completed text-completed-foreground';
      default: return 'bg-primary text-primary-foreground';
    }
  };

  const isDragging = isMoving || isResizingStart || isResizingEnd;

  return (
    <div
      ref={setMoveRef}
      className={cn(
        "relative group rounded text-xs font-medium transition-all duration-200 flex items-center",
        "hover:shadow-sm cursor-move select-none",
        getCategoryColor(task.category),
        isDragging && "opacity-50 scale-105 z-50",
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      title={task.title}
      {...moveAttributes}
      {...moveListeners}
    >
      {/* Resize handle - Start */}
      <div
        ref={setResizeStartRef}
        className={cn(
          "absolute left-0 top-0 w-2 h-full cursor-ew-resize opacity-0 group-hover:opacity-100 transition-opacity",
          "hover:bg-white/20 rounded-l flex items-center justify-center",
          isResizingStart && "opacity-100 bg-white/30"
        )}
        {...resizeStartAttributes}
        {...resizeStartListeners}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-1 h-4 bg-white/60 rounded-full" />
      </div>

      {/* Task content */}
      <div className="flex-1 px-3 py-1 truncate flex items-center gap-1">
        <GripVertical className="h-3 w-3 opacity-60" />
        <span className="truncate">{task.title}</span>
      </div>
      
      {/* Menu button */}
      {isHovered && !isDragging && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="absolute right-8 top-0 h-full w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/20"
              onClick={(e) => e.stopPropagation()}
            >
              <MoreHorizontal className="h-3 w-3" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-32">
            <DropdownMenuItem onClick={handleEdit} className="text-xs">
              <Edit className="h-3 w-3 mr-2" />
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem 
              onClick={handleDelete} 
              className="text-xs text-destructive focus:text-destructive"
            >
              <Trash2 className="h-3 w-3 mr-2" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )}

      {/* Resize handle - End */}
      <div
        ref={setResizeEndRef}
        className={cn(
          "absolute right-0 top-0 w-2 h-full cursor-ew-resize opacity-0 group-hover:opacity-100 transition-opacity",
          "hover:bg-white/20 rounded-r flex items-center justify-center",
          isResizingEnd && "opacity-100 bg-white/30"
        )}
        {...resizeEndAttributes}
        {...resizeEndListeners}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-1 h-4 bg-white/60 rounded-full" />
      </div>
    </div>
  );
}
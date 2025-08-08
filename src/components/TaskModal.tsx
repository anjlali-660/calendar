import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { TaskCategory } from '@/types/task';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (title: string, category: TaskCategory) => void;
  title?: string;
  category?: TaskCategory;
}

export function TaskModal({ isOpen, onClose, onSave, title = '', category = 'todo' }: TaskModalProps) {
  const [taskTitle, setTaskTitle] = useState(title);
  const [taskCategory, setTaskCategory] = useState<TaskCategory>(category);

  const handleSave = () => {
    if (taskTitle.trim()) {
      onSave(taskTitle.trim(), taskCategory);
      setTaskTitle('');
      setTaskCategory('todo');
      onClose();
    }
  };

  const handleClose = () => {
    setTaskTitle('');
    setTaskCategory('todo');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create Task</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="task-title">Task Title</Label>
            <Input
              id="task-title"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              placeholder="Enter task title..."
              onKeyDown={(e) => e.key === 'Enter' && handleSave()}
              autoFocus
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="task-category">Category</Label>
            <Select value={taskCategory} onValueChange={(value: TaskCategory) => setTaskCategory(value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todo">To Do</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="review">Review</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={handleClose}>
              Cancel
            </Button>
            <Button onClick={handleSave} disabled={!taskTitle.trim()}>
              Save Task
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
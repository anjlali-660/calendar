import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { TaskCategory, TaskFilters } from '@/types/task';
import { Search } from 'lucide-react';

interface FilterPanelProps {
  filters: TaskFilters;
  onFiltersChange: (filters: TaskFilters) => void;
}

export function FilterPanel({ filters, onFiltersChange }: FilterPanelProps) {
  const handleCategoryChange = (category: TaskCategory, checked: boolean) => {
    const newCategories = checked
      ? [...filters.categories, category]
      : filters.categories.filter(c => c !== category);
    
    onFiltersChange({
      ...filters,
      categories: newCategories
    });
  };

  const handleTimeRangeChange = (timeRange: string) => {
    onFiltersChange({
      ...filters,
      timeRange: timeRange === 'none' ? null : timeRange as TaskFilters['timeRange']
    });
  };

  const handleSearchChange = (search: string) => {
    onFiltersChange({
      ...filters,
      search
    });
  };

  const categoryLabels = {
    'todo': 'To Do',
    'in-progress': 'In Progress',
    'review': 'Review',
    'completed': 'Completed'
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 space-y-6">
      <div>
        <Label htmlFor="search" className="text-sm font-medium mb-2 block">
          Search Tasks
        </Label>
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            id="search"
            placeholder="Search by task name..."
            value={filters.search}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div>
        <Label className="text-sm font-medium mb-3 block">Categories</Label>
        <div className="space-y-2">
          {(Object.keys(categoryLabels) as TaskCategory[]).map((category) => (
            <div key={category} className="flex items-center space-x-2">
              <Checkbox
                id={category}
                checked={filters.categories.includes(category)}
                onCheckedChange={(checked) => handleCategoryChange(category, checked as boolean)}
              />
              <Label htmlFor={category} className="text-sm font-normal">
                {categoryLabels[category]}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <Label className="text-sm font-medium mb-3 block">Time Range</Label>
        <RadioGroup
          value={filters.timeRange || 'none'}
          onValueChange={handleTimeRangeChange}
        >
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="none" id="none" />
            <Label htmlFor="none" className="text-sm font-normal">All tasks</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="1-week" id="1-week" />
            <Label htmlFor="1-week" className="text-sm font-normal">Next 1 week</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="2-weeks" id="2-weeks" />
            <Label htmlFor="2-weeks" className="text-sm font-normal">Next 2 weeks</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="3-weeks" id="3-weeks" />
            <Label htmlFor="3-weeks" className="text-sm font-normal">Next 3 weeks</Label>
          </div>
        </RadioGroup>
      </div>
    </div>
  );
}
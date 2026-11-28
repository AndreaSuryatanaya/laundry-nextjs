import type { OrderStatus } from '../../lib/api';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { STATUS_FILTER_OPTIONS, SORT_OPTIONS, statusLabels } from './constants';

interface FiltersBarProps {
  filterStatus: OrderStatus | 'all';
  sortBy: string;
  totalOrdersCount: number;
  onFilterChange: (status: OrderStatus | 'all') => void;
  onSortChange: (sortBy: string) => void;
}

export default function FiltersBar({ 
  filterStatus, 
  sortBy, 
  totalOrdersCount, 
  onFilterChange, 
  onSortChange 
}: FiltersBarProps) {
  return (
    <Card className="p-4">
      <div className="flex flex-wrap gap-3 items-center justify-between">
        <div className="flex flex-wrap gap-2">
          <Button
            variant={filterStatus === 'all' ? 'default' : 'outline'}
            size="sm"
            onClick={() => onFilterChange('all')}
          >
            All ({totalOrdersCount})
          </Button>
          {STATUS_FILTER_OPTIONS.map((status) => (
            <Button
              key={status}
              variant={filterStatus === status ? 'default' : 'outline'}
              size="sm"
              onClick={() => onFilterChange(status)}
            >
              {statusLabels[status]}
            </Button>
          ))}
        </div>

        <Select value={sortBy} onValueChange={onSortChange}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Sort by..." />
          </SelectTrigger>
          <SelectContent>
            {SORT_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </Card>
  );
}

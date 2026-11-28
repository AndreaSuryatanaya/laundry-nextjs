import type { OrderStatus } from '../../lib/api';

export const statusVariants: Record<OrderStatus, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  'pending': 'outline',
  'in-progress': 'default',
  'ready': 'secondary',
  'completed': 'secondary',
  'cancelled': 'destructive',
};

export const statusLabels: Record<OrderStatus, string> = {
  'pending': 'Pending',
  'in-progress': 'In Progress',
  'ready': 'Ready',
  'completed': 'Completed',
  'cancelled': 'Cancelled',
};

export const STATUS_FILTER_OPTIONS: OrderStatus[] = ['pending', 'in-progress', 'ready', 'completed'];

export const SORT_OPTIONS = [
  { value: '-createdAt', label: 'Newest First' },
  { value: 'createdAt', label: 'Oldest First' },
  { value: '-estimatedCompletionTime', label: 'Due Soonest' },
  { value: 'estimatedCompletionTime', label: 'Due Latest' },
];

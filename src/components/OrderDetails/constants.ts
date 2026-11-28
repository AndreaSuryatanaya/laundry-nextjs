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

export const statusTransitions: Record<OrderStatus, OrderStatus[]> = {
  'pending': ['in-progress', 'cancelled'],
  'in-progress': ['ready', 'cancelled'],
  'ready': ['completed', 'in-progress'],
  'completed': [],
  'cancelled': [],
};

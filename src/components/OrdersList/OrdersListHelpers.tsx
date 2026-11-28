import { FileText } from 'lucide-react';
import type { OrderStatus } from '../../lib/api';
import { Card } from '@/components/ui/card';
import { statusLabels } from './constants';

interface EmptyStateProps {
  searchQuery: string;
  filterStatus: OrderStatus | 'all';
}

export function EmptyState({ searchQuery, filterStatus }: EmptyStateProps) {
  return (
    <Card className="text-center py-12">
      <FileText className="w-16 h-16 mx-auto text-muted-foreground/30 mb-4" />
      <p className="text-lg">No orders found</p>
      <p className="text-sm text-muted-foreground mt-1">
        {searchQuery
          ? `No orders matching "${searchQuery}"`
          : filterStatus !== 'all'
          ? `No orders with status "${statusLabels[filterStatus as OrderStatus]}"`
          : 'Create your first order to get started'}
      </p>
    </Card>
  );
}

export function KeyboardShortcutHint() {
  return (
    <Card className="p-3 bg-muted/50">
      <p className="text-xs text-muted-foreground text-center">
        Press{' '}
        <kbd className="px-1.5 py-0.5 text-xs font-semibold border rounded bg-background">1-9</kbd> or{' '}
        <kbd className="px-1.5 py-0.5 text-xs font-semibold border rounded bg-background">0</kbd> to quickly open orders
      </p>
    </Card>
  );
}

import { CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import type { Order, OrderStatus } from '../../lib/api';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { statusLabels, statusTransitions } from './constants';

interface OrderStatusSectionProps {
  order: Order;
  updating: boolean;
  onStatusUpdate: (status: OrderStatus) => void;
}

export default function OrderStatusSection({ 
  order, 
  updating, 
  onStatusUpdate 
}: OrderStatusSectionProps) {
  const availableTransitions = statusTransitions[order.status];
  const canUpdateStatus = availableTransitions.length > 0;

  if (!canUpdateStatus && order.status === 'completed') {
    return (
      <Card className="bg-primary/10 border-primary/30 p-3 text-center">
        <CheckCircle2 className="w-8 h-8 mx-auto text-primary mb-1" />
        <p className="text-sm font-medium text-primary">Order Completed</p>
      </Card>
    );
  }

  if (!canUpdateStatus && order.status === 'cancelled') {
    return (
      <Card className="bg-red-50 dark:bg-red-950 border-red-200 p-3 text-center">
        <XCircle className="w-8 h-8 mx-auto text-red-600 mb-1" />
        <p className="text-sm font-medium">Order Cancelled</p>
      </Card>
    );
  }

  if (!canUpdateStatus) {
    return null;
  }

  return (
    <div className="space-y-2 pt-2 border-t">
      <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        Update Status
      </h3>
      <div className="grid grid-cols-2 gap-2">
        {availableTransitions.map((status, index) => (
          <Button
            key={status}
            variant={status === 'cancelled' ? 'destructive' : 'default'}
            size="default"
            onClick={() => onStatusUpdate(status)}
            disabled={updating}
            autoFocus={index === 0 && status !== 'cancelled'}
          >
            {updating ? (
              <>
                <Loader2 className="animate-spin" />
                Updating...
              </>
            ) : (
              `Mark as ${statusLabels[status]}`
            )}
          </Button>
        ))}
      </div>
    </div>
  );
}

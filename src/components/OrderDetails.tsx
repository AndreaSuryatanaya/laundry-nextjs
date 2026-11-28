import { useState } from 'react';
import { Printer } from 'lucide-react';
import { useUpdateOrderStatus } from '../lib/queries';
import type { Order, OrderStatus } from '../lib/api';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import CustomerInfoCard from './OrderDetails/CustomerInfoCard';
import ServiceInfoCard from './OrderDetails/ServiceInfoCard';
import OrderStatusSection from './OrderDetails/OrderStatusSection';
import StatusUpdateConfirmDialog from './OrderDetails/StatusUpdateConfirmDialog';
import { formatDate, getWorkerName } from './OrderDetails/utils';
import { statusVariants, statusLabels } from './OrderDetails/constants';

interface OrderDetailsProps {
  order: Order;
  onClose: () => void;
  onUpdate?: () => void;
  onPrintReceipt?: (order: Order) => void;
}

export default function OrderDetails({ order, onClose, onUpdate, onPrintReceipt }: OrderDetailsProps) {
  const [isOpen, setIsOpen] = useState(true);
  const [confirmStatus, setConfirmStatus] = useState<OrderStatus | null>(null);

  const { mutate: updateStatus, isPending: updating, error } = useUpdateOrderStatus({
    onSuccess: () => {
      // Success - notify parent to refresh
      if (onUpdate) {
        onUpdate();
      }
      setConfirmStatus(null);
      setTimeout(() => {
        onClose();
      }, 500);
    },
  });

  const handleStatusUpdate = (newStatus: OrderStatus) => {
    setConfirmStatus(newStatus);
  };

  const handleConfirmUpdate = () => {
    if (confirmStatus) {
      updateStatus({ id: order.id, status: confirmStatus });
    }
  };

  const handleCancelConfirm = () => {
    setConfirmStatus(null);
  };

  const handleClose = () => {
    setIsOpen(false);
    onClose();
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      handleClose();
    }
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={handleOpenChange}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="space-y-1 pb-2">
          <div className="flex items-start justify-between">
            <div>
              <DialogTitle className="text-xl">{order.orderNumber}</DialogTitle>
              <DialogDescription className="text-xs">{formatDate(order.createdAt)}</DialogDescription>
            </div>
            <Badge variant={statusVariants[order.status]} className="text-xs">
              {statusLabels[order.status]}
            </Badge>
          </div>
        </DialogHeader>

        <div className="space-y-3">
          {/* Customer & Service Info - Two Columns */}
          <div className="grid grid-cols-2 gap-3">
            <CustomerInfoCard order={order} />
            <ServiceInfoCard order={order} />
          </div>

          {/* Price & Time */}
          <Card className="bg-accent/50 p-3">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs text-muted-foreground mb-1">Total Price</div>
                <div className="text-xl font-bold text-primary">
                  Rp {order.totalPrice.toLocaleString('id-ID')}
                </div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-1">Est. Completion</div>
                <div className="text-sm font-medium">
                  {formatDate(order.estimatedCompletionTime)}
                </div>
              </div>
            </div>
          </Card>

          {/* Additional Info */}
          {order.notes && (
            <Card className="bg-accent/50 p-3">
              <h3 className="text-xs font-semibold mb-1 uppercase tracking-wide text-muted-foreground">
                Notes
              </h3>
              <p className="text-sm">{order.notes}</p>
            </Card>
          )}

          {/* Created By */}
          <div className="text-xs text-muted-foreground text-center py-1 border-t">
            Created by: {getWorkerName(order.createdBy)}
          </div>

          {/* Error Message */}
          {error && (
            <Alert variant="destructive" className="py-2">
              <AlertDescription className="text-sm">{error.message}</AlertDescription>
            </Alert>
          )}

          {/* Status Update Section */}
          <OrderStatusSection 
            order={order} 
            updating={updating} 
            onStatusUpdate={handleStatusUpdate} 
          />
        </div>

        <DialogFooter className="gap-2 pt-2">
          {onPrintReceipt && (
            <Button
              onClick={() => onPrintReceipt(order)}
              variant="default"
              size="default"
              className="flex-1"
            >
              <Printer className="h-4 w-4" />
              Print Receipt
            </Button>
          )}
          <Button
            onClick={handleClose}
            variant="secondary"
            size="default"
            className="flex-1"
          >
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>

    {/* Confirmation Dialog */}
    <StatusUpdateConfirmDialog
      currentStatus={order.status}
      newStatus={confirmStatus}
      updating={updating}
      onConfirm={handleConfirmUpdate}
      onCancel={handleCancelConfirm}
    />
    </>
  );
}

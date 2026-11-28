import { Loader2 } from 'lucide-react';
import type { OrderStatus } from '../../lib/api';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { statusLabels } from './constants';

interface StatusUpdateConfirmDialogProps {
  currentStatus: OrderStatus;
  newStatus: OrderStatus | null;
  updating: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function StatusUpdateConfirmDialog({
  currentStatus,
  newStatus,
  updating,
  onConfirm,
  onCancel,
}: StatusUpdateConfirmDialogProps) {
  return (
    <Dialog open={newStatus !== null} onOpenChange={(open) => !open && onCancel()}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Confirm Status Update</DialogTitle>
          <DialogDescription>
            Are you sure you want to change the order status from{' '}
            <strong>{statusLabels[currentStatus]}</strong> to{' '}
            <strong>{newStatus ? statusLabels[newStatus] : ''}</strong>?
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="gap-2">
          <Button
            onClick={onCancel}
            variant="outline"
            size="default"
            disabled={updating}
          >
            Cancel
          </Button>
          <Button
            onClick={onConfirm}
            variant={newStatus === 'cancelled' ? 'destructive' : 'default'}
            size="default"
            disabled={updating}
            autoFocus
          >
            {updating ? (
              <>
                <Loader2 className="animate-spin" />
                Updating...
              </>
            ) : (
              'Confirm'
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

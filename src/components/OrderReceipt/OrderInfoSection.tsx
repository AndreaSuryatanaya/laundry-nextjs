// ============================================================================
// ORDER INFO SECTION COMPONENT
// ============================================================================

import type { Order } from '../../lib/api';
import { formatDate } from './utils';
import { RECEIPT_LABELS } from './constants';

interface OrderInfoSectionProps {
  order: Order;
}

export const OrderInfoSection = ({ order }: OrderInfoSectionProps) => {
  return (
    <div className="mb-4 pb-4 border-b">
      <div className="flex justify-between text-sm mb-1">
        <span className="text-muted-foreground">{RECEIPT_LABELS.orderNumber}</span>
        <span className="font-bold">{order.orderNumber}</span>
      </div>
      <div className="flex justify-between text-xs">
        <span className="text-muted-foreground">{RECEIPT_LABELS.date}</span>
        <span>{formatDate(order.createdAt)}</span>
      </div>
    </div>
  );
};

// ============================================================================
// PRICE SECTION COMPONENT
// ============================================================================

import type { Order } from '../../lib/api';
import { formatPrice } from './utils';
import { RECEIPT_LABELS } from './constants';

interface PriceSectionProps {
  order: Order;
}

export const PriceSection = ({ order }: PriceSectionProps) => {
  return (
    <div className="mb-4 pb-4 border-b">
      <div className="flex justify-between items-baseline">
        <span className="font-semibold">{RECEIPT_LABELS.total}</span>
        <span className="text-xl font-bold">
          {formatPrice(order.totalPrice)}
        </span>
      </div>
      <div className="flex justify-between items-baseline mt-2 text-xs">
        <span className="text-muted-foreground">{RECEIPT_LABELS.pointsEarned}</span>
        <span className="font-semibold text-primary">+{order.pointsEarned} pts</span>
      </div>
    </div>
  );
};

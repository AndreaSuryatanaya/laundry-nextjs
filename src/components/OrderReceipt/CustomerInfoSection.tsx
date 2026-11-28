// ============================================================================
// CUSTOMER INFO SECTION COMPONENT
// ============================================================================

import type { Order } from '../../lib/api';
import { getCustomerName, getCustomerPhone } from './utils';
import { RECEIPT_LABELS } from './constants';

interface CustomerInfoSectionProps {
  order: Order;
}

export const CustomerInfoSection = ({ order }: CustomerInfoSectionProps) => {
  return (
    <div className="mb-4 pb-4 border-b">
      <h3 className="text-xs font-semibold mb-2 uppercase">{RECEIPT_LABELS.customer}</h3>
      <div className="text-sm">
        <p className="font-medium">{getCustomerName(order.customer)}</p>
        <p className="text-muted-foreground text-xs">{getCustomerPhone(order.customer)}</p>
      </div>
    </div>
  );
};

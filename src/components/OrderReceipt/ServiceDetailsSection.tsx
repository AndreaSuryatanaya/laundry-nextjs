// ============================================================================
// SERVICE DETAILS SECTION COMPONENT
// ============================================================================

import type { Order } from '../../lib/api';
import { formatDate, getServiceName } from './utils';
import { RECEIPT_LABELS } from './constants';

interface ServiceDetailsSectionProps {
  order: Order;
}

export const ServiceDetailsSection = ({ order }: ServiceDetailsSectionProps) => {
  return (
    <div className="mb-4 pb-4 border-b">
      <h3 className="text-xs font-semibold mb-3 uppercase">{RECEIPT_LABELS.orderDetails}</h3>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">{RECEIPT_LABELS.service}</span>
          <span className="font-medium">
            {order.services.map(s => getServiceName(s)).join(', ')}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">{RECEIPT_LABELS.weight}</span>
          <span className="font-medium">{order.weight} kg</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">{RECEIPT_LABELS.estimatedCompletion}</span>
          <span className="font-medium text-xs">
            {formatDate(order.estimatedCompletionTime)}
          </span>
        </div>
      </div>
    </div>
  );
};

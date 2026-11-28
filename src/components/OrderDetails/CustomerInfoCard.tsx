import type { Order } from '../../lib/api';
import { Card } from '@/components/ui/card';
import { getCustomerName, getCustomerPhone, getCustomerPoints } from './utils';

interface CustomerInfoCardProps {
  order: Order;
}

export default function CustomerInfoCard({ order }: CustomerInfoCardProps) {
  return (
    <Card className="bg-accent/50 p-3">
      <h3 className="text-xs font-semibold mb-2 uppercase tracking-wide text-muted-foreground">
        Customer
      </h3>
      <div className="space-y-1 text-sm">
        <div>
          <div className="text-xs text-muted-foreground">Name</div>
          <div className="font-medium">{getCustomerName(order.customer)}</div>
        </div>
        <div>
          <div className="text-xs text-muted-foreground">Phone</div>
          <div className="font-medium">{getCustomerPhone(order.customer)}</div>
        </div>
        <div>
          <div className="text-xs text-muted-foreground">Points</div>
          <div className="font-semibold text-primary">
            {getCustomerPoints(order.customer)} pts
          </div>
        </div>
      </div>
    </Card>
  );
}

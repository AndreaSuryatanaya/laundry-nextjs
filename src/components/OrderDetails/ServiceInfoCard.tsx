import type { Order } from '../../lib/api';
import { Card } from '@/components/ui/card';
import { getServiceName } from './utils';

interface ServiceInfoCardProps {
  order: Order;
}

export default function ServiceInfoCard({ order }: ServiceInfoCardProps) {
  return (
    <Card className="bg-accent/50 p-3">
      <h3 className="text-xs font-semibold mb-2 uppercase tracking-wide text-muted-foreground">
        Service
      </h3>
      <div className="space-y-1 text-sm">
        <div>
          <div className="text-xs text-muted-foreground">Type</div>
          <div className="font-medium">
            {order.services.map(s => getServiceName(s)).join(', ')}
          </div>
        </div>
        <div>
          <div className="text-xs text-muted-foreground">Weight</div>
          <div className="font-medium">{order.weight} kg</div>
        </div>
        <div>
          <div className="text-xs text-muted-foreground">Points Earned</div>
          <div className="font-semibold text-primary">+{order.pointsEarned}</div>
        </div>
      </div>
    </Card>
  );
}

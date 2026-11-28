import type { Order } from '../../lib/api';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { statusVariants, statusLabels } from './constants';
import { formatDate, getCustomerName, getCustomerPhone, getServiceName } from './utils';

interface OrderCardProps {
  order: Order;
  index: number;
  isSelected: boolean;
  onClick: () => void;
}

export default function OrderCard({ order, index, isSelected, onClick }: OrderCardProps) {
  return (
    <Card
      onClick={onClick}
      className={`p-4 hover:shadow-md transition-all cursor-pointer ${
        isSelected ? 'ring-2 ring-primary' : ''
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start gap-3">
          {index < 10 && (
            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-xs font-semibold text-primary">
                {index === 9 ? '0' : index + 1}
              </span>
            </div>
          )}
          <div>
            <h3 className="font-semibold text-lg">
              {order.orderNumber}
            </h3>
            <p className="text-sm text-muted-foreground mt-0.5">
              {formatDate(order.createdAt)}
            </p>
          </div>
        </div>
        <Badge variant={statusVariants[order.status]}>
          {statusLabels[order.status]}
        </Badge>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
        <div>
          <p className="text-muted-foreground text-xs mb-1">Customer</p>
          <p className="font-medium">{getCustomerName(order.customer)}</p>
          <p className="text-muted-foreground text-xs">{getCustomerPhone(order.customer)}</p>
        </div>

        <div>
          <p className="text-muted-foreground text-xs mb-1">Services</p>
          <p className="font-medium">{order.services?.map(s => getServiceName(s)).join(', ')}</p>
          <p className="text-muted-foreground text-xs">{order.weight} kg</p>
        </div>

        <div>
          <p className="text-muted-foreground text-xs mb-1">Total Price</p>
          <p className="font-semibold text-primary text-base">
            Rp {order.totalPrice.toLocaleString('id-ID')}
          </p>
        </div>

        <div>
          <p className="text-muted-foreground text-xs mb-1">Estimated Done</p>
          <p className="font-medium text-xs">
            {formatDate(order.estimatedCompletionTime)}
          </p>
        </div>
      </div>

      {order.notes && (
        <div className="mt-3 pt-3 border-t">
          <p className="text-xs text-muted-foreground">Notes:</p>
          <p className="text-sm mt-1">{order.notes}</p>
        </div>
      )}
    </Card>
  );
}

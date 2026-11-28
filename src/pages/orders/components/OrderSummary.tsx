// ============================================================================
// ORDER SUMMARY COMPONENT
// Displays price breakdown, estimated time, and points
// ============================================================================

import { Card } from '@/components/ui/card';
import type { Service } from '../../../lib/api';

export interface OrderSummaryProps {
  selectedServices: Service[];
  weight: string;
  totalPrice: number;
  totalPoints: number;
  estimatedTime: string;
}

export default function OrderSummary({
  selectedServices,
  weight,
  totalPrice,
  totalPoints,
  estimatedTime,
}: OrderSummaryProps) {
  // Don't show if no services or weight
  if (selectedServices.length === 0 || !weight || parseFloat(weight) <= 0) {
    return null;
  }

  return (
    <Card className="bg-accent/50 p-4">
      <div className="space-y-2">
        {selectedServices.length > 1 && (
          <div className="pb-2 border-b space-y-1">
            <p className="text-xs font-medium text-muted-foreground">Services breakdown:</p>
            {selectedServices.map((service) => (
              <div key={service.id} className="flex justify-between text-xs">
                <span>{service.serviceName}</span>
                <span className="font-medium">
                  Rp {(service.pricePerKg * parseFloat(weight)).toLocaleString('id-ID')}
                </span>
              </div>
            ))}
          </div>
        )}
        <div className="flex justify-between items-center">
          <span className="font-medium">Total Price:</span>
          <span className="text-xl font-bold text-primary">
            Rp {totalPrice.toLocaleString('id-ID')}
          </span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-muted-foreground">Est. Completion:</span>
          <span className="font-semibold text-xs">{estimatedTime}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-muted-foreground">Points Earned:</span>
          <span className="font-semibold text-primary">+{totalPoints}</span>
        </div>
      </div>
    </Card>
  );
}

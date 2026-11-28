// ============================================================================
// SERVICE SELECTION COMPONENT
// Service selection cards with keyboard shortcuts
// ============================================================================

import { Loader2, Check } from 'lucide-react';
import { Card } from '@/components/ui/card';
import type { Service } from '../../../lib/api';

export interface ServiceSelectionProps {
  services: Service[];
  selectedServices: Service[];
  loadingServices: boolean;
  submitting: boolean;
  onToggleService: (service: Service) => void;
}

export default function ServiceSelection({
  services,
  selectedServices,
  loadingServices,
  submitting,
  onToggleService,
}: ServiceSelectionProps) {
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-base font-semibold">
          Service Types <span className="text-red-500">*</span>
        </h3>
        {selectedServices.length > 0 && (
          <span className="text-sm text-primary font-medium">
            {selectedServices.length} selected
          </span>
        )}
      </div>
      <p className="text-xs text-muted-foreground mb-3">
        Press number keys (1-9) to quickly select services
      </p>
      
      {loadingServices ? (
        <div className="text-center py-8">
          <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
          <p className="mt-2 text-sm text-muted-foreground">Loading services...</p>
        </div>
      ) : services.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground text-sm">
          No services available
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-2 max-h-[calc(100vh-16rem)] overflow-y-auto">
          {services.map((service, index) => {
            const isSelected = selectedServices.some(s => s.id === service.id);
            const keyNumber = index + 1;
            return (
              <ServiceCard
                key={service.id}
                service={service}
                isSelected={isSelected}
                keyNumber={keyNumber <= 9 ? keyNumber : undefined}
                submitting={submitting}
                onToggle={() => onToggleService(service)}
              />
            );
          })}
        </div>
      )}
    </Card>
  );
}

// ============================================================================
// SERVICE CARD SUB-COMPONENT
// ============================================================================

interface ServiceCardProps {
  service: Service;
  isSelected: boolean;
  keyNumber?: number;
  submitting: boolean;
  onToggle: () => void;
}

function ServiceCard({
  service,
  isSelected,
  keyNumber,
  submitting,
  onToggle,
}: ServiceCardProps) {
  return (
    <Card
      className={`p-3 cursor-pointer transition-all duration-200 relative
        ${isSelected
          ? 'border-primary bg-accent ring-2 ring-primary/20'
          : 'hover:border-primary/50 hover:bg-accent/50'
        }
        ${submitting ? 'opacity-50 cursor-not-allowed' : ''}`}
      onClick={() => !submitting && onToggle()}
      role="checkbox"
      aria-checked={isSelected}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          !submitting && onToggle();
        }
      }}
    >
      {/* Number Badge */}
      {keyNumber && (
        <div className={`absolute top-2 left-2 w-5 h-5 rounded flex items-center justify-center text-xs font-bold
          ${isSelected 
            ? 'bg-primary text-primary-foreground' 
            : 'bg-muted text-muted-foreground'
          }`}>
          {keyNumber}
        </div>
      )}
      
      {/* Check Badge */}
      {isSelected && (
        <div className="absolute top-2 right-2 w-5 h-5 bg-primary text-primary-foreground rounded-full flex items-center justify-center">
          <Check className="h-3 w-3" />
        </div>
      )}
      
      <div className="font-semibold text-sm mb-1 pr-6 pl-6">{service.serviceName}</div>
      <div className="text-xs text-muted-foreground space-y-0.5 pl-6">
        <div>Rp {service.pricePerKg.toLocaleString('id-ID')}/kg</div>
        <div>{service.estimateTime} min • +{service.memberPoints} pts</div>
      </div>
    </Card>
  );
}

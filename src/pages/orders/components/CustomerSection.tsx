// ============================================================================
// CUSTOMER SECTION COMPONENT
// Customer phone and name input with autocomplete functionality
// ============================================================================

import { Loader2, Check } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import type { Customer } from '../../../lib/api';

export interface CustomerSectionProps {
  customerPhone: string;
  customerName: string;
  customer: Customer | null;
  customerError: string;
  searchingCustomer: boolean;
  customerSuggestions: Customer[];
  showSuggestions: boolean;
  selectedSuggestionIndex: number;
  submitting: boolean;
  phoneInputRef: React.RefObject<HTMLInputElement | null>;
  nameInputRef: React.RefObject<HTMLInputElement | null>;
  suggestionsRef: React.RefObject<HTMLDivElement | null>;
  onPhoneChange: (phone: string) => void;
  onPhoneKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onNameChange: (name: string) => void;
  onSelectSuggestion: (customer: Customer) => void;
  onFocusPhone: () => void;
}

export default function CustomerSection({
  customerPhone,
  customerName,
  customer,
  customerError,
  searchingCustomer,
  customerSuggestions,
  showSuggestions,
  selectedSuggestionIndex,
  submitting,
  phoneInputRef,
  nameInputRef,
  suggestionsRef,
  onPhoneChange,
  onPhoneKeyDown,
  onNameChange,
  onSelectSuggestion,
  onFocusPhone,
}: CustomerSectionProps) {
  return (
    <Card className="p-4">
      <h3 className="text-base font-semibold mb-3">Customer Information</h3>
      
      {/* Phone Input with Autocomplete */}
      <div className="relative space-y-2 mb-3">
        <Label htmlFor="phone" className="text-sm">
          Phone Number <span className="text-destructive">*</span>
        </Label>
        <Input
          ref={phoneInputRef}
          id="phone"
          type="tel"
          value={customerPhone}
          onChange={(e) => onPhoneChange(e.target.value)}
          onKeyDown={onPhoneKeyDown}
          onFocus={onFocusPhone}
          placeholder="e.g., 081234567890"
          disabled={submitting}
          autoComplete="off"
        />
        
        {/* Customer Suggestions Dropdown */}
        {showSuggestions && customerSuggestions.length > 0 && (
          <Card
            ref={suggestionsRef}
            className="absolute z-10 w-full mt-1 shadow-lg max-h-48 overflow-y-auto"
          >
            {customerSuggestions.map((suggestion, index) => (
              <button
                key={suggestion.id}
                type="button"
                onClick={() => onSelectSuggestion(suggestion)}
                className={`w-full px-3 py-2 text-left hover:bg-accent transition-colors border-b last:border-b-0 text-sm
                  ${index === selectedSuggestionIndex ? 'bg-accent' : ''}`}
              >
                <div className="font-medium">{suggestion.name}</div>
                <div className="text-xs text-muted-foreground">
                  {suggestion.phone} • {suggestion.memberPoints} pts • {suggestion.totalOrders} orders
                </div>
              </button>
            ))}
          </Card>
        )}
        
        {searchingCustomer && (
          <p className="text-xs text-primary flex items-center gap-2">
            <Loader2 className="h-3 w-3 animate-spin" />
            Searching...
          </p>
        )}
        {customerError && (
          <p className="text-xs text-destructive">{customerError}</p>
        )}
      </div>

      {/* Customer Name Input */}
      {customerPhone.length >= 8 && (
        <div className="space-y-2">
          <Label htmlFor="name" className="text-sm">
            Customer Name {!customer && <span className="text-destructive">*</span>}
          </Label>
          <Input
            ref={nameInputRef}
            id="name"
            type="text"
            value={customerName}
            onChange={(e) => onNameChange(e.target.value)}
            placeholder={customer ? customer.name : 'Enter customer name'}
            disabled={submitting || !!customer}
            autoComplete="name"
          />
          {customer && (
            <div className="flex items-center gap-3 text-xs">
              <span className="text-green-600 font-medium flex items-center gap-1">
                <Check className="h-3 w-3" /> Existing
              </span>
              <span className="text-muted-foreground">
                Points: <span className="font-semibold">{customer.memberPoints}</span>
              </span>
              <span className="text-muted-foreground">
                Orders: <span className="font-semibold">{customer.totalOrders}</span>
              </span>
            </div>
          )}
        </div>
      )}
    </Card>
  );
}

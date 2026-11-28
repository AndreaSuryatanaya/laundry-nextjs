// ============================================================================
// ORDER RECEIPT - MAIN COMPONENT (REFACTORED)
// ============================================================================

import { useRef, useState } from 'react';
import { Printer } from 'lucide-react';
import type { Order } from '../lib/api';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

// Import sub-components
import { BusinessHeader } from './OrderReceipt/BusinessHeader';
import { OrderInfoSection } from './OrderReceipt/OrderInfoSection';
import { CustomerInfoSection } from './OrderReceipt/CustomerInfoSection';
import { ServiceDetailsSection } from './OrderReceipt/ServiceDetailsSection';
import { PriceSection } from './OrderReceipt/PriceSection';
import { NotesSection } from './OrderReceipt/NotesSection';
import { ReceiptFooter } from './OrderReceipt/ReceiptFooter';

// Import hooks and constants
import { usePrint } from './OrderReceipt/usePrint';
import { PRINT_STYLES } from './OrderReceipt/constants';

interface OrderReceiptProps {
  order: Order;
  onClose: () => void;
  autoPrint?: boolean;
}

export default function OrderReceipt({ order, onClose, autoPrint = false }: OrderReceiptProps) {
  const printRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(true);

  // Use custom print hook
  const { handlePrint } = usePrint(autoPrint);

  const handleClose = () => {
    setIsOpen(false);
    onClose();
  };

  return (
    <>
      {/* Print Styles - Only apply during print */}
      <style>{PRINT_STYLES}</style>

      <Dialog open={isOpen} onOpenChange={handleClose}>
        <DialogContent className="max-w-md no-print">
          <DialogHeader>
            <DialogTitle>Order Receipt</DialogTitle>
          </DialogHeader>

          <div>
            <div 
              ref={printRef}
              id="receipt-content"
              className="bg-background border-2 border-dashed rounded-lg p-6 max-w-[80mm] mx-auto"
            >
              <BusinessHeader />
              <OrderInfoSection order={order} />
              <CustomerInfoSection order={order} />
              <ServiceDetailsSection order={order} />
              <PriceSection order={order} />
              <NotesSection notes={order.notes} />
              <ReceiptFooter />
            </div>
          </div>

          <DialogFooter className="gap-3">
            <Button
              onClick={handlePrint}
              size="lg"
              className="flex-1"
            >
              <Printer className="h-5 w-5" />
              Print Receipt
              <span className="text-xs opacity-70">Ctrl+P</span>
            </Button>
            <Button
              onClick={handleClose}
              variant="secondary"
              size="lg"
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

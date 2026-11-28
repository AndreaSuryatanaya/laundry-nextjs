// ============================================================================
// RECEIPT FOOTER COMPONENT
// ============================================================================

import { RECEIPT_LABELS } from './constants';

export const ReceiptFooter = () => {
  return (
    <div className="text-center text-xs text-muted-foreground space-y-1">
      <p>{RECEIPT_LABELS.footer.thanks}</p>
      <p>{RECEIPT_LABELS.footer.instruction}</p>
      <p className="font-medium mt-2">{RECEIPT_LABELS.footer.closing}</p>
    </div>
  );
};

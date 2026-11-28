// ============================================================================
// ACTION BUTTONS COMPONENT
// Submit and cancel buttons for the create order form
// ============================================================================

import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface ActionButtonsProps {
  submitting: boolean;
  disabled: boolean;
  onCancel: () => void;
}

export default function ActionButtons({
  submitting,
  disabled,
  onCancel,
}: ActionButtonsProps) {
  return (
    <div className="sticky bottom-0 bg-background pt-2 pb-2 border-t">
      <div className="flex gap-3 mb-2">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={submitting}
          className="flex-1"
          size="lg"
        >
          Cancel
        </Button>
        <Button type="submit" disabled={disabled} className="flex-1" size="lg">
          {submitting ? (
            <>
              <Loader2 className="animate-spin" />
              Creating...
            </>
          ) : (
            "Create Order"
          )}
        </Button>
      </div>

      {/* Keyboard Shortcuts Hint */}
      <div className="text-center text-xs text-muted-foreground">
        <kbd className="px-1.5 py-0.5 bg-muted rounded text-xs">Tab</kbd> or{" "}
        <kbd className="px-1.5 py-0.5 bg-muted rounded text-xs">PgUp/PgDn</kbd>{" "}
        to navigate •
        <kbd className="px-1.5 py-0.5 bg-muted rounded text-xs ml-1">1-9</kbd>{" "}
        for services •
        <kbd className="px-1.5 py-0.5 bg-muted rounded text-xs ml-1">Esc</kbd>{" "}
        or <kbd className="px-1.5 py-0.5 bg-muted rounded text-xs">Home</kbd> to
        cancel
      </div>
    </div>
  );
}

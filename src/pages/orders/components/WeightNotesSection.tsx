// ============================================================================
// WEIGHT & NOTES SECTION COMPONENT
// Weight input and optional notes for the order
// ============================================================================

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';

export interface WeightNotesSectionProps {
  weight: string;
  notes: string;
  submitting: boolean;
  weightInputRef: React.RefObject<HTMLInputElement | null>;
  notesInputRef: React.RefObject<HTMLTextAreaElement | null>;
  onWeightChange: (weight: string) => void;
  onNotesChange: (notes: string) => void;
}

export default function WeightNotesSection({
  weight,
  notes,
  submitting,
  weightInputRef,
  notesInputRef,
  onWeightChange,
  onNotesChange,
}: WeightNotesSectionProps) {
  return (
    <Card className="p-4">
      <div className="space-y-3">
        <div className="space-y-2">
          <Label htmlFor="weight" className="text-sm">
            Weight (kg) <span className="text-destructive">*</span>
          </Label>
          <Input
            ref={weightInputRef}
            id="weight"
            type="number"
            step="0.1"
            min="0.1"
            value={weight}
            onChange={(e) => onWeightChange(e.target.value)}
            placeholder="e.g., 5.5"
            disabled={submitting}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="notes" className="text-sm">
            Notes (Optional)
          </Label>
          <Textarea
            ref={notesInputRef}
            id="notes"
            value={notes}
            onChange={(e) => onNotesChange(e.target.value)}
            placeholder="Additional notes..."
            rows={2}
            disabled={submitting}
            className="text-sm"
          />
        </div>
      </div>
    </Card>
  );
}

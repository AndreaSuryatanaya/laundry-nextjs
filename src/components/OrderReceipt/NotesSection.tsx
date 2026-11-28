// ============================================================================
// NOTES SECTION COMPONENT
// ============================================================================

import { RECEIPT_LABELS } from './constants';

interface NotesSectionProps {
  notes?: string;
}

export const NotesSection = ({ notes }: NotesSectionProps) => {
  if (!notes) return null;

  return (
    <div className="mb-4 pb-4 border-b">
      <h3 className="text-xs font-semibold mb-1 uppercase">{RECEIPT_LABELS.notes}</h3>
      <p className="text-xs">{notes}</p>
    </div>
  );
};

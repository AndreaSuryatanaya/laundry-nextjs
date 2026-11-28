// ============================================================================
// CUSTOM HOOK FOR PRINT FUNCTIONALITY
// ============================================================================

import { useEffect } from 'react';
import { RECEIPT_CONFIG } from './constants';

/**
 * Hook to handle auto-printing of receipts
 */
export const useAutoPrint = (autoPrint: boolean, handlePrint: () => void) => {
  useEffect(() => {
    if (autoPrint) {
      // Auto-print after a short delay to ensure content is rendered
      const timer = setTimeout(() => {
        handlePrint();
      }, RECEIPT_CONFIG.autoPrintDelay);
      return () => clearTimeout(timer);
    }
  }, [autoPrint, handlePrint]);
};

/**
 * Hook to handle keyboard shortcut for printing (Ctrl+P)
 */
export const usePrintKeyboardShortcut = (handlePrint: () => void) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === 'p') {
        e.preventDefault();
        handlePrint();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlePrint]);
};

/**
 * Combined hook for all print-related functionality
 */
export const usePrint = (autoPrint: boolean = false) => {
  const handlePrint = () => {
    window.print();
  };

  useAutoPrint(autoPrint, handlePrint);
  usePrintKeyboardShortcut(handlePrint);

  return { handlePrint };
};

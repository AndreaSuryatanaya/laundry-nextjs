// ============================================================================
// HELPER FUNCTIONS & UTILITIES FOR CREATE ORDER FORM
// ============================================================================

import type { Service } from '../../../lib/api';

/**
 * Calculate total price for selected services and weight
 */
export const calculateTotalPrice = (
  selectedServices: Service[],
  weight: string
): number => {
  if (selectedServices.length === 0 || !weight || parseFloat(weight) <= 0) {
    return 0;
  }
  return selectedServices.reduce((total, service) => {
    return total + service.pricePerKg * parseFloat(weight);
  }, 0);
};

/**
 * Calculate total member points from selected services
 */
export const calculateTotalPoints = (selectedServices: Service[]): number => {
  return selectedServices.reduce((total, service) => {
    return total + service.memberPoints;
  }, 0);
};

/**
 * Calculate estimated completion time based on longest service time
 */
export const calculateEstimatedTime = (selectedServices: Service[]): string => {
  if (selectedServices.length === 0) {
    return '-';
  }
  const maxEstimateTime = Math.max(...selectedServices.map(s => s.estimateTime));
  const now = new Date();
  const completionTime = new Date(now.getTime() + maxEstimateTime * 60000);
  return completionTime.toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

/**
 * Validate form data before submission
 */
export interface ValidationResult {
  isValid: boolean;
  customerError?: string;
  generalError?: string;
}

export const validateOrderForm = (
  customerPhone: string,
  customerName: string,
  hasCustomer: boolean,
  selectedServices: Service[],
  weight: string
): ValidationResult => {
  if (!customerPhone.trim()) {
    return {
      isValid: false,
      customerError: 'Phone number is required',
    };
  }

  if (!hasCustomer && !customerName.trim()) {
    return {
      isValid: false,
      customerError: 'Customer name is required for new customers',
    };
  }

  if (selectedServices.length === 0) {
    return {
      isValid: false,
      generalError: 'Please select at least one service',
    };
  }

  if (!weight || parseFloat(weight) <= 0) {
    return {
      isValid: false,
      generalError: 'Please enter a valid weight',
    };
  }

  return { isValid: true };
};

/**
 * Get all focusable input elements
 */
export const getFocusableInputs = (
  refs: Array<React.RefObject<HTMLInputElement | HTMLTextAreaElement | null>>
): Array<HTMLInputElement | HTMLTextAreaElement> => {
  return refs
    .map(ref => ref.current)
    .filter(input => input && !input.disabled) as Array<HTMLInputElement | HTMLTextAreaElement>;
};

/**
 * Focus next or previous input in the list
 */
export const focusInput = (
  direction: 'next' | 'previous',
  focusableInputs: Array<HTMLInputElement | HTMLTextAreaElement>
): void => {
  if (focusableInputs.length === 0) return;

  const currentElement = document.activeElement as HTMLInputElement | HTMLTextAreaElement;
  const currentIndex = focusableInputs.findIndex(input => input === currentElement);

  if (currentIndex === -1) {
    // If no input is focused, focus the first one
    focusableInputs[0]?.focus();
    return;
  }

  if (direction === 'next') {
    const nextIndex = (currentIndex + 1) % focusableInputs.length;
    focusableInputs[nextIndex]?.focus();
  } else {
    const prevIndex = currentIndex === 0 ? focusableInputs.length - 1 : currentIndex - 1;
    focusableInputs[prevIndex]?.focus();
  }
};

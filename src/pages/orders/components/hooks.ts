// ============================================================================
// CUSTOM HOOKS FOR CREATE ORDER FORM
// ============================================================================

import { useState, useEffect, useRef } from 'react';
import type { Customer, Service } from '../../../lib/api';
import { getFocusableInputs, focusInput as focusInputUtil } from './utils';

// ============================================================================
// CUSTOMER SEARCH HOOK
// ============================================================================

export interface UseCustomerSearchResult {
  customerPhone: string;
  customerName: string;
  customer: Customer | null;
  customerError: string;
  customerSuggestions: Customer[];
  showSuggestions: boolean;
  selectedSuggestionIndex: number;
  phoneInputRef: React.RefObject<HTMLInputElement | null>;
  nameInputRef: React.RefObject<HTMLInputElement | null>;
  suggestionsRef: React.RefObject<HTMLDivElement | null>;
  handlePhoneChange: (phone: string) => void;
  handlePhoneKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  selectCustomerFromSuggestion: (selectedCustomer: Customer) => void;
  setCustomer: (customer: Customer | null) => void;
  setCustomerPhone: (phone: string) => void;
  setCustomerName: (name: string) => void;
  setCustomerError: (error: string) => void;
  setCustomerSuggestions: (suggestions: Customer[]) => void;
  setShowSuggestions: (show: boolean) => void;
}

/**
 * Hook for managing customer search and autocomplete functionality
 */
export const useCustomerSearch = (): UseCustomerSearchResult => {
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [customerError, setCustomerError] = useState('');
  const [customerSuggestions, setCustomerSuggestions] = useState<Customer[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedSuggestionIndex, setSelectedSuggestionIndex] = useState(0);

  const phoneInputRef = useRef<HTMLInputElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  // Auto-focus phone input on mount
  useEffect(() => {
    phoneInputRef.current?.focus();
  }, []);

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        suggestionsRef.current &&
        !suggestionsRef.current.contains(event.target as Node) &&
        phoneInputRef.current &&
        !phoneInputRef.current.contains(event.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Search for customer suggestions when phone changes
  const handlePhoneChange = (phone: string) => {
    setCustomerPhone(phone);
    setCustomerError('');
    
    // Only reset customer if phone is less than 8 digits
    if (phone.length < 8) {
      setCustomer(null);
      setCustomerName('');
    }
    
    setSelectedSuggestionIndex(0);

    // Show suggestions will be handled by react-query in the component
    if (phone.length >= 4) {
      setShowSuggestions(true);
    } else {
      setCustomerSuggestions([]);
      setShowSuggestions(false);
    }
  };

  // Handle keyboard navigation in suggestions
  const handlePhoneKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showSuggestions || customerSuggestions.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedSuggestionIndex((prev) => 
        prev < customerSuggestions.length - 1 ? prev + 1 : prev
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedSuggestionIndex((prev) => (prev > 0 ? prev - 1 : 0));
    } else if (e.key === 'Enter' && selectedSuggestionIndex >= 0) {
      e.preventDefault();
      selectCustomerFromSuggestion(customerSuggestions[selectedSuggestionIndex]);
    } else if (e.key === 'Escape') {
      setShowSuggestions(false);
    }
  };

  // Select a customer from suggestions
  const selectCustomerFromSuggestion = (selectedCustomer: Customer) => {
    setCustomer(selectedCustomer);
    setCustomerPhone(selectedCustomer.phone);
    setCustomerName(selectedCustomer.name);
    setShowSuggestions(false);
    setCustomerSuggestions([]);
  };

  return {
    customerPhone,
    customerName,
    customer,
    customerError,
    customerSuggestions,
    showSuggestions,
    selectedSuggestionIndex,
    phoneInputRef,
    nameInputRef,
    suggestionsRef,
    handlePhoneChange,
    handlePhoneKeyDown,
    selectCustomerFromSuggestion,
    setCustomer,
    setCustomerPhone,
    setCustomerName,
    setCustomerError,
    setCustomerSuggestions,
    setShowSuggestions,
  };
};

// ============================================================================
// KEYBOARD NAVIGATION HOOK
// ============================================================================

export interface UseKeyboardNavigationOptions {
  phoneInputRef: React.RefObject<HTMLInputElement | null>;
  nameInputRef: React.RefObject<HTMLInputElement | null>;
  weightInputRef: React.RefObject<HTMLInputElement | null>;
  notesInputRef: React.RefObject<HTMLTextAreaElement | null>;
  showSuggestions: boolean;
  services: Service[];
  onServiceToggle: (service: Service) => void;
  onCancel: () => void;
}

/**
 * Hook for managing keyboard shortcuts and navigation in the form
 */
export const useKeyboardNavigation = ({
  phoneInputRef,
  nameInputRef,
  weightInputRef,
  notesInputRef,
  showSuggestions,
  services,
  onServiceToggle,
  onCancel,
}: UseKeyboardNavigationOptions): void => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const isInputFocused = target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable;

      // Esc or Home to go back (only if not showing suggestions)
      if ((e.key === 'Escape' || e.key === 'Home') && !showSuggestions) {
        e.preventDefault();
        onCancel();
      }

      // PageDown to focus next input (like Tab)
      if (e.key === 'PageDown' && isInputFocused) {
        e.preventDefault();
        const focusableInputs = getFocusableInputs([
          phoneInputRef,
          nameInputRef,
          weightInputRef,
          notesInputRef,
        ]);
        focusInputUtil('next', focusableInputs);
      }

      // PageUp to focus previous input (like Shift+Tab)
      if (e.key === 'PageUp' && isInputFocused) {
        e.preventDefault();
        const focusableInputs = getFocusableInputs([
          phoneInputRef,
          nameInputRef,
          weightInputRef,
          notesInputRef,
        ]);
        focusInputUtil('previous', focusableInputs);
      }

      // Number keys (1-9) for service selection - only when not in input field
      if (!isInputFocused && !showSuggestions && /^[1-9]$/.test(e.key)) {
        e.preventDefault();
        const index = parseInt(e.key) - 1;
        if (index < services.length) {
          onServiceToggle(services[index]);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    showSuggestions,
    services,
    onServiceToggle,
    onCancel,
    phoneInputRef,
    nameInputRef,
    weightInputRef,
    notesInputRef,
  ]);
};

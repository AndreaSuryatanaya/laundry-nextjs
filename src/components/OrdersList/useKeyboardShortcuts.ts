import { useEffect } from 'react';
import type { Order } from '../../lib/api';

export const useKeyboardShortcuts = (
  searchInputRef: React.RefObject<HTMLInputElement | null>,
  filteredOrders: Order[],
  searchQuery: string,
  isModalOpen: boolean,
  onOrderSelect?: (order: Order) => void,
  onClearSearch?: () => void,
  setSelectedIndex?: (index: number) => void,
) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      
      // Don't handle keyboard shortcuts when modal is open or event is from dialog
      if (isModalOpen || target.closest('[role="dialog"]')) {
        return;
      }

      const isInputFocused = target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable;

      // "/" to focus search input
      if (e.key === '/' && !isInputFocused) {
        e.preventDefault();
        searchInputRef.current?.focus();
        return;
      }

      // "Esc" or "Home" to clear search and blur input
      if (e.key === 'Escape' || e.key === 'Home') {
        if (isInputFocused) {
          // If search input is focused, clear search and blur
          e.preventDefault();
          if (searchInputRef.current) {
            searchInputRef.current.value = '';
          }
          onClearSearch?.();
          setSelectedIndex?.(-1);
          searchInputRef.current?.blur();
          return;
        } else if (searchQuery) {
          // If not focused on input but there's a search query, clear it
          e.preventDefault();
          if (searchInputRef.current) {
            searchInputRef.current.value = '';
          }
          onClearSearch?.();
          setSelectedIndex?.(-1);
          return;
        }
      }

      // Number keys (0-9) to navigate orders when not focused on input
      if (!isInputFocused && /^[0-9]$/.test(e.key)) {
        e.preventDefault();
        const index = parseInt(e.key) === 0 ? 9 : parseInt(e.key) - 1; // 1-9 maps to 0-8, 0 maps to 9
        if (index < filteredOrders.length) {
          setSelectedIndex?.(index);
          onOrderSelect?.(filteredOrders[index]);
        }
        return;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [filteredOrders, onOrderSelect, searchQuery, isModalOpen, searchInputRef, onClearSearch, setSelectedIndex]);
};

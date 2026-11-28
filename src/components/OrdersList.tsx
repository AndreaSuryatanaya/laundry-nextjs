import { useState, useEffect, useRef, useMemo } from 'react';
import { Loader2 } from 'lucide-react';
import { useOrders } from '../lib/queries';
import type { Order, OrderStatus } from '../lib/api';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import SearchBar from './OrdersList/SearchBar';
import FiltersBar from './OrdersList/FiltersBar';
import OrderCard from './OrdersList/OrderCard';
import { EmptyState, KeyboardShortcutHint } from './OrdersList/OrdersListHelpers';
import { useKeyboardShortcuts } from './OrdersList/useKeyboardShortcuts';

interface OrdersListProps {
  onOrderSelect?: (order: Order) => void;
  refreshTrigger?: number;
  isModalOpen?: boolean;
}

export default function OrdersList({ onOrderSelect, refreshTrigger, isModalOpen }: OrdersListProps) {
  // State
  const [filterStatus, setFilterStatus] = useState<OrderStatus | 'all'>('all');
  const [sortBy, setSortBy] = useState<string>('-createdAt');
  const [searchQuery, setSearchQuery] = useState(''); // Actual search query sent to API
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Build query params
  const queryParams = useMemo(() => {
    const params: { limit: number; sort: string; customerSearch?: string } = {
      limit: 50,
      sort: sortBy,
    };

    if (searchQuery.trim()) {
      params.customerSearch = searchQuery.trim();
    }

    return params;
  }, [sortBy, searchQuery]);

  // Fetch orders with TanStack Query
  const { data: ordersData, isLoading: loading, error, refetch } = useOrders(queryParams);
  const orders = ordersData?.docs || [];

  // Refetch when refreshTrigger changes
  useEffect(() => {
    if (refreshTrigger) {
      refetch();
    }
  }, [refreshTrigger, refetch]);

  // Filter the loaded orders locally; the API status query can return an empty
  // result even when the unfiltered list contains orders with that status.
  const filteredOrders = useMemo(
    () => filterStatus === 'all' ? orders : orders.filter((order) => order.status === filterStatus),
    [orders, filterStatus]
  );

  // Handle search submission
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setSelectedIndex(-1); // Reset selection when search changes
  };

  // Handle order selection
  const handleOrderSelect = (order: Order, index: number) => {
    setSelectedIndex(index);
    onOrderSelect?.(order);
  };

  // Keyboard shortcuts
  useKeyboardShortcuts(
    searchInputRef,
    filteredOrders,
    searchQuery,
    isModalOpen || false,
    onOrderSelect,
    () => setSearchQuery(''),
    setSelectedIndex
  );

  return (
    <div className="space-y-4">
      <SearchBar
        searchQuery={searchQuery}
        searchInputRef={searchInputRef}
        filteredCount={filteredOrders.length}
        onSearch={handleSearch}
      />

      <FiltersBar
        filterStatus={filterStatus}
        sortBy={sortBy}
        totalOrdersCount={orders.length}
        onFilterChange={(status) => {
          setFilterStatus(status);
          setSelectedIndex(-1); // Reset selection when filter changes
        }}
        onSortChange={(sort) => {
          setSortBy(sort);
          setSelectedIndex(-1); // Reset selection when sort changes
        }}
      />

      {loading ? (
        <div className="flex justify-center items-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="ml-3 text-muted-foreground">Loading orders...</p>
        </div>
      ) : error ? (
        <Alert variant="destructive">
          <AlertDescription>{error.message}</AlertDescription>
          <Button
            variant="link"
            onClick={() => refetch()}
            className="mt-2 h-auto p-0 text-destructive"
          >
            Try again
          </Button>
        </Alert>
      ) : filteredOrders.length === 0 ? (
        <EmptyState searchQuery={searchQuery} filterStatus={filterStatus} />
      ) : (
        <>
          {!searchQuery && <KeyboardShortcutHint />}
          <div className="space-y-3">
            {filteredOrders.map((order, index) => (
              <OrderCard
                key={order.id}
                order={order}
                index={index}
                isSelected={index === selectedIndex}
                onClick={() => handleOrderSelect(order, index)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

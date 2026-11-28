// ============================================================================
// CREATE ORDER FORM - MAIN COMPONENT
// Refactored with modular components and custom hooks
// ============================================================================

import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft } from "lucide-react";
import {
  useServices,
  useCreateOrder,
  useCreateCustomer,
  useCustomerByPhone,
  useCustomersByPhonePrefix,
} from "../../lib/queries";
import type { Service, CreateOrderInput, Order } from "../../lib/api";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";

// Import custom hooks and components
import { useCustomerSearch, useKeyboardNavigation } from "./components/hooks";
import CustomerSection from "./components/CustomerSection";
import ServiceSelection from "./components/ServiceSelection";
import OrderSummary from "./components/OrderSummary";
import WeightNotesSection from "./components/WeightNotesSection";
import ActionButtons from "./components/ActionButtons";
import {
  calculateTotalPrice,
  calculateTotalPoints,
  calculateEstimatedTime,
  validateOrderForm,
} from "./components/utils";

interface CreateOrderFormProps {
  onSuccess?: (order: Order) => void;
  onCancel?: () => void;
}

export default function CreateOrderForm({
  onSuccess,
  onCancel,
}: CreateOrderFormProps) {
  const navigate = useNavigate();

  // Selected services and order state
  const [selectedServices, setSelectedServices] = useState<Service[]>([]);
  const [weight, setWeight] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  const weightInputRef = useRef<HTMLInputElement>(null);
  const notesInputRef = useRef<HTMLTextAreaElement>(null);

  // Use custom customer search hook
  const customerSearch = useCustomerSearch();

  // Fetch services with TanStack Query
  const {
    data: services = [],
    isLoading: loadingServices,
    error: servicesError,
  } = useServices();

  // Fetch customer by phone (exact match for >= 8 digits)
  const { data: exactCustomer, isLoading: isLoadingExactCustomer } =
    useCustomerByPhone(customerSearch.customerPhone, {
      enabled: customerSearch.customerPhone.length >= 8,
    });

  // Fetch customer suggestions (prefix search for >= 4 digits)
  const { data: suggestions = [], isLoading: isLoadingSuggestions } =
    useCustomersByPhonePrefix(customerSearch.customerPhone, {
      enabled:
        customerSearch.customerPhone.length >= 4 &&
        customerSearch.customerPhone.length < 8,
    });

  // Track if we're actively searching for a customer
  const searchingCustomer = isLoadingExactCustomer || isLoadingSuggestions;

  // Create customer mutation
  const createCustomerMutation = useCreateCustomer();

  // Create order mutation
  const createOrderMutation = useCreateOrder({
    onSuccess: (order) => {
      if (onSuccess) {
        onSuccess(order);
      } else {
        navigate("/orders", {
          state: {
            successMessage: "Order created successfully!",
            order,
          },
        });
      }
    },
    onError: (error) => {
      setError(error.message);
    },
  });

  // Update customer when exact match is found
  useEffect(() => {
    if (exactCustomer) {
      customerSearch.setCustomer(exactCustomer);
      customerSearch.setCustomerName(exactCustomer.name);
      customerSearch.setShowSuggestions(false);
    }
  }, [exactCustomer]);

  // Update suggestions
  useEffect(() => {
    if (suggestions.length > 0 && customerSearch.showSuggestions) {
      customerSearch.setCustomerSuggestions(suggestions);
    } else if (
      customerSearch.customerPhone.length >= 4 &&
      customerSearch.customerPhone.length < 8
    ) {
      customerSearch.setCustomerSuggestions([]);
    }
  }, [
    suggestions,
    customerSearch.showSuggestions,
    customerSearch.customerPhone.length,
  ]);



  // Toggle service selection
  const toggleServiceSelection = (service: Service) => {
    setSelectedServices((prev) => {
      const isSelected = prev.some((s) => s.id === service.id);
      if (isSelected) {
        return prev.filter((s) => s.id !== service.id);
      } else {
        return [...prev, service];
      }
    });
  };

  // Handle cancel/back navigation
  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    } else {
      navigate("/orders");
    }
  };

  // Use keyboard navigation hook
  useKeyboardNavigation({
    phoneInputRef: customerSearch.phoneInputRef,
    nameInputRef: customerSearch.nameInputRef,
    weightInputRef,
    notesInputRef,
    showSuggestions: customerSearch.showSuggestions,
    services,
    onServiceToggle: toggleServiceSelection,
    onCancel: handleCancel,
  });

  // Calculate totals
  const totalPrice = calculateTotalPrice(selectedServices, weight);
  const totalPoints = calculateTotalPoints(selectedServices);
  const estimatedTime = calculateEstimatedTime(selectedServices);

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validation using utility function
    const validation = validateOrderForm(
      customerSearch.customerPhone,
      customerSearch.customerName,
      !!customerSearch.customer,
      selectedServices,
      weight
    );

    if (!validation.isValid) {
      if (validation.customerError) {
        customerSearch.setCustomerError(validation.customerError);
      }
      if (validation.generalError) {
        setError(validation.generalError);
      }
      return;
    }

    const createOrderWithCustomer = (customerId: string) => {
      const orderData: CreateOrderInput = {
        customer: customerId,
        services: selectedServices.map((s) => s.id),
        weight: parseFloat(weight),
        notes: notes.trim() || undefined,
      };

      createOrderMutation.mutate(orderData);
    };

    // Create new customer if needed
    if (!customerSearch.customer) {
      createCustomerMutation.mutate(
        {
          name: customerSearch.customerName.trim(),
          phone: customerSearch.customerPhone.trim(),
        },
        {
          onSuccess: (newCustomer) => {
            createOrderWithCustomer(newCustomer.id);
          },
          onError: (error) => {
            customerSearch.setCustomerError(error.message);
          },
        }
      );
    } else {
      // Use existing customer
      createOrderWithCustomer(customerSearch.customer.id);
    }
  };

  // If used as a page (no onSuccess prop), render with page layout
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleCancel}
              disabled={
                createOrderMutation.isPending ||
                createCustomerMutation.isPending
              }
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            <h1 className="text-2xl font-bold">Create New Order</h1>
            <span className="text-sm text-muted-foreground ml-auto">
              Press Esc or Home to go back
            </span>
          </div>
        </div>
      </header>

      {/* Main Content - Compact Layout */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Two Column Layout for better space utilization */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Left Column - Customer & Order Details */}
            <div className="space-y-4">
              {/* Customer Section */}
              <CustomerSection
                customerPhone={customerSearch.customerPhone}
                customerName={customerSearch.customerName}
                customer={customerSearch.customer}
                customerError={customerSearch.customerError}
                searchingCustomer={searchingCustomer}
                customerSuggestions={customerSearch.customerSuggestions}
                showSuggestions={customerSearch.showSuggestions}
                selectedSuggestionIndex={customerSearch.selectedSuggestionIndex}
                submitting={
                  createOrderMutation.isPending ||
                  createCustomerMutation.isPending
                }
                phoneInputRef={customerSearch.phoneInputRef}
                nameInputRef={customerSearch.nameInputRef}
                suggestionsRef={customerSearch.suggestionsRef}
                onPhoneChange={customerSearch.handlePhoneChange}
                onPhoneKeyDown={customerSearch.handlePhoneKeyDown}
                onNameChange={customerSearch.setCustomerName}
                onSelectSuggestion={customerSearch.selectCustomerFromSuggestion}
                onFocusPhone={() =>
                  customerSearch.customerSuggestions.length > 0 &&
                  customerSearch.setShowSuggestions(true)
                }
              />

              {/* Weight & Notes */}
              <WeightNotesSection
                weight={weight}
                notes={notes}
                submitting={
                  createOrderMutation.isPending ||
                  createCustomerMutation.isPending
                }
                weightInputRef={weightInputRef}
                notesInputRef={notesInputRef}
                onWeightChange={setWeight}
                onNotesChange={setNotes}
              />

              {/* Price Summary */}
              <OrderSummary
                selectedServices={selectedServices}
                weight={weight}
                totalPrice={totalPrice}
                totalPoints={totalPoints}
                estimatedTime={estimatedTime}
              />
            </div>

            {/* Right Column - Service Selection */}
            <div>
              <ServiceSelection
                services={services}
                selectedServices={selectedServices}
                loadingServices={loadingServices}
                submitting={
                  createOrderMutation.isPending ||
                  createCustomerMutation.isPending
                }
                onToggleService={toggleServiceSelection}
              />
            </div>
          </div>

          {/* Error Message */}
          {(error || servicesError) && (
            <Alert variant="destructive">
              <AlertDescription className="text-sm">
                {error || servicesError?.message}
              </AlertDescription>
            </Alert>
          )}

          {/* Action Buttons */}
          <ActionButtons
            submitting={
              createOrderMutation.isPending || createCustomerMutation.isPending
            }
            disabled={
              createOrderMutation.isPending ||
              createCustomerMutation.isPending ||
              selectedServices.length === 0 ||
              !weight ||
              parseFloat(weight) <= 0 ||
              !customerSearch.customerPhone
            }
            onCancel={handleCancel}
          />
        </form>
      </main>
    </div>
  );
}

// ============================================================================
// TANSTACK QUERY HOOKS LIBRARY
// Centralized API hooks using TanStack Query for better DX
// ============================================================================

import { useQuery, useMutation, useQueryClient, type UseQueryOptions, type UseMutationOptions } from '@tanstack/react-query'
import { api } from './api'
import type {
  Worker,
  LoginCredentials,
  LoginResponse,
  Order,
  OrderStatus,
  CreateOrderInput,
  Customer,
  CreateCustomerInput,
  Service,
} from './api'

// ============================================================================
// QUERY KEYS
// ============================================================================

export const queryKeys = {
  // Auth
  currentWorker: ['worker', 'current'] as const,
  
  // Orders
  orders: (params?: { status?: OrderStatus; limit?: number; page?: number; sort?: string; customerSearch?: string }) =>
    ['orders', params] as const,
  order: (id: string) => ['orders', id] as const,
  
  // Customers
  customerByPhone: (phone: string) => ['customers', 'phone', phone] as const,
  customersByPhonePrefix: (prefix: string) => ['customers', 'prefix', prefix] as const,
  
  // Services
  services: ['services'] as const,
} as const

// ============================================================================
// AUTHENTICATION HOOKS
// ============================================================================

/**
 * Hook to get the currently authenticated worker
 */
export function useCurrentWorker(options?: Omit<UseQueryOptions<Worker>, 'queryKey' | 'queryFn'>) {
  return useQuery({
    queryKey: queryKeys.currentWorker,
    queryFn: async () => {
      const result = await api.getCurrentWorker()
      if (result.error || !result.data?.user) {
        throw new Error(result.error || 'Failed to get current worker')
      }
      return result.data.user
    },
    ...options,
  })
}

/**
 * Hook to login a worker
 */
export function useLoginWorker(options?: Omit<UseMutationOptions<LoginResponse, Error, LoginCredentials>, 'mutationFn'>) {
  return useMutation({
    mutationFn: async (credentials: LoginCredentials) => {
      const result = await api.loginWorker(credentials)
      if (result.error || !result.data) {
        throw new Error(result.error || 'Login failed')
      }
      return result.data
    },
    ...options,
  })
}

/**
 * Hook to logout a worker
 */
export function useLogoutWorker(options?: Omit<UseMutationOptions<{ message: string }, Error, void>, 'mutationFn'>) {
  const queryClient = useQueryClient()
  
  return useMutation({
    ...options,
    mutationFn: async () => {
      const result = await api.logoutWorker()
      if (result.error || !result.data) {
        throw new Error(result.error || 'Logout failed')
      }
      return result.data
    },
    onSuccess: async (data, variables, onMutateResult, context) => {
      // Clear all queries on logout
      queryClient.clear()
      await options?.onSuccess?.(data, variables, onMutateResult, context)
    },
  })
}

// ============================================================================
// ORDER HOOKS
// ============================================================================

/**
 * Hook to fetch orders with optional filters
 */
export function useOrders(
  params?: { status?: OrderStatus; limit?: number; page?: number; sort?: string; customerSearch?: string },
  options?: Omit<UseQueryOptions<{ docs: Order[]; totalDocs: number; limit: number; page: number; totalPages: number }>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: queryKeys.orders(params),
    queryFn: async () => {
      const result = await api.getOrders(params)
      if (result.error || !result.data) {
        throw new Error(result.error || 'Failed to fetch orders')
      }
      return result.data
    },
    ...options,
  })
}

/**
 * Hook to fetch a single order by ID
 */
export function useOrder(
  id: string,
  options?: Omit<UseQueryOptions<Order>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: queryKeys.order(id),
    queryFn: async () => {
      const result = await api.getOrderById(id)
      if (result.error || !result.data) {
        throw new Error(result.error || 'Failed to fetch order')
      }
      return result.data
    },
    enabled: !!id,
    ...options,
  })
}

/**
 * Hook to create a new order
 */
export function useCreateOrder(options?: Omit<UseMutationOptions<Order, Error, CreateOrderInput>, 'mutationFn'>) {
  const queryClient = useQueryClient()
  
  return useMutation({
    ...options,
    mutationFn: async (orderData: CreateOrderInput) => {
      const result = await api.createOrder(orderData)
      if (result.error || !result.data?.doc) {
        throw new Error(result.error || 'Failed to create order')
      }
      return result.data.doc
    },
    onSuccess: async (data, variables, onMutateResult, context) => {
      // Invalidate orders queries to refetch
      await queryClient.invalidateQueries({ queryKey: ['orders'] })
      await options?.onSuccess?.(data, variables, onMutateResult, context)
    },
  })
}

/**
 * Hook to update order status
 */
export function useUpdateOrderStatus(options?: Omit<UseMutationOptions<Order, Error, { id: string; status: OrderStatus }>, 'mutationFn'>) {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: async ({ id, status }: { id: string; status: OrderStatus }) => {
      const result = await api.updateOrderStatus(id, status)
      if (result.error || !result.data?.doc) {
        throw new Error(result.error || 'Failed to update order status')
      }
      return result.data.doc
    },
    onSuccess: (data) => {
      // Invalidate and refetch orders
      queryClient.invalidateQueries({ queryKey: ['orders'] })
      // Update the specific order in cache
      queryClient.setQueryData(queryKeys.order(data.id), data)
    },
    ...options,
  })
}

// ============================================================================
// CUSTOMER HOOKS
// ============================================================================

/**
 * Hook to search for a customer by exact phone number
 */
export function useCustomerByPhone(
  phone: string,
  options?: Omit<UseQueryOptions<Customer | null>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: queryKeys.customerByPhone(phone),
    queryFn: async () => {
      const result = await api.searchCustomerByPhone(phone)
      if (result.error) {
        throw new Error(result.error)
      }
      // Return the first customer or null if not found
      return result.data?.docs?.[0] || null
    },
    enabled: phone.length >= 8,
    staleTime: 30 * 1000, // 30 seconds
    ...options,
  })
}

/**
 * Hook to search for customers by phone prefix (autocomplete)
 */
export function useCustomersByPhonePrefix(
  phonePrefix: string,
  options?: Omit<UseQueryOptions<Customer[]>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: queryKeys.customersByPhonePrefix(phonePrefix),
    queryFn: async () => {
      const result = await api.searchCustomersByPhonePrefix(phonePrefix)
      if (result.error) {
        throw new Error(result.error)
      }
      return result.data?.docs || []
    },
    enabled: phonePrefix.length >= 4,
    staleTime: 10 * 1000, // 10 seconds for autocomplete
    ...options,
  })
}

/**
 * Hook to create a new customer
 */
export function useCreateCustomer(options?: Omit<UseMutationOptions<Customer, Error, CreateCustomerInput>, 'mutationFn'>) {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: async (customerData: CreateCustomerInput) => {
      const result = await api.createCustomer(customerData)
      if (result.error || !result.data?.doc) {
        throw new Error(result.error || 'Failed to create customer')
      }
      return result.data.doc
    },
    onSuccess: (data) => {
      // Invalidate customer queries
      queryClient.invalidateQueries({ queryKey: ['customers'] })
      // Set the new customer in cache
      queryClient.setQueryData(queryKeys.customerByPhone(data.phone), data)
    },
    ...options,
  })
}

// ============================================================================
// SERVICE HOOKS
// ============================================================================

/**
 * Hook to fetch active services
 */
export function useServices(options?: Omit<UseQueryOptions<Service[]>, 'queryKey' | 'queryFn'>) {
  return useQuery({
    queryKey: queryKeys.services,
    queryFn: async () => {
      const result = await api.getServices()
      if (result.error || !result.data?.docs) {
        throw new Error(result.error || 'Failed to fetch services')
      }
      return result.data.docs
    },
    staleTime: 5 * 60 * 1000, // 5 minutes - services don't change often
    ...options,
  })
}

// ============================================================================
// UTILITY FUNCTIONS FOR ORDER RECEIPT
// ============================================================================

import type { Customer, Service } from '../../lib/api';

/**
 * Formats a date string to Indonesian locale format
 */
export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleString('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

/**
 * Extracts customer name from customer object or string
 */
export const getCustomerName = (customer: string | Customer): string => {
  return typeof customer === 'object' ? customer.name : 'Unknown';
};

/**
 * Extracts customer phone from customer object or string
 */
export const getCustomerPhone = (customer: string | Customer): string => {
  return typeof customer === 'object' ? customer.phone : '';
};

/**
 * Extracts service name from service object or string
 */
export const getServiceName = (service: string | Service): string => {
  return typeof service === 'object' ? service.serviceName : 'Unknown';
};

/**
 * Formats price to Indonesian Rupiah format
 */
export const formatPrice = (price: number): string => {
  return `Rp ${price.toLocaleString('id-ID')}`;
};

import type { Customer, Service } from '../../lib/api';

export const getCustomerName = (customer: string | Customer): string => {
  return typeof customer === 'object' ? customer.name : 'Unknown';
};

export const getCustomerPhone = (customer: string | Customer): string => {
  return typeof customer === 'object' ? customer.phone : '';
};

export const getServiceName = (service: string | Service): string => {
  return typeof service === 'object' ? service.serviceName : 'Unknown';
};

export const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

import type { Customer, Service, Worker } from '../../lib/api';

export const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleString('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const getCustomerName = (customer: string | Customer): string => {
  return typeof customer === 'object' ? customer.name : 'Unknown';
};

export const getCustomerPhone = (customer: string | Customer): string => {
  return typeof customer === 'object' ? customer.phone : '';
};

export const getCustomerPoints = (customer: string | Customer): number => {
  return typeof customer === 'object' ? customer.memberPoints : 0;
};

export const getServiceName = (service: string | Service): string => {
  return typeof service === 'object' ? service.serviceName : 'Unknown';
};

export const getWorkerName = (worker: string | Worker | undefined): string => {
  if (!worker) return 'Unknown';
  return typeof worker === 'object' ? worker.fullName : 'Unknown';
};
